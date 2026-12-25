import { RUN_BREAK } from "./letters.ts";

/*
 * Reading and converting .txt, .docx, .xlsx and .pptx files in the browser.
 * Office files are ZIP archives of XML: only the text inside is replaced,
 * everything else is written back as it was.
 */

export type FileKind = "docx" | "xlsx" | "pptx" | "txt";
/** Chosen often but not convertible: the picker lets them in, so the visitor is told what to do. */
export const EXPLAINED_FILES = [".doc", ".xls", ".ppt", ".pdf"];

export const FILE_KINDS: FileKind[] = ["docx", "xlsx", "pptx", "txt"];

type Transform = (text: string) => string;
type Zip = InstanceType<typeof import("jszip")>;

const MIME: Record<FileKind, string> = {
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  txt: "text/plain;charset=utf-8",
};

/** What the file is, by the end of its name. Null: it cannot be converted here. */
export function fileKind(file: { name: string }): FileKind | null {
  const ending = file.name.toLowerCase().split(".").pop();
  return FILE_KINDS.find((kind) => kind === ending) ?? null;
}

/** Files are converted in the browser, so the limit is the visitor's device. Also stated in the texts. */
const MAX_FILE_MB = 10;

export function isValidFileSize(file: { size: number }): boolean {
  return file.size <= MAX_FILE_MB * 1024 * 1024;
}

/* ---------------------------------- XML ---------------------------------- */

const NAMED: Record<string, string> = { lt: "<", gt: ">", quot: '"', apos: "'", amp: "&" };

function decodeXml(s: string): string {
  if (!s.includes("&")) return s;
  return s.replace(/&(?:#x([\da-f]+)|#(\d+)|(lt|gt|quot|apos|amp));/gi, (_m, hex, dec, name) =>
    name ? NAMED[name.toLowerCase()] : String.fromCodePoint(parseInt(hex ?? dec, hex ? 16 : 10)),
  );
}

function escapeXml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r/g, "&#13;");
}

function escapeAttribute(s: string): string {
  return escapeXml(s).replace(/"/g, "&quot;").replace(/\n/g, "&#10;").replace(/\t/g, "&#9;");
}

let lastPause = 0;

/**
 * Lets the page react (scroll, spin, repaint) during long work. Not a timer:
 * browsers slow timers down in background tabs.
 */
async function breathe(): Promise<void> {
  if (performance.now() - lastPause < 40) return;
  await new Promise<void>((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = () => {
      port1.close();
      resolve();
    };
    port2.postMessage(null);
  });
  lastPause = performance.now();
}

/**
 * Office splits a paragraph (or a cell) into runs wherever formatting changes,
 * often in the middle of a word. So the runs of each group are converted
 * together (joined by RUN_BREAK) and the result is written back run by run.
 */
async function transformRuns(xml: string, textTag: string, groupTag: string, transform: Transform): Promise<string> {
  const text = `(<${textTag}(?:\\s[^>/]*)?>)([\\s\\S]*?)(</${textTag}>)`;
  const groups: string[][] = [[]];
  for (const m of xml.matchAll(new RegExp(`${text}|<${groupTag}[\\s>/]|</${groupTag}>`, "g"))) {
    if (m[1] === undefined) {
      if (groups[groups.length - 1].length) groups.push([]);
    } else {
      groups[groups.length - 1].push(decodeXml(m[2]));
    }
  }

  const converted: string[] = [];
  for (const runs of groups) {
    if (!runs.length) continue;
    const parts = transform(runs.join(RUN_BREAK)).split(RUN_BREAK);
    converted.push(...(parts.length === runs.length ? parts : runs.map(transform)));
    await breathe();
  }

  let k = 0;
  return xml.replace(
    new RegExp(text, "g"),
    (_m, open: string, _inner: string, close: string) => open + escapeXml(converted[k++] ?? "") + close,
  );
}

/** The text of every group, one per line. */
function readRuns(xml: string, textTag: string, groupTag: string): string {
  const token = new RegExp(`<${textTag}(?:\\s[^>/]*)?>([\\s\\S]*?)</${textTag}>|</${groupTag}>`, "g");
  let out = "";
  for (const m of xml.matchAll(token)) out += m[1] === undefined ? "\n" : decodeXml(m[1]);
  return out;
}

/** Replaces the value of one attribute of one element. */
const replaceAttribute = (xml: string, element: string, attribute: string, change: Transform) =>
  xml.replace(
    new RegExp(`(<${element}\\s(?:[^>]*?\\s)?${attribute}=")([^"]*)(")`, "g"),
    (_m, open: string, value: string, close: string) => open + escapeAttribute(change(decodeXml(value))) + close,
  );

/* ---------------------------------- ZIP ---------------------------------- */

async function openZip(file: Blob): Promise<Zip> {
  const { default: JSZip } = await import("jszip");
  return JSZip.loadAsync(await file.arrayBuffer());
}

const partsOf = (zip: Zip, pattern: RegExp) => Object.keys(zip.files).filter((path) => pattern.test(path));

const read = (zip: Zip, path: string) => zip.file(path)?.async("string") ?? Promise.resolve("");

async function editParts(zip: Zip, pattern: RegExp, edit: (xml: string) => string | Promise<string>): Promise<void> {
  for (const path of partsOf(zip, pattern)) {
    zip.file(path, await edit(await read(zip, path)));
    await breathe();
  }
}

/** JSZip stores uncompressed by default; pictures already compressed are copied as they are. */
const saveZip = (zip: Zip, kind: FileKind) =>
  zip.generateAsync({ type: "blob", compression: "DEFLATE", mimeType: MIME[kind] });

/** Text drawn on pictures, diagrams and charts is written the same way in all three programs. */
async function convertDrawings(zip: Zip, folder: "word" | "xl" | "ppt", transform: Transform): Promise<void> {
  await editParts(zip, new RegExp(`^${folder}/(drawings/drawing|diagrams/(data|drawing))\\d*\\.xml$`), (xml) =>
    transformRuns(xml, "a:t", "a:p", transform),
  );
  await editParts(zip, new RegExp(`^${folder}/charts/chart\\d*\\.xml$`), async (xml) =>
    (await transformRuns(xml, "a:t", "a:p", transform)).replace(
      /<c:(strCache|strLit)>[\s\S]*?<\/c:\1>/g,
      (cache) =>
        cache.replace(/(<c:v>)([^<]*)(<\/c:v>)/g, (_m, open, value, close) => open + escapeXml(transform(decodeXml(value))) + close),
    ),
  );
}

/* ---------------------------------- Word --------------------------------- */

export const transformWordXml = (xml: string, transform: Transform) => transformRuns(xml, "w:t", "w:p", transform);

async function convertWord(zip: Zip, transform: Transform): Promise<void> {
  await editParts(zip, /^word\/(document|(header|footer)\d*|footnotes|endnotes|comments)\.xml$/, (xml) =>
    transformWordXml(xml, transform),
  );
  await convertDrawings(zip, "word", transform);
}

/* ------------------------------- PowerPoint ------------------------------ */

async function convertSlides(zip: Zip, transform: Transform): Promise<void> {
  const paragraphs = (xml: string) => transformRuns(xml, "a:t", "a:p", transform);
  await editParts(zip, /^ppt\/(slides\/slide|notesSlides\/notesSlide)\d+\.xml$/, paragraphs);
  // Templates: a name written on every slide is converted, "click to add a title" is not.
  await editParts(zip, /^ppt\/(slideMasters\/slideMaster|slideLayouts\/slideLayout)\d+\.xml$/, async (xml) => {
    const shapes = xml.split(/(?=<p:sp>)/);
    const done = await Promise.all(shapes.map((shape) => (shape.includes("<p:ph") ? shape : paragraphs(shape))));
    return done.join("");
  });
  await convertDrawings(zip, "ppt", transform);
}

/* ---------------------------------- Excel --------------------------------- */

/** Date and number patterns: "dd.mm.yyyy", "ДД.ММ.ГГГГ", "# ##0". */
const FORMAT_CODE = /^[\s\d#?*@%$+.,:;/\\[\]"'_()\-dmyhsдмгчс]*$/i;
/** Words that Excel functions understand (DATEDIF, CELL, INFO, TEXT) and column letters. */
const EXCEL_WORD =
  /^(y|m|d|ym|yd|md|address|col|color|contents|filename|format|parentheses|prefix|protect|row|type|width|directory|numfile|origin|osversion|recalc|release|system|general|standard|[A-Z]{1,3})$/;
/** Excel accepts no longer text in a formula, nor a longer list of choices. */
const FORMULA_TEXT_LIMIT = 255;

/**
 * Text in cells may be looked up by formulas, tables and filters. All of them
 * are changed the same way, or the workbook would stop counting correctly.
 */
async function convertWorkbook(zip: Zip, transform: Transform): Promise<void> {
  // Excel writes special characters as _x000D_: those are not letters.
  const plain: Transform = (text) =>
    text.includes("_x")
      ? text.split(/(_x[\dA-Fa-f]{4}_)/).map((part, i) => (i % 2 ? part : transform(part))).join("")
      : transform(text);

  // Two columns of a table cannot have one name. If they would ("Сана" and "Sana"), both stay.
  const columns = new Set<string>();
  const keep = new Set<string>();
  for (const path of partsOf(zip, /^xl\/tables\/table\d+\.xml$/)) {
    const taken = new Map<string, string>();
    for (const m of (await read(zip, path)).matchAll(/<tableColumn\s(?:[^>]*?\s)?name="([^"]*)"/g)) {
      const name = decodeXml(m[1]);
      const result = plain(name).toLowerCase();
      const other = taken.get(result);
      if (other !== undefined) keep.add(name).add(other);
      taken.set(result, name);
      columns.add(name);
    }
  }
  const convert: Transform = (text) => (keep.has(text) ? text : plain(text));

  const strings = await read(zip, "xl/sharedStrings.xml");
  const cellTexts = new Set(strings.split("</si>").map((item) => readRuns(item, "t", "si")));
  const workbook = await read(zip, "xl/workbook.xml");
  // Names of sheets, tables and ranges stay, because formulas and links point to them.
  const names = new Set(
    [...workbook.matchAll(/<(?:sheet|definedName)\s(?:[^>]*?\s)?name="([^"]*)"/g)].map((m) => decodeXml(m[1])),
  );

  /** Text inside a formula: changed only if it is text, not a code or an address. */
  const literal = (whole: string): string => {
    const [, sign, text] = /^([<>=]*)([\s\S]*)$/.exec(whole)!;
    const isCell = cellTexts.has(text) && !EXCEL_WORD.test(text);
    if (!isCell) {
      if (FORMAT_CODE.test(text) || text.includes("!") || EXCEL_WORD.test(text) || names.has(text)) return whole;
      const isWords = /^[\p{L}\s.,;:!?*()'‘’ʻʼ`-]+$/u.test(text) || (/\p{L}{3}/u.test(text) && text.includes(" "));
      if (!isWords && !/[\u0400-\u04FF]/.test(text)) return whole;
    }
    const result = sign + convert(text);
    return result.length > FORMULA_TEXT_LIMIT ? whole : result;
  };

  const formula: Transform = (text) =>
    text
      .split(/("(?:[^"]|"")*"|'(?:[^']|'')*'!)/)
      .map((part, i) => {
        if (i % 2) {
          return part.startsWith('"') ? `"${literal(part.slice(1, -1).replace(/""/g, '"')).replace(/"/g, '""')}"` : part;
        }
        return columns.size
          ? part.replace(/\[(@?)([^[\]]+)\]/g, (m, at, name) => (columns.has(name) ? `[${at}${convert(name)}]` : m))
          : part;
      })
      .join("");

  const formulas: Transform = (xml) =>
    xml
      .replace(
        /(<(f|formula|xm:f|calculatedColumnFormula|totalsRowFormula|definedName)(?:\s[^>/]*(?:\/(?!>)[^>/]*)*)?>)([^<]*)(<\/\2>)/g,
        (_m, open, _tag, text, close) => open + escapeXml(formula(decodeXml(text))) + close,
      )
      .replace(/(<formula1>)([^<]*)(<\/formula1>)/g, (whole, open, text, close) => {
        const result = formula(decodeXml(text));
        return result.length > FORMULA_TEXT_LIMIT + 2 ? whole : open + escapeXml(result) + close;
      });

  const filters: Transform = (xml) =>
    replaceAttribute(replaceAttribute(xml, "filter", "val", convert), "customFilter", "val", convert);

  let hasFormulas = false;
  await editParts(zip, /^xl\/worksheets\/[^/]+\.xml$/, async (xml) => {
    hasFormulas ||= /<f[\s>]/.test(xml);
    const inline = xml.includes("<is>") ? await transformRuns(xml, "t", "is", convert) : xml;
    // The last result of a formula, shown until Excel counts again.
    const results = inline.replace(
      /(<c\s[^>]*t="str"[^>]*>(?:<f(?:\s[^>]*)?(?:\/>|>[^<]*<\/f>))?<v>)([^<]*)(<\/v>)/g,
      (_m, open, value, close) => open + escapeXml(convert(decodeXml(value))) + close,
    );
    return replaceAttribute(filters(formulas(results)), "cfRule", "text", convert);
  });
  if (strings) zip.file("xl/sharedStrings.xml", await transformRuns(strings, "t", "si", convert));

  await editParts(zip, /^xl\/tables\/table\d+\.xml$/, (xml) =>
    filters(formulas(replaceAttribute(replaceAttribute(xml, "tableColumn", "name", convert), "tableColumn", "totalsRowLabel", convert))),
  );
  await editParts(zip, /^xl\/pivotCache\/pivotCache(Definition|Records)\d+\.xml$/, (xml) =>
    replaceAttribute(replaceAttribute(xml, "cacheField", "name", convert), "s", "v", convert),
  );
  await editParts(zip, /^xl\/pivotTables\/pivotTable\d+\.xml$/, (xml) =>
    replaceAttribute(replaceAttribute(xml, "pivotField", "name", convert), "dataField", "name", convert),
  );
  await editParts(zip, /^xl\/slicerCaches\/[^/]+\.xml$/, (xml) =>
    replaceAttribute(xml, "slicerCacheDefinition", "sourceName", convert),
  );
  await editParts(zip, /^xl\/comments\d*\.xml$/, (xml) => transformRuns(xml, "t", "comment", convert));
  await editParts(zip, /^xl\/threadedComments\/[^/]+\.xml$/, (xml) =>
    transformRuns(xml, "text", "threadedComment", convert),
  );
  // Words written after a number by its format: 1 000 "сўм".
  await editParts(zip, /^xl\/styles\.xml$/, (xml) =>
    replaceAttribute(xml, "numFmt", "formatCode", (code) =>
      code.replace(/"([^"]*)"/g, (_m, text) => `"${convert(text)}"`),
    ),
  );
  await convertDrawings(zip, "xl", convert);

  if (workbook) {
    const changed = formulas(workbook);
    zip.file("xl/workbook.xml", hasFormulas ? countAgainOnOpen(changed) : changed);
  }
}

/** Formulas such as LEN give another result for the new text, so Excel counts them on opening. */
function countAgainOnOpen(workbook: string): string {
  if (/<calcPr[\s/>]/.test(workbook)) {
    return workbook
      .replace(/(<calcPr[^>]*?)\sfullCalcOnLoad="[^"]*"/, "$1")
      .replace(/<calcPr/, '<calcPr fullCalcOnLoad="1"');
  }
  const after = ["</definedNames>", "</externalReferences>", "</sheets>"].find((tag) => workbook.includes(tag));
  return after ? workbook.replace(after, `${after}<calcPr fullCalcOnLoad="1"/>`) : workbook;
}

/* ------------------------------- Any file ------------------------------- */

const CHUNK = 20_000;

/** Transform a long text piece by piece, cutting only at line ends. */
export async function transformLongText(text: string, transform: Transform): Promise<string> {
  const out: string[] = [];
  for (let start = 0; start < text.length; ) {
    const lineEnd = text.indexOf("\n", start + CHUNK);
    const end = lineEnd === -1 ? text.length : lineEnd + 1;
    out.push(transform(text.slice(start, end)));
    start = end;
    await breathe();
  }
  return out.join("");
}

/**
 * Old Windows programs save .txt in Windows-1251 or UTF-16. Read as UTF-8, every
 * letter would turn into "�" and the visitor would download a ruined file.
 */
async function readPlainText(file: Blob): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder("utf-16le").decode(bytes);
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder("utf-16be").decode(bytes);
  const text = new TextDecoder().decode(bytes);
  const broken = text.match(/\uFFFD/g)?.length ?? 0;
  // A few damaged letters in a UTF-8 file do not make it another encoding.
  if (!broken || broken < (text.match(/[^\x00-\x7F\uFFFD]/g)?.length ?? 0)) return text;
  return new TextDecoder("windows-1251").decode(bytes);
}

/** The text of a file, to find which script it is in. Throws if the file cannot be read. */
export async function readFileText(file: Blob, kind: FileKind): Promise<string> {
  if (kind === "txt") return readPlainText(file);
  const zip = await openZip(file);

  const main = { docx: "word/document.xml", xlsx: "xl/workbook.xml", pptx: "ppt/presentation.xml" }[kind];
  if (!zip.file(main)) throw new Error(`${main} is missing`);

  const [parts, textTag, groupTag] = {
    docx: [/^word\/document\.xml$/, "w:t", "w:p"] as const,
    xlsx: [/^xl\/(sharedStrings|worksheets\/[^/]+)\.xml$/, "t", "(?:si|is)"] as const,
    pptx: [/^ppt\/slides\/slide\d+\.xml$/, "a:t", "a:p"] as const,
  }[kind];

  const texts: string[] = [];
  for (const path of partsOf(zip, parts)) texts.push(readRuns(await read(zip, path), textTag, groupTag));
  return texts.join("\n").trim();
}

/** Converts all the text of a file and keeps the rest: styles, pictures, tables, formulas. */
export async function convertFile(file: Blob, kind: FileKind, transform: Transform): Promise<Blob> {
  if (kind === "txt") {
    return new Blob([await transformLongText(await readPlainText(file), transform)], { type: MIME.txt });
  }
  const zip = await openZip(file);
  if (kind === "docx") await convertWord(zip, transform);
  if (kind === "xlsx") await convertWorkbook(zip, transform);
  if (kind === "pptx") await convertSlides(zip, transform);
  return saveZip(zip, kind);
}
