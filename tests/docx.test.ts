import { test } from "node:test";
import assert from "node:assert/strict";
import { convertText } from "../lib/converter.ts";
import { transformWordXml } from "../lib/utils.ts";

const c2l = (t: string) => convertText(t, "cyrillic", "latin-old");
const l2c = (t: string) => convertText(t, "latin-old", "cyrillic");

const para = (...runs: string[]) =>
  `<w:p><w:pPr><w:jc w:val="left"/></w:pPr>${runs
    .map((r) => `<w:r><w:t xml:space="preserve">${r}</w:t></w:r>`)
    .join("")}</w:p>`;

const texts = (xml: string) =>
  [...xml.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((m) => m[1]);

test("a word split across runs keeps its spelling rules", () => {
  // "кет" + "ди": е is mid-word (e), not word-initial (ye).
  const out = transformWordXml(para("Улар к", "етди"), c2l);
  assert.deepEqual(texts(out), ["Ular k", "etdi"]);
  // "ми" + "лиция": ц after a vowel stays ts.
  assert.deepEqual(texts(transformWordXml(para("мили", "ция"), c2l)), ["mili", "tsiya"]);
});

test("each paragraph starts fresh", () => {
  const out = transformWordXml(para("Тоғ") + para("ер"), c2l);
  assert.deepEqual(texts(out), ["Togʻ", "yer"]);
});

test("formatting and XML escaping are preserved", () => {
  const xml = `<w:p><w:r><w:rPr><w:b/></w:rPr><w:t>Шаҳар &amp; қишлоқ &lt;1&gt;</w:t></w:r><w:r><w:tab/><w:t>ўн</w:t></w:r></w:p>`;
  const out = transformWordXml(xml, c2l);
  assert.ok(out.includes("<w:rPr><w:b/></w:rPr>"));
  assert.ok(out.includes("<w:tab/>"));
  assert.deepEqual(texts(out), ["Shahar &amp; qishloq &lt;1&gt;", "oʻn"]);
});

test("latin to cyrillic across runs", () => {
  assert.deepEqual(texts(transformWordXml(para("O'zbek", "iston"), l2c)), ["Ўзбек", "истон"]);
});
