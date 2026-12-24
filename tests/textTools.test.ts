import { test } from "node:test";
import assert from "node:assert/strict";
import {
  removeDuplicateLines,
  removeEmptyLines,
  removeExtraSpaces,
  textStats,
  toLower,
  toUpper,
} from "../lib/textTools.ts";

test("textStats counts words, characters and lines", () => {
  assert.deepEqual(textStats("Oʻzbekiston — ona yurtim.\n\nBiz 😀"), {
    words: 4, characters: 30, charactersNoSpaces: 26, lines: 2,
  });
  assert.deepEqual(textStats(""), { words: 0, characters: 0, charactersNoSpaces: 0, lines: 0 });
  assert.deepEqual(textStats(" \n "), { words: 0, characters: 2, charactersNoSpaces: 0, lines: 0 });
  assert.equal(textStats("Кирилл матн 2026").words, 3);
});

test("removeExtraSpaces keeps line breaks and single spaces", () => {
  assert.equal(removeExtraSpaces("  bir   ikki\t\tuch  \r\n\r\n  toʻrt\u00a0\u00a0besh "), "bir ikki uch\r\n\r\ntoʻrt besh");
  assert.equal(removeExtraSpaces("so\u00ADz va\u200B gap"), "soz va gap");
  assert.equal(removeExtraSpaces("bir ikki"), "bir ikki");
});

test("removeEmptyLines and removeDuplicateLines", () => {
  assert.equal(removeEmptyLines("bir\n\n  \nikki"), "bir\nikki");
  assert.equal(removeDuplicateLines("Ali\nVali\nAli \n\nali\n\nVali"), "Ali\nVali\n\nali\n");
});

test("case change keeps ʻ and ʼ and works in both alphabets", () => {
  assert.equal(toUpper("oʻzbek maʼno шаҳар ғалаба"), "OʻZBEK MAʼNO ШАҲАР ҒАЛАБА");
  assert.equal(toLower("OʻZBEK ШАҲАР ISH"), "oʻzbek шаҳар ish");
});
