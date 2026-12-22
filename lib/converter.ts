import { LOANWORDS } from "./loanwords.ts";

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
// Every apostrophe people type for oʻ / gʻ / tutuq belgisi:
// ' (U+0027), ʻ (U+02BB), ’ (U+2019), ‘ (U+2018), ` (U+0060), ʼ (U+02BC).
const APOSTROPHES = "'ʻ’‘`ʼ";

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

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function isCyrillic(text: string): boolean {
  return /[Ѐ-ӿ]/.test(text);
}

function isLetter(ch: string | undefined): boolean {
  return !!ch && /[a-zA-Zа-яА-ЯёЁўЎқҚғҒҳҲ]/.test(ch);
}

function isCyrLetter(ch: string | undefined): boolean {
  return !!ch && /[а-яА-ЯёЁўЎқҚғҒҳҲ]/.test(ch);
}

function isUpper(ch: string | undefined): boolean {
  return !!ch && ch !== ch.toLowerCase() && ch === ch.toUpperCase();
}

const CYR_VOWELS = "аеёиоуэюяўАЕЁИОУЭЮЯЎ";

/**
 * Invisible separator for text split into pieces that must be converted as
 * one (the runs of a Word paragraph). It passes through every converter
 * unchanged and is skipped when looking at a letter's neighbours, so a word
 * split across runs keeps its spelling rules.
 */
export const RUN_BREAK = "\uE000";

function neighbour(text: string, i: number, step: 1 | -1): string | undefined {
  let j = i + step;
  while (text[j] === RUN_BREAK) j += step;
  return text[j];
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
    const ch = text[i];
    let lat = latinLetterAt(text, i);

    if (isUpper(ch) && lat.length > 0) {
      const prev = neighbour(text, i, -1);
      const next = neighbour(text, i, 1);
      // Whole-word capitals (ШАҲАР → SHAHAR) vs. title case (Шаҳар → Shahar).
      lat =
        lat.length > 1 && (isUpper(next) || isUpper(prev))
          ? lat.toUpperCase()
          : lat.charAt(0).toUpperCase() + lat.slice(1);
    }
    result += lat;
  }
  return result;
}

// ─── Loanwords ───────────────────────────────────────────────────────────────

interface Loanword {
  latin: string;
  /** Each Cyrillic letter with the Latin letters it stands for ("" for ь / ъ). */
  letters: [cyr: string, lat: string][];
  wholeWord: boolean;
}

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
    const wholeWord = word.endsWith("ь");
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
  const word = lettersFrom(text, i - 1, 1, longestLoanword + 1).replace(/['ʻ’‘`ʼ]+$/, "");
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
    if (lower[i] === "y" && lower[i + 1] === "o" && APOSTROPHES.includes(text[i + 2] ?? "")) {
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
    for (const [lat, cyr] of latinToCyrillicPairs) {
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

// ─── Three Scripts Support ───────────────────────────────────────────────────

export type Script = "cyrillic" | "latin-old" | "latin-new";

export function detectScript(text: string): Script {
  if (isCyrillic(text)) {
    return "cyrillic";
  }
  // Check for characters specific to new Latin (Ö, ö, Ğ, ğ, Ş, ş, Ç, ç)
  if (/[öÖğĞşŞçÇ]/.test(text)) {
    return "latin-new";
  }
  return "latin-old";
}

// ─── Latin Old ↔ Latin New ───────────────────────────────────────────────────

export function latinOldToLatinNew(text: string): string {
  // 1. G' and O' variants with all types of apostrophes/modifiers:
  // ' (U+0027), ʻ (U+02BB), ’ (U+2019), ‘ (U+2018), ` (U+0060), ʼ (U+02BC)
  let result = text
    .replace(/G['ʻ’‘`ʼ]/g, "Ğ")
    .replace(/g['ʻ’‘`ʼ]/g, "ğ")
    .replace(/O['ʻ’‘`ʼ]/g, "Ö")
    .replace(/o['ʻ’‘`ʼ]/g, "ö");

  // 2. SH / Sh / sh
  result = result
    .replace(/SH/g, "Ş")
    .replace(/Sh/g, "Ş")
    .replace(/sh/g, "ş");

  // 3. CH / Ch / ch
  result = result
    .replace(/CH/g, "Ç")
    .replace(/Ch/g, "Ç")
    .replace(/ch/g, "ç");

  return result;
}

export function latinNewToLatinOld(text: string): string {
  let result = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "Ğ") {
      result += "Gʻ";
    } else if (ch === "ğ") {
      result += "gʻ";
    } else if (ch === "Ö") {
      result += "Oʻ";
    } else if (ch === "ö") {
      result += "oʻ";
    } else if (ch === "Ş") {
      const next = text[i + 1];
      const prev = text[i - 1];
      const isNextUpper = next && /[A-Z]/.test(next);
      const isPrevUpper = prev && /[A-Z]/.test(prev);
      result += isNextUpper || isPrevUpper ? "SH" : "Sh";
    } else if (ch === "ş") {
      result += "sh";
    } else if (ch === "Ç") {
      const next = text[i + 1];
      const prev = text[i - 1];
      const isNextUpper = next && /[A-Z]/.test(next);
      const isPrevUpper = prev && /[A-Z]/.test(prev);
      result += isNextUpper || isPrevUpper ? "CH" : "Ch";
    } else if (ch === "ç") {
      result += "ch";
    } else {
      result += ch;
    }
  }
  return result;
}

// ─── Universal Converter (Any Script to Any Script) ──────────────────────────

export function convertText(text: string, from: Script, to: Script): string {
  if (!text || from === to) return text;

  // 1. From Cyrillic
  if (from === "cyrillic") {
    const oldLat = cyrillicToLatin(text);
    return to === "latin-old" ? oldLat : latinOldToLatinNew(oldLat);
  }

  // 2. From Latin Old
  if (from === "latin-old") {
    if (to === "cyrillic") return latinToCyrillic(text);
    if (to === "latin-new") return latinOldToLatinNew(text);
  }

  // 3. From Latin New
  if (from === "latin-new") {
    const oldLat = latinNewToLatinOld(text);
    return to === "latin-old" ? oldLat : latinToCyrillic(oldLat);
  }

  return text;
}
