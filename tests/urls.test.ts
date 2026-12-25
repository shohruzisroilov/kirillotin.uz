import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import nextConfig from "../next.config.ts";
import { postMeta } from "../lib/postMeta.ts";
import { TOOLS } from "../lib/tools.ts";

const slugs = postMeta.map((post) => post.slug);

test("addresses are short, lowercase Latin words joined with hyphens", () => {
  for (const slug of [...slugs, ...TOOLS.map((tool) => tool.slug)]) {
    assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(slug.length <= 45, `${slug} is too long`);
  }
  assert.equal(new Set(slugs).size, slugs.length);
});

test("old addresses lead straight to a page that exists", async () => {
  const redirects = await nextConfig.redirects!();
  const sources = new Set(redirects.map((item) => item.source));
  for (const { source, destination, ...rest } of redirects) {
    assert.ok("permanent" in rest && rest.permanent, `${source} is not permanent`);
    assert.ok(!sources.has(destination), `${source} goes through a second redirect`);
    const post = destination.match(/^\/blog\/(.+)$/)?.[1];
    assert.ok(post ? slugs.includes(post) : existsSync(`app${destination}/page.tsx`), `${destination} does not exist`);
    assert.ok(!slugs.includes(source.replace("/blog/", "")), `${source} is a live article`);
  }
});
