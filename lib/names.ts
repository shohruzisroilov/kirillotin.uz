import { convertText, isCyrillic } from "./converter.ts";
import { APOSTROPHES } from "./letters.ts";

function titleCase(word: string): string {
  return word
    .split(/(-)/)
    .map((part) => (part === "-" ? part : part.charAt(0).toLocaleUpperCase("uz") + part.slice(1).toLocaleLowerCase("uz")))
    .join("");
}

/** Latin text with the official marks: oʻ, gʻ with ʻ and ʼ elsewhere between letters. */
export function latinForNames(text: string): string {
  return text
    .replace(new RegExp(`([OoGg])[${APOSTROPHES}]`, "g"), "$1ʻ")
    .replace(new RegExp(`([A-FH-NP-Za-fh-np-z])[${APOSTROPHES}](?=[A-Za-z])`, "g"), "$1ʼ");
}

export interface NameForms {
  cyrillic: string;
  latin: string;
  /** All capitals, as on ID cards and in some forms. */
  upper: string;
  /** Without ʻ and ʼ, for e-mail addresses, logins and forms that reject them. */
  plain: string;
}

/** Every common way to write one name, from Cyrillic or Latin input. */
export function nameForms(input: string): NameForms {
  const words = input.trim().split(/\s+/).filter(Boolean);
  const cased = words.map(titleCase).join(" ");

  let cyrillic: string;
  let latin: string;
  if (isCyrillic(cased)) {
    cyrillic = cased;
    latin = convertText(cased, "cyrillic", "latin-old");
  } else {
    // Ö, Ğ, Ş, Ç of the new alphabet are read too.
    latin = latinForNames(convertText(cased, "latin-new", "latin-old"));
    cyrillic = convertText(latin, "latin-old", "cyrillic");
  }

  const upper = latin.toLocaleUpperCase("uz");
  const plain = latin.replace(/[ʻʼ]/g, "");
  return { cyrillic, latin, upper, plain };
}
