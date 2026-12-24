// Builds the Chrome extension from the site's own converter, so the
// extension and kirillotin.uz always transliterate the same way.
//
//   node extension/build.mjs
//
// Output: extension/dist/ (load it unpacked in chrome://extensions) and
// extension/kirillotin-extension.zip (upload it to the Chrome Web Store).
import { readFile, writeFile, mkdir, rm, copyFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import sharp from "sharp";
import JSZip from "jszip";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const src = join(here, "src");
const dist = join(here, "dist");

await rm(dist, { recursive: true, force: true });
await mkdir(join(dist, "icons"), { recursive: true });

// 1. The converter, as a classic script that sets a global. It is injected
//    into pages (content scripts cannot be ES modules) and loaded by the popup.
//    Its modules are joined in dependency order, without imports and exports.
const MODULES = ["letters", "protect", "loanwords", "converter"];
const sources = await Promise.all(
  MODULES.map((name) => readFile(join(root, "lib", `${name}.ts`), "utf8"))
);
const converterTs = sources
  .join("\n")
  .replace(/^import [\s\S]*?from "\.\/[a-z]+\.ts";\r?\n/gm, "");
const { outputText } = ts.transpileModule(converterTs, {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext },
});
const body = outputText.replace(/^export /gm, "");
const converterJs = `/* Generated from lib/converter.ts by extension/build.mjs. Do not edit. */
(() => {
${body}
globalThis.KirillotinConverter = { convertText, detectScript };
})();
`;
await writeFile(join(dist, "converter.js"), converterJs);

// 2. Static files.
for (const file of ["manifest.json", "background.js", "inject.js", "popup.html", "popup.js", "popup.css"]) {
  await copyFile(join(src, file), join(dist, file));
}

// 3. Icons in the sizes Chrome asks for. The small ones carry only the letters.
const icon = join(root, "public", "logo-kl.png");
const smallIcon = join(root, "app", "icon.png");
for (const size of [16, 32, 48, 128]) {
  await sharp(size < 48 ? smallIcon : icon).resize(size, size).png().toFile(join(dist, "icons", `icon-${size}.png`));
}

// 4. Zip for the Chrome Web Store.
const zip = new JSZip();
async function addDir(dir, prefix = "") {
  const { readdir } = await import("node:fs/promises");
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await addDir(full, `${prefix}${entry.name}/`);
    else zip.file(`${prefix}${entry.name}`, await readFile(full));
  }
}
await addDir(dist);
await writeFile(join(here, "kirillotin-extension.zip"), await zip.generateAsync({ type: "nodebuffer" }));

console.log("Built extension/dist and extension/kirillotin-extension.zip");
