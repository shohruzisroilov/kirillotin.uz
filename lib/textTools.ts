/** Counting and clean-up for plain text. Nothing here changes letters or word order. */

export interface TextStats {
  words: number;
  /** Visible characters and spaces, without line breaks. */
  characters: number;
  charactersNoSpaces: number;
  /** Lines that have something on them. */
  lines: number;
}

/** A token counts as a word if it has a letter or a digit, so "—" does not. */
export function countWords(text: string): number {
  return (text.match(/\S+/g) ?? []).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

export function textStats(text: string): TextStats {
  const words = countWords(text);
  // Unicode code points, so an emoji is not counted as two characters.
  const characters = [...text.replace(/[\r\n]/g, "")].length;
  const charactersNoSpaces = [...text.replace(/\s/g, "")].length;
  const lines = text.split(/\r?\n/).filter((line) => line.trim()).length;
  return { words, characters, charactersNoSpaces, lines };
}

/** Characters that take no space on screen but break search: soft hyphen, zero-width space, word joiner, BOM. */
const INVISIBLE = /[\u00AD\u200B\u2060\uFEFF]/g;

/** One space between words, none at the ends of a line. Also drops invisible characters. */
export function removeExtraSpaces(text: string): string {
  return text
    .replace(INVISIBLE, "")
    .replace(/[^\S\r\n]+/g, " ")
    .replace(/^ | $/gm, "")
    .replace(/ (?=\r)/g, "");
}

export function removeEmptyLines(text: string): string {
  return text.split("\n").filter((line) => line.trim()).join("\n");
}

/** Keeps the first of identical lines. Spaces at the ends are ignored; empty lines stay. */
export function removeDuplicateLines(text: string): string {
  const seen = new Set<string>();
  return text
    .split("\n")
    .filter((line) => {
      const key = line.trim();
      if (!key) return true;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .join("\n");
}

export const toUpper = (text: string) => text.toLocaleUpperCase("uz");
export const toLower = (text: string) => text.toLocaleLowerCase("uz");
