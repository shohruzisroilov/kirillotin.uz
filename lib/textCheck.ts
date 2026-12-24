/**
 * Finds the mistakes that make Uzbek text look right but break search,
 * sorting and spell-check: Latin and Cyrillic letters mixed inside one word
 * (they look identical), the wrong mark in oʻ / gʻ, the wrong tutuq belgisi,
 * and doubled spaces. It is not a spelling dictionary.
 */

export type IssueKind = "mixed" | "okina" | "tutuq" | "spaces";

export interface Issue {
  kind: IssueKind;
  /** Offset of the problem in the original text. */
  index: number;
  before: string;
  after: string;
}

export interface CheckResult {
  issues: Issue[];
  fixed: string;
  counts: Record<IssueKind, number>;
  /** Script most of the text is written in. */
  script: "cyrillic" | "latin";
}

const CYR = /[Ѐ-ӿ]/;
const LAT = /[A-Za-z]/;

/** Latin letters that look exactly like Cyrillic ones, and back. */
const LAT_TO_CYR: Record<string, string> = {
  a: "а", c: "с", e: "е", o: "о", p: "р", x: "х", y: "у",
  A: "А", B: "В", C: "С", E: "Е", H: "Н", K: "К", M: "М", O: "О", P: "Р", T: "Т", X: "Х", Y: "У",
};
const CYR_TO_LAT: Record<string, string> = Object.fromEntries(
  Object.entries(LAT_TO_CYR).map(([lat, cyr]) => [cyr, lat])
);

/** Marks people type in place of ʻ (oʻ, gʻ) or ʼ (tutuq belgisi). */
const WRONG_MARKS = "'’‘`´′";

function dominantScript(text: string): "cyrillic" | "latin" {
  let cyr = 0;
  let lat = 0;
  for (const ch of text) {
    if (CYR.test(ch)) cyr++;
    else if (LAT.test(ch)) lat++;
  }
  return cyr > lat ? "cyrillic" : "latin";
}

/** Rewrites look-alike letters of a mixed word into the word's own script. */
function fixMixedWord(word: string, preferred: "cyrillic" | "latin"): string {
  let cyr = 0;
  let lat = 0;
  for (const ch of word) {
    if (CYR.test(ch)) cyr++;
    else if (LAT.test(ch)) lat++;
  }
  // A word mostly in one script keeps that script; a tie follows the text.
  const target = cyr === lat ? preferred : cyr > lat ? "cyrillic" : "latin";
  const map = target === "cyrillic" ? LAT_TO_CYR : CYR_TO_LAT;
  return [...word].map((ch) => map[ch] ?? ch).join("");
}

export function checkText(text: string): CheckResult {
  const script = dominantScript(text);
  const issues: Issue[] = [];
  let out = "";
  let i = 0;

  const isLetter = (ch: string | undefined) => !!ch && (CYR.test(ch) || LAT.test(ch));

  while (i < text.length) {
    const ch = text[i];

    // Words: letters plus marks that sit inside them (oʻ, maʼno).
    if (isLetter(ch)) {
      let j = i;
      while (
        j < text.length &&
        (isLetter(text[j]) || (("ʻʼ" + WRONG_MARKS).includes(text[j]) && isLetter(text[j - 1]) && isLetter(text[j + 1])))
      ) {
        j++;
      }
      // A trailing oʻ / gʻ mark (bogʻ, toʻ) belongs to the word too.
      if ((text[j - 1] === "o" || text[j - 1] === "O" || text[j - 1] === "g" || text[j - 1] === "G") && ("ʻ" + WRONG_MARKS).includes(text[j] ?? "")) {
        j++;
      }
      let word = text.slice(i, j);

      if (CYR.test(word) && LAT.test(word)) {
        const fixedWord = fixMixedWord(word, script);
        if (fixedWord !== word) {
          issues.push({ kind: "mixed", index: i, before: word, after: fixedWord });
          word = fixedWord;
        }
      }

      if (!CYR.test(word)) {
        // oʻ / gʻ written with a wrong mark (o', o`, o’, oʼ).
        const okina = word.replace(/([OoGg])['’‘`´′ʼ]/g, "$1ʻ");
        if (okina !== word) {
          issues.push({ kind: "okina", index: i, before: word, after: okina });
          word = okina;
        }
        // Any other mark between letters is the tutuq belgisi ʼ (maʼno, sanʼat).
        const tutuq = word.replace(/([A-FH-NP-Za-fh-np-z])['’‘`´′ʻ](?=[A-Za-z])/g, "$1ʼ");
        if (tutuq !== word) {
          issues.push({ kind: "tutuq", index: i, before: word, after: tutuq });
          word = tutuq;
        }
      }

      out += word;
      i = j;
      continue;
    }

    // Two or more spaces between words (not indentation at a line start).
    if (ch === " " && text[i + 1] === " " && i > 0 && text[i - 1] !== "\n") {
      let j = i;
      while (text[j] === " ") j++;
      if (text[j] !== "\n" && j < text.length) {
        issues.push({ kind: "spaces", index: i, before: text.slice(i, j), after: " " });
        out += " ";
        i = j;
        continue;
      }
    }

    out += ch;
    i++;
  }

  const counts: Record<IssueKind, number> = { mixed: 0, okina: 0, tutuq: 0, spaces: 0 };
  for (const issue of issues) counts[issue.kind]++;

  return { issues, fixed: out, counts, script };
}
