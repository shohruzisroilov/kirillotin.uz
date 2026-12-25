import assert from "node:assert/strict";
import { test } from "node:test";
import { shouldAskForSupport } from "../lib/donate.ts";

const DAY = 24 * 60 * 60 * 1000;
const NOW = 100 * DAY;

test("support is asked for after a file, or from the third copied text", () => {
  assert.equal(shouldAskForSupport("download", 0, 0, NOW), true);
  assert.equal(shouldAskForSupport("copy", 1, 0, NOW), false);
  assert.equal(shouldAskForSupport("copy", 2, 0, NOW), false);
  assert.equal(shouldAskForSupport("copy", 3, 0, NOW), true);
});

test("support is asked for at most once in five days", () => {
  assert.equal(shouldAskForSupport("download", 9, NOW - 4 * DAY, NOW), false);
  assert.equal(shouldAskForSupport("copy", 9, NOW - 4 * DAY, NOW), false);
  assert.equal(shouldAskForSupport("download", 0, NOW - 5 * DAY, NOW), true);
});
