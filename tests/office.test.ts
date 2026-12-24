import { test } from "node:test";
import assert from "node:assert/strict";
import JSZip from "jszip";
import { convertText } from "../lib/converter.ts";
import { convertFile, fileKind } from "../lib/files.ts";

const c2l = (t: string) => convertText(t, "cyrillic", "latin-old");

const SHEET = "xl/worksheets/sheet1.xml";

async function convertSheet(strings: string[], cells: string) {
  const zip = new JSZip();
  zip.file("xl/workbook.xml", '<workbook><sheets><sheet name="Ходимлар" sheetId="1"/></sheets></workbook>');
  zip.file("xl/sharedStrings.xml", `<sst>${strings.map((s) => `<si><t>${s}</t></si>`).join("")}</sst>`);
  zip.file(SHEET, `<worksheet><sheetData><row r="1">${cells}</row></sheetData></worksheet>`);
  const out = await convertFile(await zip.generateAsync({ type: "blob" }), "xlsx", c2l);
  const done = await JSZip.loadAsync(await out.arrayBuffer());
  const read = (path: string) => done.file(path)!.async("string");
  return { strings: await read("xl/sharedStrings.xml"), sheet: await read(SHEET), workbook: await read("xl/workbook.xml") };
}

test("file kinds are told apart by extension", () => {
  assert.equal(fileKind(new File([], "Маош.XLSX")), "xlsx");
  assert.equal(fileKind(new File([], "a.pptx")), "pptx");
  assert.equal(fileKind(new File([], "a.pdf")), null);
});

test("cells and the words in formulas change together", async () => {
  const out = await convertSheet(
    ["Тошкент", "00125"],
    '<c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c><c r="C1"><f>COUNTIF(A1:A9,"Тошкент")</f><v>1</v></c>',
  );
  assert.match(out.strings, /<t[^>]*>Toshkent<\/t>/);
  assert.match(out.strings, /<t[^>]*>00125<\/t>/);
  assert.match(out.sheet, /COUNTIF\(A1:A9,("|&quot;)Toshkent("|&quot;)\)/);
});

test("sheet names, links to them, date codes and numbers stay", async () => {
  const out = await convertSheet(
    ["Сана"],
    '<c r="A1"><f>Ходимлар!B1*2</f><v>10</v></c><c r="B1"><v>5</v></c><c r="C1" t="str"><f>TEXT(B1,"dd.mm.yyyy")</f><v>x</v></c>',
  );
  assert.match(out.workbook, /name="Ходимлар"/);
  assert.match(out.sheet, /Ходимлар!B1\*2/);
  assert.match(out.sheet, /dd\.mm\.yyyy/);
  assert.match(out.sheet, /<v>5<\/v>/);
});

test("PowerPoint slide text changes, also when a word is split", async () => {
  const zip = new JSZip();
  zip.file("ppt/slides/slide1.xml", "<p:sld><a:p><a:r><a:t>к</a:t></a:r><a:r><a:t>етди</a:t></a:r></a:p></p:sld>");
  const out = await convertFile(await zip.generateAsync({ type: "blob" }), "pptx", c2l);
  const xml = await (await JSZip.loadAsync(await out.arrayBuffer())).file("ppt/slides/slide1.xml")!.async("string");
  assert.deepEqual([...xml.matchAll(/<a:t[^>]*>([^<]*)</g)].map((m) => m[1]), ["k", "etdi"]);
});
