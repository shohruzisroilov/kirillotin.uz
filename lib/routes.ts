import { SITE_URL } from "@/lib/site";

/**
 * The converter home page in each interface language. Uzbek has two
 * scripts, so it has two URLs: a large share of searches are typed in
 * Cyrillic ("кирилдан лотинга"), and they need a page written in Cyrillic.
 */
export const HOME_LANGUAGES: Record<string, string> = {
  uz: SITE_URL,
  "uz-Cyrl": `${SITE_URL}/uz-cyrl`,
  en: `${SITE_URL}/en`,
  ru: `${SITE_URL}/ru`,
  "x-default": SITE_URL,
};

/** Path of the converter home for a locale. */
export const HOME_PATH_BY_LOCALE = {
  "uz-lat": "/",
  "uz-cyr": "/uz-cyrl",
  en: "/en",
  ru: "/ru",
} as const;

/** Value of the `lang` attribute for each interface language. */
export const HTML_LANG = { "uz-lat": "uz", "uz-cyr": "uz-Cyrl", ru: "ru", en: "en" } as const;

export const HOME_PATHS = new Set<string>(Object.values(HOME_PATH_BY_LOCALE));
