import {
  APOSTROPHES,
  CYR_VOWELS,
  RUN_BREAK,
  isCyrLetter,
  isLetter,
  isUpper,
  joinAccents,
  matchCase,
  neighbour,
} from "./letters.ts";
import { LOANWORDS, WHOLE_WORDS } from "./loanwords.ts";
import { convertOutsideProtected } from "./protect.ts";

// ─── Cyrillic → Latin map ────────────────────────────────────────────────────
const cyrillicToLatinMap: Record<string, string> = {
  // Uppercase
  А: "A",  Б: "B",  В: "V",  Г: "G",  Ғ: "Gʻ", Д: "D",
  Е: "E",  Ё: "Yo", Ж: "J",  З: "Z",  И: "I",  Й: "Y",
  К: "K",  Қ: "Q",  Л: "L",  М: "M",  Н: "N",
  О: "O",  П: "P",  Р: "R",  С: "S",  Т: "T",  У: "U",
  Ў: "Oʻ", Ф: "F",  Х: "X",  Ц: "Ts", Ч: "Ch", Ш: "Sh",
  Щ: "Sh", Ъ: "ʼ",  Ы: "I",  Ь: "",   Э: "E",  Ю: "Yu",
  Я: "Ya", Ҳ: "H",
  // Lowercase
  а: "a",  б: "b",  в: "v",  г: "g",  ғ: "gʻ", д: "d",
  е: "e",  ё: "yo", ж: "j",  з: "z",  и: "i",  й: "y",
  к: "k",  қ: "q",  л: "l",  м: "m",  н: "n",
  о: "o",  п: "p",  р: "r",  с: "s",  т: "t",  у: "u",
  ў: "oʻ", ф: "f",  х: "x",  ц: "ts", ч: "ch", ш: "sh",
  щ: "sh", ъ: "ʼ",  ы: "i",  ь: "",   э: "e",  ю: "yu",
  я: "ya", ҳ: "h",
};

// ─── Latin → Cyrillic map ────────────────────────────────────────────────────
// Ordered longest-first so multi-char sequences match before single chars.
// "ts" is deliberately absent: in Latin text it is almost always т + с
// (ketsa, aytsam); ц is handled separately in latinToCyrillic.
const latinToCyrillicPairs: [string, string][] = [
  // 4-char
  ["shch", "щ"],
  // 2-char
  ["sh", "ш"],
  ["ch", "ч"],
  ["yo", "ё"],
  ["yu", "ю"],
  ["ya", "я"],
  ["ye", "е"],
  ...[...APOSTROPHES].map((ap): [string, string] => [`g${ap}`, "ғ"]),
  ...[...APOSTROPHES].map((ap): [string, string] => [`o${ap}`, "ў"]),
  // 1-char
  ["a", "а"], ["b", "б"], ["v", "в"], ["g", "г"], ["d", "д"],
  ["f", "ф"], ["h", "ҳ"], ["i", "и"], ["j", "ж"], ["k", "к"],
  ["l", "л"], ["m", "м"], ["n", "н"], ["o", "о"], ["p", "п"],
  ["q", "қ"], ["r", "р"], ["s", "с"], ["t", "т"], ["u", "у"],
  ["w", "в"], ["x", "х"], ["y", "й"], ["z", "з"],
];

/** The same pairs by first letter, so each position checks only a few. */
const pairsByFirstLetter = new Map<string, [string, string][]>();
for (const pair of latinToCyrillicPairs) {
  const first = pair[0][0];
  pairsByFirstLetter.set(first, [...(pairsByFirstLetter.get(first) ?? []), pair]);
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function isCyrillic(text: string): boolean {
  return /[Ѐ-ӿ]/.test(text);
}

/** Up to `max` letters right before (step -1) or after (step 1) position i, lower-cased. */
function lettersFrom(text: string, i: number, step: 1 | -1, max: number): string {
  let out = "";
  for (let j = i + step; out.length < max; j += step) {
    if (text[j] === RUN_BREAK) continue;
    if (!isLetter(text[j]) && !(text[j] && APOSTROPHES.includes(text[j]))) break;
    out = step === 1 ? out + text[j] : text[j] + out;
  }
  return out.toLowerCase();
}

/** What follows "moʻ" in words written with ъ in Cyrillic: moʻjiza → мўъжиза. */
const TUTUQ_AFTER_MO = /^(jiza|jaz|tabar|tadil|min)/;

/**
 * -siya / -sion after k, p, n is -ция / -цион (funksiya, korrupsiya, auksion)
 * except in words with these letters before it: pensiya, refleksiya, jinsiyat.
 */
const KEEPS_S =
  /(jin|pen|pan|vakan|valen|flek|anne?k|oplek|orek|dislek|asfik|filak|ilep|biop|autop|pep|lamp)$/;

// ─── Cyrillic → Latin ────────────────────────────────────────────────────────

/** Lower-case Latin spelling of the Cyrillic letter at position i. */
function latinLetterAt(text: string, i: number): string {
  const ch = text[i];
  const prev = neighbour(text, i, -1);
  const next = neighbour(text, i, 1);
  const lower = ch.toLowerCase();
  let lat: string;

  if (lower === "е") {
    // Е is "ye" at the start of a word, after a vowel and after ъ / ь.
    const ye =
      !isCyrLetter(prev) || CYR_VOWELS.includes(prev!) || "ъьЪЬ".includes(prev!);
    lat = ye ? "ye" : "e";
  } else if (lower === "ц") {
    // Ц is "ts" after a vowel, otherwise "s" (sirk, konsert, militsiya);
    // цц is written once (пицца → pitsa).
    lat =
      prev?.toLowerCase() === "ц" ? "" : prev && CYR_VOWELS.includes(prev) ? "ts" : "s";
  } else if (lower === "о" && prev?.toLowerCase() === "ь") {
    // бульон → bulyon, батальон → batalyon.
    lat = "yo";
  } else if (lower === "ъ" && prev?.toLowerCase() === "ў") {
    // No tutuq belgisi after oʻ: мўъжиза → moʻjiza, мўътабар → moʻtabar.
    lat = "";
  } else if (
    lower === "ъ" &&
    "еёюяЕЁЮЯ".includes(next ?? "-") &&
    !(prev && CYR_VOWELS.includes(prev))
  ) {
    // ъ between a consonant and е/ё/ю/я is not written: объект → obyekt.
    // After a vowel it is a tutuq belgisi and stays: меъёр → meʼyor.
    lat = "";
  } else if (lower === "ю" && prev?.toLowerCase() === "б" && lettersFrom(text, i, 1, 3) === "дже") {
    // Official spelling: бюджет → budjet.
    lat = "u";
  } else if (lower === "ҳ" && prev?.toLowerCase() === "с") {
    // ʼ keeps s + h from reading as "sh": Исҳоқ → Isʼhoq, асҳоб → asʼhob.
    lat = "ʼh";
  } else if (
    lower === "я" &&
    /(сент|окт)$/.test(lettersFrom(text, i, -1, 4)) &&
    lettersFrom(text, i, 1, 2) === "бр"
  ) {
    // Official spelling: сентябрь → sentabr, октябрь → oktabr.
    lat = "a";
  } else {
    lat = cyrillicToLatinMap[lower] ?? ch;
  }
  return lat;
}

export function cyrillicToLatin(text: string): string {
  let result = "";
  for (let i = 0; i < text.length; i++) {
    result += isLlc(text, i) ? "Ch" : matchCase(latinLetterAt(text, i), text, i);
  }
  return result;
}

/** МЧЖ is written MChJ, unlike other abbreviations: АҚШ → AQSH. */
function isLlc(text: string, i: number): boolean {
  const word = [-2, -1, 0, 1, 2].map((step) => letterAway(text, i, step));
  return word.slice(1, 4).join("") === "МЧЖ" && !isLetter(word[0]) && !(isLetter(word[4]) && isUpper(word[4]));
}

/** The character `step` places away from position i, ignoring run breaks. */
function letterAway(text: string, i: number, step: number): string | undefined {
  let ch: string | undefined = text[i];
  const way = step < 0 ? -1 : 1;
  for (let j = i, left = Math.abs(step); left > 0; left--) {
    do j += way;
    while (text[j] === RUN_BREAK);
    ch = text[j];
  }
  return ch;
}

// ─── Loanwords ───────────────────────────────────────────────────────────────

interface Loanword {
  latin: string;
  /** Each Cyrillic letter with the Latin letters it stands for ("" for ь / ъ). */
  letters: [cyr: string, lat: string][];
  wholeWord: boolean;
}

const TRAILING_MARKS = new RegExp(`[${APOSTROPHES}]+$`);

const LOANWORD_KEY = 3;
let loanwordIndex: Map<string, Loanword[]> | undefined;
let longestLoanword = 0;

/** Loanwords by their first Latin letters, best match first. */
function getLoanwordIndex(): Map<string, Loanword[]> {
  if (loanwordIndex) return loanwordIndex;
  const index = new Map<string, Loanword[]>();
  const add = (letters: Loanword["letters"], wholeWord: boolean) => {
    const latin = letters.map(([, lat]) => lat).join("");
    const key = latin.slice(0, LOANWORD_KEY);
    index.set(key, [...(index.get(key) ?? []), { latin, letters, wholeWord }]);
    longestLoanword = Math.max(longestLoanword, latin.length);
  };
  for (const word of LOANWORDS) {
    const letters = [...word].map((cyr, i): [string, string] => [cyr, latinLetterAt(word, i)]);
    const wholeWord = word.endsWith("ь") || WHOLE_WORDS.has(word);
    add(letters, wholeWord);
    // People also keep "ts" where the rules give "s": kontsert, tsirk.
    if (letters.some(([cyr, lat]) => cyr === "ц" && lat === "s")) {
      add(letters.map(([cyr, lat]) => [cyr, cyr === "ц" && lat ? "ts" : lat]), wholeWord);
    }
  }
  for (const list of index.values()) {
    list.sort(
      (a, b) => b.latin.length - a.latin.length || Number(b.wholeWord) - Number(a.wholeWord)
    );
  }
  return (loanwordIndex = index);
}

/** The loanword that the Latin word starting at position i begins with, if any. */
function loanwordAt(text: string, i: number): Loanword | undefined {
  const index = getLoanwordIndex();
  const entries = index.get(lettersFrom(text, i - 1, 1, LOANWORD_KEY));
  if (!entries) return undefined;
  const word = lettersFrom(text, i - 1, 1, longestLoanword + 1).replace(TRAILING_MARKS, "");
  return entries.find((w) =>
    w.wholeWord ? word === w.latin : word.startsWith(w.latin)
  );
}

// ─── Latin → Cyrillic ────────────────────────────────────────────────────────

export function latinToCyrillic(text: string): string {
  let result = "";
  let i = 0;
  const lower = text.toLowerCase();

  const withCase = (cyr: string, src: string) =>
    isUpper(src) ? cyr.toUpperCase() : cyr;

  while (i < text.length) {
    const prev = neighbour(text, i, -1);
    const next = neighbour(text, i, 1);

    const loanword =
      isLetter(text[i]) && !isLetter(prev) ? loanwordAt(text, i) : undefined;
    if (loanword) {
      let upper = false;
      for (const [cyr, lat] of loanword.letters) {
        if (lat) {
          while (text[i] === RUN_BREAK) result += text[i++];
          upper = isUpper(text[i]);
          for (let n = 0; n < lat.length; i++) {
            if (text[i] === RUN_BREAK) result += RUN_BREAK;
            else n++;
          }
        }
        // ь / ъ have no letter of their own: capital only inside capitals
        // (СЪЕЗД, but Съезд).
        const after = lat || i >= text.length ? undefined : text[i] === RUN_BREAK ? neighbour(text, i, 1) : text[i];
        const capital = upper && (!isLetter(after) || isUpper(after));
        result += capital ? cyr.toUpperCase() : cyr;
      }
      continue;
    }

    // Apostrophes not consumed by oʻ / gʻ: ъ between letters (maʼno),
    // otherwise punctuation that is kept as typed ('salom').
    if (APOSTROPHES.includes(text[i])) {
      result += isLetter(prev) && isLetter(next) ? "ъ" : text[i];
      i++;
      continue;
    }

    // s + apostrophe + h separates с and ҳ (Isʼhoq → Исҳоқ), unlike "sh".
    if (lower[i] === "s" && next && APOSTROPHES.includes(next) && lower[i + 2] === "h") {
      result += withCase("с", text[i]) + withCase("ҳ", text[i + 2]);
      i += 3;
      continue;
    }

    // A consonant before "ye" means ь: karyera → карьера, Vasilyev → Васильев.
    if (lower[i] === "y" && next?.toLowerCase() === "e" && /[pbmvdtnrls]/i.test(prev ?? "")) {
      result += withCase("ь", text[i]);
    }

    // yoʻl / yoʻq: й + ў, not ё + ъ.
    if (lower[i] === "y" && lower[i + 1] === "o" && text[i + 2] && APOSTROPHES.includes(text[i + 2])) {
      result += withCase("й", text[i]);
      i++;
      continue;
    }

    // ц where Latin spelling keeps "ts" for it: -tsiya, -tsion (militsiya,
    // operatsion) and word-initial ts (tsement). Elsewhere "ts" is т + с (ketsa, aytsam).
    if (
      lower[i] === "t" &&
      lower[i + 1] === "s" &&
      (lower.startsWith("tsiya", i) || lower.startsWith("tsion", i) || !isLetter(prev))
    ) {
      result +=
        isUpper(text[i]) && isUpper(text[i + 1])
          ? "Ц"
          : withCase("ц", text[i]);
      i += 2;
      continue;
    }

    if (
      lower[i] === "s" &&
      /[kpn]/i.test(prev ?? "") &&
      /^i(ya|on)/.test(lettersFrom(text, i, 1, 3)) &&
      !KEEPS_S.test(lettersFrom(text, i, -1, 6))
    ) {
      result += withCase("ц", text[i]);
      i++;
      continue;
    }

    // Word-initial / post-vowel "e" → "э"; otherwise "е"
    if (lower[i] === "e") {
      const atStart =
        !isLetter(prev) ||
        /[aeiouAEIOUаеиоуэыюяёАЕИОУЭЫЮЯЁ]/.test(prev ?? "");
      const cyr = atStart ? "э" : "е";
      const isUpper = text[i] === "E";
      result += isUpper ? cyr.toUpperCase() : cyr;
      i++;
      continue;
    }

    const start = i;
    let matched = false;
    for (const [lat, cyr] of pairsByFirstLetter.get(lower[i]) ?? []) {
      if (lower.startsWith(lat, i)) {
        const src = text.slice(i, i + lat.length);
        // For uppercase detection, only count alphabetic chars (skip apostrophes).
        const letters = src.replace(/[^a-zA-Zа-яА-ЯёЁ]/g, "");
        const allUpper =
          letters.length > 0 &&
          letters === letters.toUpperCase() &&
          letters !== letters.toLowerCase();
        const firstChar = src[0];
        const firstUpper =
          firstChar === firstChar.toUpperCase() &&
          firstChar !== firstChar.toLowerCase();

        if (allUpper && lat.length > 1) {
          result += cyr.toUpperCase();
        } else if (firstUpper) {
          result += cyr.charAt(0).toUpperCase() + cyr.slice(1);
        } else {
          result += cyr;
        }
        i += lat.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      result += text[i];
      i++;
      continue;
    }

    const last = i - 1;
    if (
      lower[start] === "o" &&
      last > start &&
      prev?.toLowerCase() === "m" &&
      TUTUQ_AFTER_MO.test(lettersFrom(text, last, 1, 5))
    ) {
      result += isUpper(neighbour(text, last, 1)) ? "Ъ" : "ъ";
    }
  }

  return result;
}

// ─── Scripts ─────────────────────────────────────────────────────────────────

export type Script = "cyrillic" | "latin-old" | "latin-new";

/** Below this share of Cyrillic letters a text is Latin with a few foreign letters. */
const MIN_CYRILLIC_SHARE = 0.2;

/**
 * A guess, not language identification: Russian is reported as "cyrillic"
 * because short Uzbek and Russian texts can use exactly the same letters.
 */
export function detectScript(text: string): Script {
  let cyrillic = 0;
  let letters = 0;
  for (const ch of text) {
    if (isCyrLetter(ch)) cyrillic++;
    if (isLetter(ch)) letters++;
  }
  if (cyrillic > 0 && cyrillic >= letters * MIN_CYRILLIC_SHARE) return "cyrillic";
  return /[öÖğĞşŞçÇ]/.test(joinAccents(text)) ? "latin-new" : "latin-old";
}

// ─── Latin Old ↔ Latin New ───────────────────────────────────────────────────

const G_MARK = new RegExp(`g[${APOSTROPHES}]`, "gi");
const O_MARK = new RegExp(`o[${APOSTROPHES}]`, "gi");

export function latinOldToLatinNew(text: string): string {
  const pick = (upper: string, lower: string) => (pair: string) => (isUpper(pair[0]) ? upper : lower);
  return text
    .replace(G_MARK, pick("Ğ", "ğ"))
    .replace(O_MARK, pick("Ö", "ö"))
    .replace(/sh/gi, pick("Ş", "ş"))
    .replace(/ch/gi, pick("Ç", "ç"));
}

const NEW_TO_OLD: Record<string, string> = { ğ: "gʻ", ö: "oʻ", ş: "sh", ç: "ch" };

export function latinNewToLatinOld(text: string): string {
  let result = "";
  for (let i = 0; i < text.length; i++) {
    const old = NEW_TO_OLD[text[i].toLowerCase()];
    result += old ? matchCase(old, text, i) : text[i];
  }
  return result;
}

// ─── Any script to any script ────────────────────────────────────────────────

/**
 * The source script to use after the text changed. The current one stays when
 * the text gives no reason to leave it: no letters yet, or plain Latin letters
 * that both Latin alphabets share.
 */
export function sourceScriptFor(text: string, current: Script): Script {
  if (!/\p{L}/u.test(text)) return current;
  const detected = detectScript(text);
  const isOldLatin = /sh|ch|[og]['ʻ’‘`ʼ´′]/i.test(text);
  return current === "latin-new" && detected === "latin-old" && !isOldLatin ? current : detected;
}

/** The natural target for a source script: Cyrillic ↔ official Latin. */
export function counterpartScript(s: Script): Script {
  return s === "cyrillic" ? "latin-old" : "cyrillic";
}

/**
 * The direction for a text. The chosen target stays as long as it makes sense;
 * when the text turns out to be in the other alphabet, the target flips. The
 * new Latin alphabet is never a default, so once chosen it stays the target.
 */
export function detectDirection(text: string, from: Script, to: Script): { from: Script; to: Script } {
  const detected = sourceScriptFor(text, from);
  if (to === "latin-new" && detected !== to) return { from: detected, to };
  const familyChanged = (detected === "cyrillic") !== (from === "cyrillic");
  return { from: detected, to: familyChanged || to === detected ? counterpartScript(detected) : to };
}

// ─── Dates ───────────────────────────────────────────────────────────────────

/*
 * An ordinal in digits takes a hyphen in Latin (imlo qoidalari, 56-band:
 * 1991-yilning 1-sentabri, 60-yillar), while Cyrillic writes years and dates
 * apart: 1991 йил 1 сентябрь. "25 йил" is an amount and stays apart in both.
 */
const YEAR = "(?<!\\d)(?:1[1-9]|20)\\d\\d";
const DECADE = "(?<!\\d)[1-9]0";
const DAY = "(?<!\\d)(?:[12]\\d|3[01]|0?[1-9])";
const BREAK = `${RUN_BREAK}?`;
const NOT_LETTER = "(?![A-Za-zА-Яа-яЁёЎўҚқҒғҲҳʻʼ'’‘])";
/** The suffixes tell 5 майда from 5 майдон, and 5 мартда from 5 марта. */
const CYR_MONTH = `(?:январ|феврал|март|апрел|май|июн|июл|август|сентябр|октябр|ноябр|декабр)ь?(?:и|да|даги|дан|га|гача|ни|нинг|ида|идаги|идан|ига|игача|ини|ининг)?${NOT_LETTER}`;
const LAT_MONTH = `(?:yanvar|fevral|mart|aprel|may|iyun|iyul|avgust|sentabr|oktabr|noyabr|dekabr)(?:i|da|dagi|dan|ga|gacha|ni|ning|ida|idagi|idan|iga|igacha|ini|ining)?${NOT_LETTER}`;

const CYR_DATE = new RegExp(`(${YEAR}${BREAK})[ \\u00A0](?=${BREAK}йил)|(${DECADE}${BREAK})[ \\u00A0](?=${BREAK}йиллар)|(${DAY}${BREAK})[ \\u00A0](?=${BREAK}${CYR_MONTH})`, "gi");
const LAT_DATE = new RegExp(`(${YEAR}${BREAK})-(?=${BREAK}yil)|(${DECADE}${BREAK})-(?=${BREAK}yillar)|(${DAY}${BREAK})-(?=${BREAK}${LAT_MONTH})`, "gi");

const joinDates = (cyrillic: string) => cyrillic.replace(CYR_DATE, (_m, year, decade, day) => `${year ?? decade ?? day}-`);
const splitDates = (latin: string) => latin.replace(LAT_DATE, (_m, year, decade, day) => `${year ?? decade ?? day} `);

/** Converts to Uzbek Cyrillic or current Latin first, then to the target. */
function convertWords(text: string, from: Script, to: Script): string {
  if (from === "cyrillic") {
    const latin = cyrillicToLatin(joinDates(text));
    return to === "latin-new" ? latinOldToLatinNew(latin) : latin;
  }
  if (to === "latin-new") return latinOldToLatinNew(text);
  const latin = from === "latin-new" ? latinNewToLatinOld(text) : text;
  return to === "latin-old" ? latin : latinToCyrillic(splitDates(latin));
}

export function convertText(text: string, from: Script, to: Script): string {
  if (!text || from === to) return text;
  const source = from === "cyrillic" ? "cyrillic" : "latin";
  return convertOutsideProtected(joinAccents(text), source, (part) => convertWords(part, from, to));
}
