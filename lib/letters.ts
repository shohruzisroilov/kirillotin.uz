/** Letter tests shared by every rule set. Text can be long, so they use a lookup table. */

const LATIN = 1;
const CYRILLIC = 2;
const KIND = new Uint8Array(0x500);
for (const ch of "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz") KIND[ch.charCodeAt(0)] = LATIN;
for (let code = 0x410; code <= 0x44f; code++) KIND[code] = CYRILLIC;
for (const ch of "ЁёЎўҚқҒғҲҳ") KIND[ch.charCodeAt(0)] = CYRILLIC;

/** A Latin or a Cyrillic letter. */
export function isLetter(ch: string | undefined): boolean {
  return !!ch && KIND[ch.charCodeAt(0)] > 0;
}

export function isCyrLetter(ch: string | undefined): boolean {
  return !!ch && KIND[ch.charCodeAt(0)] === CYRILLIC;
}

export function isUpper(ch: string | undefined): boolean {
  return !!ch && ch !== ch.toLowerCase() && ch === ch.toUpperCase();
}

export const CYR_VOWELS = "аеёиоуыэюяўАЕЁИОУЫЭЮЯЎ";

/**
 * Every mark people type for oʻ / gʻ / tutuq belgisi:
 * ' (U+0027), ʻ (U+02BB), ’ (U+2019), ‘ (U+2018), ` (U+0060), ʼ (U+02BC),
 * ´ (U+00B4), ′ (U+2032).
 */
export const APOSTROPHES = "'ʻ’‘`ʼ´′";

/**
 * Invisible separator for text split into pieces that must be converted as
 * one (the runs of a Word paragraph). It passes through every converter
 * unchanged and is skipped when looking at a letter's neighbours, so a word
 * split across runs keeps its spelling rules.
 */
export const RUN_BREAK = "\uE000";

/** The character before (step -1) or after (step 1) position i, ignoring run breaks. */
export function neighbour(text: string, i: number, step: 1 | -1): string | undefined {
  let j = i + step;
  while (text[j] === RUN_BREAK) j += step;
  return text[j];
}

/**
 * Case for a letter that becomes several: whole-word capitals
 * (ШАҲАР → SHAHAR) vs. title case (Шаҳар → Shahar).
 */
export function matchCase(out: string, text: string, i: number): string {
  if (!out || !isUpper(text[i])) return out;
  return out.length > 1 && (isUpper(neighbour(text, i, 1)) || isUpper(neighbour(text, i, -1)))
    ? out.toUpperCase()
    : out.charAt(0).toUpperCase() + out.slice(1);
}

/**
 * Some apps (macOS file names, PDF copies) store й, ё, ў, ö, ğ, ş, ç as a
 * letter plus a separate accent. Joins those pairs and touches nothing else.
 */
export function joinAccents(text: string): string {
  if (!/[\u0306\u0308\u0327]/.test(text)) return text;
  return text.replace(/[иИуУgG]\u0306|[еЕoO]\u0308|[sScC]\u0327/g, (pair) => pair.normalize("NFC"));
}
