import { test } from "node:test";
import assert from "node:assert/strict";
import {
  convertText,
  cyrillicToLatin,
  detectScript,
  latinNewToLatinOld,
  latinOldToLatinNew,
  latinToCyrillic,
} from "../lib/converter.ts";

const c2l = (s: string) => cyrillicToLatin(s);
const l2c = (s: string) => latinToCyrillic(s);

test("cyrillic → latin: basic letters and digraphs", () => {
  assert.equal(c2l("Тошкент шаҳри"), "Toshkent shahri");
  assert.equal(c2l("чой"), "choy");
  assert.equal(c2l("Ўзбекистон"), "Oʻzbekiston");
  assert.equal(c2l("ғалаба"), "gʻalaba");
  assert.equal(c2l("Хайр, ҳаво"), "Xayr, havo");
  assert.equal(c2l("қизил"), "qizil");
});

test("cyrillic → latin: е is ye at word start, after vowels and ъ/ь", () => {
  assert.equal(c2l("ер"), "yer");
  assert.equal(c2l("Ер"), "Yer");
  assert.equal(c2l("ейди"), "yeydi");
  assert.equal(c2l("поезд"), "poyezd");
  assert.equal(c2l("подъезд"), "podyezd");
  assert.equal(c2l("лекин"), "lekin");
  assert.equal(c2l("Тошкент"), "Toshkent");
  assert.equal(c2l("ЕР"), "YER");
});

test("cyrillic → latin: ц is s after consonants / word start, ts after vowels", () => {
  assert.equal(c2l("цирк"), "sirk");
  assert.equal(c2l("Цемент"), "Sement");
  assert.equal(c2l("милиция"), "militsiya");
  assert.equal(c2l("концерт"), "konsert");
});

test("cyrillic → latin: tutuq belgisi and soft sign", () => {
  assert.equal(c2l("маъно"), "maʼno");
  assert.equal(c2l("мўъжиза"), "moʻʼjiza");
  assert.equal(c2l("Альбом"), "Albom");
});

test("cyrillic → latin: uppercase words keep digraphs uppercase", () => {
  assert.equal(c2l("ШАҲАР"), "SHAHAR");
  assert.equal(c2l("ЧОЙ"), "CHOY");
  assert.equal(c2l("Шаҳар"), "Shahar");
  assert.equal(c2l("ЎЗБЕКИСТОН"), "OʻZBEKISTON");
});

test("latin → cyrillic: basic letters and digraphs", () => {
  assert.equal(l2c("Toshkent shahri"), "Тошкент шаҳри");
  assert.equal(l2c("choy"), "чой");
  assert.equal(l2c("qizil"), "қизил");
  assert.equal(l2c("Xayr, havo"), "Хайр, ҳаво");
  assert.equal(l2c("SHAHAR"), "ШАҲАР");
});

test("latin → cyrillic: all apostrophe variants for oʻ / gʻ", () => {
  for (const ap of ["ʻ", "'", "’", "‘", "`"]) {
    assert.equal(l2c(`O${ap}zbekiston`), "Ўзбекистон", `O${ap}zbekiston`);
    assert.equal(l2c(`to${ap}g${ap}ri`), "тўғри", `to${ap}g${ap}ri`);
  }
});

test("latin → cyrillic: yo'l / yo'q are й + ў, not ё", () => {
  assert.equal(l2c("yo'l"), "йўл");
  assert.equal(l2c("yoʻq"), "йўқ");
  assert.equal(l2c("Yo'l"), "Йўл");
  assert.equal(l2c("yoz"), "ёз");
});

test("latin → cyrillic: ye is е", () => {
  assert.equal(l2c("yer"), "ер");
  assert.equal(l2c("Yer"), "Ер");
  assert.equal(l2c("poyezd"), "поезд");
  assert.equal(l2c("yetti"), "етти");
  assert.equal(l2c("ekin"), "экин");
  assert.equal(l2c("lekin"), "лекин");
});

test("latin → cyrillic: t+s in verb forms stays тс, -tsiya is ция", () => {
  assert.equal(l2c("ketsa"), "кетса");
  assert.equal(l2c("aytsam"), "айтсам");
  assert.equal(l2c("militsiya"), "милиция");
});

test("latin → cyrillic: apostrophe is ъ only between letters", () => {
  assert.equal(l2c("ma'no"), "маъно");
  assert.equal(l2c("maʼno"), "маъно");
  assert.equal(l2c("'salom'"), "'салом'");
  assert.equal(l2c("Is'hoq"), "Исҳоқ");
});

test("latin old ↔ new", () => {
  assert.equal(latinOldToLatinNew("Oʻzbekiston shahri choy"), "Özbekiston şahri çoy");
  assert.equal(latinOldToLatinNew("O‘zbek"), "Özbek");
  assert.equal(latinNewToLatinOld("Özbekiston şahri çoy"), "Oʻzbekiston shahri choy");
  assert.equal(latinNewToLatinOld("ŞAHAR"), "SHAHAR");
});

test("detectScript", () => {
  assert.equal(detectScript("Салом"), "cyrillic");
  assert.equal(detectScript("Salom"), "latin-old");
  assert.equal(detectScript("Özbek"), "latin-new");
});

test("round trip cyrillic → latin → cyrillic for a real sentence", () => {
  const src = "Ўзбекистон — ер юзидаги энг гўзал юрт. Йўл узоқ, лекин маъноли.";
  const lat = convertText(src, "cyrillic", "latin-old");
  assert.equal(
    lat,
    "Oʻzbekiston — yer yuzidagi eng goʻzal yurt. Yoʻl uzoq, lekin maʼnoli."
  );
  assert.equal(convertText(lat, "latin-old", "cyrillic"), src);
});

test("empty and same-script input is returned unchanged", () => {
  assert.equal(convertText("", "cyrillic", "latin-old"), "");
  assert.equal(convertText("abc", "latin-old", "latin-old"), "abc");
});
