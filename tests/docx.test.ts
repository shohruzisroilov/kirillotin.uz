import { test } from "node:test";
import assert from "node:assert/strict";
import { convertText } from "../lib/converter.ts";
import { transformLongText, transformWordXml } from "../lib/files.ts";

const c2l = (t: string) => convertText(t, "cyrillic", "latin-old");
const l2c = (t: string) => convertText(t, "latin-old", "cyrillic");

const para = (...runs: string[]) =>
  `<w:p><w:pPr><w:jc w:val="left"/></w:pPr>${runs
    .map((r) => `<w:r><w:t xml:space="preserve">${r}</w:t></w:r>`)
    .join("")}</w:p>`;

const texts = (xml: string) =>
  [...xml.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((m) => m[1]);

test("a word split across runs keeps its spelling rules", async () => {
  // "кет" + "ди": е is mid-word (e), not word-initial (ye).
  const out = await transformWordXml(para("Улар к", "етди"), c2l);
  assert.deepEqual(texts(out), ["Ular k", "etdi"]);
  // "ми" + "лиция": ц after a vowel stays ts.
  assert.deepEqual(texts(await transformWordXml(para("мили", "ция"), c2l)), ["mili", "tsiya"]);
});

test("tutuq belgisi and month rules work across runs", async () => {
  assert.deepEqual(texts(await transformWordXml(para("мў", "ъжиза"), c2l)), ["moʻ", "jiza"]);
  assert.deepEqual(texts(await transformWordXml(para("Ис", "ҳоқ"), c2l)), ["Is", "ʼhoq"]);
  assert.deepEqual(texts(await transformWordXml(para("сент", "ябрь"), c2l)), ["sent", "abr"]);
  assert.deepEqual(texts(await transformWordXml(para("senta", "br"), l2c)), ["сентя", "брь"]);
  assert.deepEqual(texts(await transformWordXml(para("ob", "yekt"), l2c)), ["объ", "ект"]);
  assert.deepEqual(texts(await transformWordXml(para("Al", "bo", "mlar"), l2c)), ["Аль", "бо", "млар"]);
  assert.deepEqual(texts(await transformWordXml(para("funk", "siya"), l2c)), ["функ", "ция"]);
  assert.deepEqual(texts(await transformWordXml(para("moʻ", "jiza"), l2c)), ["мўъ", "жиза"]);
});

test("each paragraph starts fresh", async () => {
  const out = await transformWordXml(para("Тоғ") + para("ер"), c2l);
  assert.deepEqual(texts(out), ["Togʻ", "yer"]);
});

test("formatting and XML escaping are preserved", async () => {
  const xml = `<w:p><w:r><w:rPr><w:b/></w:rPr><w:t>Шаҳар &amp; қишлоқ &lt;1&gt;</w:t></w:r><w:r><w:tab/><w:t>ўн</w:t></w:r></w:p>`;
  const out = await transformWordXml(xml, c2l);
  assert.ok(out.includes("<w:rPr><w:b/></w:rPr>"));
  assert.ok(out.includes("<w:tab/>"));
  assert.deepEqual(texts(out), ["Shahar &amp; qishloq &lt;1&gt;", "oʻn"]);
});

test("latin to cyrillic across runs", async () => {
  assert.deepEqual(texts(await transformWordXml(para("O'zbek", "iston"), l2c)), ["Ўзбек", "истон"]);
});

test("a long text converted in pieces equals the text converted at once", async () => {
  const line = "СССР ва АҚШ. Ўзбекистон маъноси, объект; https://example.com/йўл\r\nЭ, шаҳар ЕР\n\n";
  const text = line.repeat(1500) + "охирги сатр";
  assert.equal(await transformLongText(text, c2l), c2l(text));
  assert.equal(await transformLongText("бир", c2l), "bir");
  assert.equal(await transformLongText("", c2l), "");
});
