import { APOSTROPHES, RUN_BREAK, isLetter } from "./letters.ts";

/** Characters that end a link. */
const STOP = "\\s<>\"“”«»'’‘ʻʼ";
/** A path may hold an apostrophe inside a word: /wiki/Oʻzbek_alifbosi. */
const PATH = `(?:\\/(?:[^${STOP}]|['’‘ʻʼ](?=[A-Za-z]))*)?`;

/**
 * Parts of a text that are not words and must survive conversion as they
 * are: links, e-mail addresses, @usernames, domains, file names, HTML tags
 * and entities. Quantifiers are bounded so that long text stays fast.
 */
const LINKS_AND_CODE = [
  `(?:https?:\\/\\/|\\bwww\\.)[^\\/${STOP}]+${PATH}`,
  "\\b[\\w.+-]{1,64}@[a-zA-Z0-9-]{1,63}(?:\\.[a-zA-Z0-9-]{1,63}){1,4}",
  "@[A-Za-z0-9_]{3,32}",
  "\\b[a-zA-Z0-9-]{1,63}(?:\\.[a-zA-Z0-9-]{1,63}){0,3}\\.(?:uz|com|ru|org|net|edu|gov|info|dev|app|io|kz|online|site)\\b" + PATH,
  "(?:\\b[\\w-]{1,64})?\\.(?:docx?|xlsx?|pptx?|pdf|txt|csv|zip|rar|jpe?g|png|mp3|mp4|exe|apk|html?)\\b",
  "<\\/?[a-zA-Z][a-zA-Z0-9-]{0,20}(?:\\s+[\\w:-]{1,40}=(?:\"[^\"<>]*\"|'[^'<>]*'|[^\\s\"'<>]+)){0,20}\\s*\\/?>",
  "&(?:[a-zA-Z]{2,8}|#\\d{2,6});",
].join("|");

/**
 * Roman numerals stay Latin in Cyrillic text too: XXI asr → XXI аср. A
 * single I, V or X may be an initial (I. Karimov), so it counts only before
 * a word that takes a number.
 */
const ROMAN = [
  "\\b(?:X{1,3}(?:IX|IV|VI{0,3}|I{1,3})|X{2,3}|IX|IV|VI{1,3}|I{2,3})\\b",
  "\\b[IVX](?=[\\s-]{1,2}(?:asr|bob|sinf|chorak|qism|kurs|jild|boʻlim|bo'lim|bosqich|guruh)\\w{0,12}\\b)",
].join("|");

const CYRILLIC_SOURCE = new RegExp(LINKS_AND_CODE, "g");
const LATIN_SOURCE = new RegExp(`${LINKS_AND_CODE}|(${ROMAN})`, "g");

/** Runs `convert` on everything except the protected parts of the text. */
export function convertOutsideProtected(
  text: string,
  source: "latin" | "cyrillic",
  convert: (part: string) => string
): string {
  let out = "";
  let last = 0;
  for (const match of text.matchAll(source === "latin" ? LATIN_SOURCE : CYRILLIC_SOURCE)) {
    const start = match.index;
    const end = start + match[0].length;
    if (match[1]) {
      // Not a numeral when it is a piece of a longer word (oʻXI, or a word split by Word).
      const around = [text[start - 1], text[end]];
      if (around.some((ch) => ch && (isLetter(ch) || ch === RUN_BREAK || APOSTROPHES.includes(ch)))) continue;
    }
    out += convert(text.slice(last, start)) + match[0];
    last = end;
  }
  return last === 0 ? convert(text) : out + convert(text.slice(last));
}
