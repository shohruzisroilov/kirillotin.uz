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

// ─── Cyrillic → Latin ────────────────────────────────────────────────────────

export function cyrillicToLatin(text: string): string {
  let result = "";
  for (let i = 0; i < text.length; i++) {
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
      // Ц is "ts" after a vowel, otherwise "s" (sirk, konsert, militsiya).
      lat = prev && CYR_VOWELS.includes(prev) ? "ts" : "s";
    } else if (lower === "ъ" && "еёюяЕЁЮЯ".includes(next ?? "-")) {
      // ъ before е/ё/ю/я is not written: объект → obyekt, подъезд → podyezd.
      lat = "";
    } else {
      lat = cyrillicToLatinMap[lower] ?? ch;
    }

    if (isUpper(ch) && lat.length > 0) {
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

    // yoʻl / yoʻq: й + ў, not ё + ъ.
    if (lower[i] === "y" && lower[i + 1] === "o" && APOSTROPHES.includes(text[i + 2] ?? "")) {
      result += withCase("й", text[i]);
      i++;
      continue;
    }

    // ц only where Latin spelling keeps "ts" for it: -tsiya (militsiya) and
    // word-initial ts (tsement). Elsewhere "ts" is т + с (ketsa, aytsam).
    if (
      lower[i] === "t" &&
      lower[i + 1] === "s" &&
      (lower.startsWith("tsiya", i) || !isLetter(prev))
    ) {
      result +=
        isUpper(text[i]) && isUpper(text[i + 1])
          ? "Ц"
          : withCase("ц", text[i]);
      i += 2;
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
