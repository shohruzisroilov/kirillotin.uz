import { test } from "node:test";
import assert from "node:assert/strict";
import { convertText } from "../lib/converter.ts";
import { convertFile, readFileText } from "../lib/files.ts";

/** Text saved the way old Windows programs save it. */
function windows1251(text: string): Blob {
  const special: Record<string, number> = { Ў: 0xa1, ў: 0xa2, Ё: 0xa8, ё: 0xb8 };
  return new Blob([
    Uint8Array.from(text, (ch) => special[ch] ?? (ch < "\x80" ? ch.charCodeAt(0) : ch.charCodeAt(0) - 0x410 + 0xc0)),
  ]);
}

function utf16(text: string, littleEndian: boolean): Blob {
  const view = new DataView(new ArrayBuffer(2 + text.length * 2));
  view.setUint16(0, 0xfeff, littleEndian);
  for (let i = 0; i < text.length; i++) view.setUint16(2 + i * 2, text.charCodeAt(i), littleEndian);
  return new Blob([view]);
}

test("txt: UTF-8 is read with and without a mark at the start", async () => {
  assert.equal(await readFileText(new Blob(["Ўзбек"]), "txt"), "Ўзбек");
  assert.equal(await readFileText(new Blob(["\uFEFFЎзбек"]), "txt"), "Ўзбек");
  assert.equal(await readFileText(new Blob([""]), "txt"), "");
});

test("txt: old Windows-1251 and UTF-16 files are not ruined", async () => {
  assert.equal(await readFileText(windows1251("Ўзбек ёзуви, маъноси"), "txt"), "Ўзбек ёзуви, маъноси");
  assert.equal(await readFileText(utf16("Салом", true), "txt"), "Салом");
  assert.equal(await readFileText(utf16("Салом", false), "txt"), "Салом");
  const out = await convertFile(windows1251("Ўзбек ёзуви"), "txt", (s) => convertText(s, "cyrillic", "latin-old"));
  assert.equal(await out.text(), "Oʻzbek yozuvi");
});

test("txt: one damaged letter does not change how a UTF-8 file is read", async () => {
  const file = new Blob([Uint8Array.of(0xff), "Ўзбекистон шаҳри"]);
  assert.equal(await readFileText(file, "txt"), "\uFFFDЎзбекистон шаҳри");
});

test("a damaged Office file is reported, not converted", async () => {
  await assert.rejects(readFileText(new Blob(["bu zip emas"]), "docx"));
  await assert.rejects(convertFile(new Blob(["bu zip emas"]), "xlsx", (s) => s));
});
