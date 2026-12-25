import type { Script } from "./converter.ts";
import type { Locale } from "./translations.ts";

const UZ_LAT = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const UZ_CYR = ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];
const RU = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * Formats an ISO date (YYYY-MM-DD) by hand so server and client render the
 * same string regardless of the ICU data each one ships with.
 * Uzbek dates follow the reading script, not just the UI locale.
 */
export function formatPostDate(iso: string, locale: Locale, script?: Script): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const i = m - 1;
  if (locale === "en") return `${EN[i]} ${d}, ${y}`;
  if (locale === "ru") return `${d} ${RU[i]} ${y}`;
  const cyr = script ? script === "cyrillic" : locale === "uz-cyr";
  return cyr ? `${y} йил ${d} ${UZ_CYR[i]}` : `${y}-yil ${d}-${UZ_LAT[i]}`;
}

/** A year and month (YYYY-MM), without a day. */
export function formatMonth(ym: string, locale: Locale): string {
  const [y, m] = ym.split("-").map(Number);
  if (!y || !m) return ym;
  const i = m - 1;
  if (locale === "en") return `${EN[i]} ${y}`;
  // Russian month names on their own are the same as the Uzbek Cyrillic ones.
  if (locale === "ru") return `${UZ_CYR[i]} ${y}`;
  return locale === "uz-cyr" ? `${y} йил ${UZ_CYR[i]}` : `${y}-yil ${UZ_LAT[i]}`;
}
