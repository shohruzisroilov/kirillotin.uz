import { RUN_BREAK } from "./letters.ts";

export function saveToLocalStorage(key: string, value: string): void {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error("Failed to save to localStorage:", error);
    }
  }
}

export function getFromLocalStorage(key: string): string | null {
  if (typeof window !== "undefined") {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error("Failed to read from localStorage:", error);
      return null;
    }
  }
  return null;
}

export function removeFromLocalStorage(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Storage is blocked: there is nothing to remove.
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    const success = document.execCommand("copy");
    document.body.removeChild(textArea);
    return success;
  } catch (error) {
    console.error("Failed to copy to clipboard:", error);
    return false;
  }
}

function decodeXml(s: string): string {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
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

const CHUNK = 20_000;

/** Transform a long text piece by piece, cutting only at line ends. */
export async function transformLongText(text: string, transform: (text: string) => string): Promise<string> {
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

const WORD_TEXT = /(<w:t(?:\s[^>]*)?>)([\s\S]*?)(<\/w:t>)/g;

/**
 * Convert the text of a WordprocessingML part. Word splits a paragraph into
 * runs wherever formatting, spell-check or revisions change — often in the
 * middle of a word — so the runs of each paragraph are converted together
 * (joined by RUN_BREAK) and the result is written back run by run.
 */
export async function transformWordXml(
  xml: string,
  transform: (text: string) => string,
): Promise<string> {
  const groups: string[][] = [[]];
  const token = /(<w:t(?:\s[^>]*)?>)([\s\S]*?)<\/w:t>|<w:p[\s>/]|<\/w:p>/g;
  for (const m of xml.matchAll(token)) {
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
    WORD_TEXT,
    (_m, open: string, _inner: string, close: string) =>
      open + escapeXml(converted[k++] ?? "") + close,
  );
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Transform every run of text in a .docx via `transform` and return the new
 * file — preserving styling and layout.
 */
export async function convertDocx(
  file: File,
  transform: (text: string) => string,
): Promise<Blob> {
  const { default: JSZip } = await import("jszip");
  const zip = await JSZip.loadAsync(await file.arrayBuffer());

  const targets = Object.keys(zip.files).filter(
    (p) =>
      p === "word/document.xml" ||
      /^word\/(header|footer)\d*\.xml$/.test(p) ||
      p === "word/footnotes.xml" ||
      p === "word/endnotes.xml",
  );

  for (const path of targets) {
    const entry = zip.file(path);
    if (!entry) continue;
    const xml = await entry.async("string");
    zip.file(path, await transformWordXml(xml, transform));
  }

  return zip.generateAsync({
    type: "blob",
    // JSZip stores uncompressed by default; pictures already compressed are copied as they are.
    compression: "DEFLATE",
    mimeType:
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  });
}

/**
 * A .docx is a ZIP container — reading it as plain text yields garbage,
 * so we unzip and parse word/document.xml.
 */
export async function extractTextFromDocx(file: File): Promise<string> {
  const { default: JSZip } = await import("jszip");
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  const docXml = zip.file("word/document.xml");
  if (!docXml) {
    throw new Error("word/document.xml топилмади — бу яроқли .docx файл эмас");
  }
  const xml = await docXml.async("string");

  const withBreaks = xml
    .replace(/<w:p[ >][^]*?(?=<\/w:p>)<\/w:p>/g, (m) =>
      m.replace(/<w:br\s*\/?>/g, "\n") + "\n",
    )
    .replace(/<w:tab\s*\/?>/g, "\t");

  return withBreaks
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&apos;/g, "'")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function extractTextFromTxt(file: File): Promise<string> {
  return file.text();
}

export function isValidFileType(file: File): boolean {
  const validTypes = [
    "text/plain",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  const validExtensions = [".txt", ".docx"];

  return (
    validTypes.includes(file.type) ||
    validExtensions.some((ext) => file.name.toLowerCase().endsWith(ext))
  );
}

/** Files are converted in the browser, so the limit is the visitor's device. Also stated in the texts. */
const MAX_FILE_MB = 10;

export function isValidFileSize(file: File): boolean {
  return file.size <= MAX_FILE_MB * 1024 * 1024;
}
