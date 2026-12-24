import { test } from "node:test";
import assert from "node:assert/strict";
import { checkText } from "../lib/textCheck.ts";
import { latinForNames, nameForms } from "../lib/names.ts";

test("mixed letters inside a Cyrillic word are fixed to Cyrillic", () => {
  // "Тoшкент" with a Latin o, "ceнинг" with a Latin c.
  const r = checkText("Тoшкент шаҳри ceнинг");
  assert.equal(r.fixed, "Тошкент шаҳри сенинг");
  assert.equal(r.counts.mixed, 2);
  assert.equal(r.script, "cyrillic");
});

test("mixed letters inside a Latin word are fixed to Latin", () => {
  // Cyrillic о and а inside Latin words.
  const r = checkText("Tоshkent shаhri");
  assert.equal(r.fixed, "Toshkent shahri");
  assert.equal(r.counts.mixed, 2);
});

test("wrong marks in oʻ and gʻ become ʻ", () => {
  const r = checkText("o'qituvchi g`alaba o’zbek bog' toʼg'ri");
  assert.equal(r.fixed, "oʻqituvchi gʻalaba oʻzbek bogʻ toʻgʻri");
  assert.equal(r.counts.okina, 5);
});

test("other marks between letters become the tutuq belgisi", () => {
  const r = checkText("ma'no san`at Is'hoq");
  assert.equal(r.fixed, "maʼno sanʼat Isʼhoq");
  assert.equal(r.counts.tutuq, 3);
});

test("quotes around a word are left alone", () => {
  const r = checkText("U 'salom' dedi.");
  assert.equal(r.fixed, "U 'salom' dedi.");
  assert.equal(r.issues.length, 0);
});

test("double spaces collapse, indentation is kept", () => {
  const r = checkText("bir  ikki   uch\n  qator");
  assert.equal(r.fixed, "bir ikki uch\n  qator");
  assert.equal(r.counts.spaces, 2);
});

test("correct text has no issues", () => {
  const r = checkText("Oʻzbekiston — maʼno va gʻalaba. Ўзбекистон ғалабаси.");
  assert.equal(r.issues.length, 0);
});

test("names: Cyrillic input gives every Latin form", () => {
  const f = nameForms("ўринбоева ғулшан");
  assert.equal(f.cyrillic, "Ўринбоева Ғулшан");
  assert.equal(f.latin, "Oʻrinboyeva Gʻulshan");
  assert.equal(f.upper, "OʻRINBOYEVA GʻULSHAN");
  assert.equal(f.plain, "Orinboyeva Gulshan");
});

test("names: Latin input with any apostrophe is normalised", () => {
  const f = nameForms("g'ayrat o`ktamov");
  assert.equal(f.latin, "Gʻayrat Oʻktamov");
  assert.equal(f.cyrillic, "Ғайрат Ўктамов");
  assert.equal(latinForNames("Isʼhoq"), "Isʼhoq");
});

test("every mark the converter reads is also found by the checker", () => {
  assert.equal(checkText("o´qish o′quv").fixed, "oʻqish oʻquv");
  assert.equal(checkText("san´at maʻno Is′hoq").fixed, "sanʼat maʼno Isʼhoq");
  assert.equal(checkText("sanʼat, bogʻ, oʻgʻil").issues.length, 0);
});

test("names: rare marks and the new alphabet are read", () => {
  assert.equal(nameForms("O´rinboyev").latin, "Oʻrinboyev");
  assert.equal(nameForms("Maʻruf").latin, "Maʼruf");
  const f = nameForms("Özbekov Şerzod Çoriyev");
  assert.equal(f.latin, "Oʻzbekov Sherzod Choriyev");
  assert.equal(f.cyrillic, "Ўзбеков Шерзод Чориев");
  assert.equal(f.plain, "Ozbekov Sherzod Choriyev");
});
