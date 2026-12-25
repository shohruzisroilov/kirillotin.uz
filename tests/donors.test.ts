import assert from "node:assert/strict";
import { test } from "node:test";
import { donors } from "../lib/donors.ts";
import { formatMonth } from "../lib/formatDate.ts";

test("every supporter has a name and a month, newest first", () => {
  for (const { name, month } of donors) {
    assert.ok(name.trim() && name === name.trim(), `"${name}"`);
    assert.match(month, /^20\d\d-(0[1-9]|1[0-2])$/, name);
    assert.doesNotMatch(name, /\d{3}/, `${name}: no amounts or phone numbers`);
  }
  const months = donors.map((donor) => donor.month);
  assert.deepEqual(months, [...months].sort().reverse());
});

test("a month is written in each language", () => {
  assert.equal(formatMonth("2026-12", "uz-lat"), "2026-yil dekabr");
  assert.equal(formatMonth("2026-12", "uz-cyr"), "2026 йил декабрь");
  assert.equal(formatMonth("2026-01", "ru"), "январь 2026");
  assert.equal(formatMonth("2026-01", "en"), "January 2026");
});
