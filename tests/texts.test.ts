import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { convertText } from "../lib/converter.ts";
import { postMeta } from "../lib/postMeta.ts";
import { TOOLS } from "../lib/tools.ts";
import { translations, type Locale, type TranslationDict } from "../lib/translations.ts";

const LOCALES = Object.keys(translations) as Locale[];
const KEYS = Object.keys(translations["uz-lat"]) as (keyof TranslationDict)[];

test("every text exists in all four languages", () => {
  for (const locale of LOCALES) {
    assert.deepEqual(Object.keys(translations[locale]), KEYS, locale);
    for (const key of KEYS) assert.ok(translations[locale][key].trim(), `${locale}.${key} is empty`);
  }
});

test("places for a number or a name are the same in every language", () => {
  const places = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
  for (const locale of LOCALES)
    for (const key of KEYS) assert.deepEqual(places(translations[locale][key]), places(translations["uz-lat"][key]), `${locale}.${key}`);
});

test("no word mixes Latin and Cyrillic letters", () => {
  const texts = [
    ...LOCALES.flatMap((locale) => Object.values(translations[locale])),
    ...postMeta.flatMap((post) => [post.title, post.description]),
    ...TOOLS.flatMap((tool) => [...Object.values(tool.name), ...Object.values(tool.blurb)]),
  ];
  for (const text of texts)
    for (const [word] of text.matchAll(/\p{L}+/gu)) assert.ok(!(/\p{Script=Latin}/u.test(word) && /\p{Script=Cyrillic}/u.test(word)), `${word} in: ${text}`);
});

test("Uzbek in Latin uses ʻ and ʼ, never a plain apostrophe", () => {
  for (const key of KEYS) assert.doesNotMatch(translations["uz-lat"][key], /\p{L}['’‘`]\p{L}/u, key);
  for (const tool of TOOLS) assert.doesNotMatch(tool.name.uz + tool.blurb.uz, /['’‘`]/, tool.slug);
});

test("both Uzbek alphabets say the same", () => {
  const plain = (text: string) => text.toLowerCase().replace(/[^\p{Script=Cyrillic}]/gu, "");
  for (const key of KEYS) {
    if (/^(meta|faqQ6|faqA6)/.test(key)) continue;
    const words = (text: string) => plain(text.replace(/[A-Za-z][\w.@]*|[ÖĞŞÇ]|[OG]ʻ/g, ""));
    const cyr = translations["uz-cyr"][key];
    if (/[A-Za-z]/.test(cyr)) continue; // Names such as Word stay in Latin there.
    assert.equal(words(convertText(translations["uz-lat"][key], "latin-old", "cyrillic")), words(cyr), key);
  }
});

test("page and article files hold no left-over replacement marks", () => {
  for (const folder of ["app", "components"])
    for (const file of readdirSync(folder, { recursive: true, encoding: "utf8" }))
      if (file.endsWith(".tsx")) assert.doesNotMatch(readFileSync(`${folder}/${file}`, "utf8"), /\$\d/, file);
});
