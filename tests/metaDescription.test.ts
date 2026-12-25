import assert from "node:assert/strict";
import { test } from "node:test";
import { translations } from "../lib/translations.ts";

test("search descriptions fit in 160 characters, or the site cuts their end off", () => {
  for (const [locale, t] of Object.entries(translations)) assert.ok(t.metaDesc.length <= 160, `${locale}: ${t.metaDesc.length}`);
});
