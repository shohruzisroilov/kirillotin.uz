"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import type { Locale } from "@/lib/translations";

const MORE: Record<Locale, string> = {
  "uz-lat": "Toʻliq jadval va qoidalar",
  "uz-cyr": "Тўлиқ жадвал ва қоидалар",
  ru: "Полная таблица и правила",
  en: "Full table and rules",
};

/** The letter table on the home page. Rules and history live on /lotin-alifbosi and in the blog. */
export function SeoContent() {
  const { locale, t } = useLanguage();

  return (
    <section id="harflar" aria-labelledby="harflar-heading" className="scroll-mt-20">
      <h2 id="harflar-heading" className="h-section">
        {t("seoAlphabetTitle")}
      </h2>
      <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-prose leading-relaxed">
        {t("seoAlphabetDesc")}
      </p>

      <dl className="mt-8 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-px rounded-[20px] overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-800">
        {LETTER_TABLE.map((row) => {
          const special = SPECIAL_LETTERS.has(row.cyr);
          return (
            <div
              key={row.cyr}
              className={`flex flex-col justify-between gap-3 p-3 sm:p-4 min-h-[118px] ${
                special ? "bg-primary-50 dark:bg-primary-950/50" : "bg-white dark:bg-slate-900"
              }`}
            >
              <dt className="font-display text-[1.65rem] sm:text-3xl leading-none text-slate-900 dark:text-slate-50">
                {row.cyr}
              </dt>
              <dd>
                <span className="block font-display text-xl leading-none text-primary-700 dark:text-primary-300">
                  {row.lat}
                </span>
                <span className="block mt-1.5 text-sm leading-snug text-slate-600 dark:text-slate-400 break-words">
                  {row.exCyr} → {row.exLat}
                </span>
              </dd>
            </div>
          );
        })}
      </dl>

      <Link href="/lotin-alifbosi" className="btn-secondary h-12 px-5 text-base mt-6">
        {MORE[locale]} <ArrowRight size={16} />
      </Link>
    </section>
  );
}

const SPECIAL_LETTERS = new Set(["Ў ў", "Қ қ", "Ғ ғ", "Ҳ ҳ"]);

const LETTER_TABLE = [
  { cyr: "А а", lat: "A a", exCyr: "Ака", exLat: "Aka" },
  { cyr: "Б б", lat: "B b", exCyr: "Бола", exLat: "Bola" },
  { cyr: "В в", lat: "V v", exCyr: "Вақт", exLat: "Vaqt" },
  { cyr: "Г г", lat: "G g", exCyr: "Гул", exLat: "Gul" },
  { cyr: "Д д", lat: "D d", exCyr: "Дўст", exLat: "Doʻst" },
  { cyr: "Е е", lat: "E / Ye", exCyr: "Ер, Сел", exLat: "Yer, Sel" },
  { cyr: "Ё ё", lat: "Yo", exCyr: "Ёш", exLat: "Yosh" },
  { cyr: "Ж ж", lat: "J j", exCyr: "Жон", exLat: "Jon" },
  { cyr: "З з", lat: "Z z", exCyr: "Заҳмат", exLat: "Zahmat" },
  { cyr: "И и", lat: "I i", exCyr: "Иш", exLat: "Ish" },
  { cyr: "Й й", lat: "Y y", exCyr: "Йўл", exLat: "Yoʻl" },
  { cyr: "К к", lat: "K k", exCyr: "Китоб", exLat: "Kitob" },
  { cyr: "Л л", lat: "L l", exCyr: "Лола", exLat: "Lola" },
  { cyr: "М м", lat: "M m", exCyr: "Меҳр", exLat: "Mehr" },
  { cyr: "Н н", lat: "N n", exCyr: "Нон", exLat: "Non" },
  { cyr: "О о", lat: "O o", exCyr: "Ота", exLat: "Ota" },
  { cyr: "П п", lat: "P p", exCyr: "Пахта", exLat: "Paxta" },
  { cyr: "Р р", lat: "R r", exCyr: "Раҳмат", exLat: "Rahmat" },
  { cyr: "С с", lat: "S s", exCyr: "Севги", exLat: "Sevgi" },
  { cyr: "Т т", lat: "T t", exCyr: "Тошкент", exLat: "Toshkent" },
  { cyr: "У у", lat: "U u", exCyr: "Уй", exLat: "Uy" },
  { cyr: "Ф ф", lat: "F f", exCyr: "Фарзанд", exLat: "Farzand" },
  { cyr: "Х х", lat: "X x", exCyr: "Хайр", exLat: "Xayr" },
  { cyr: "Ц ц", lat: "S / Ts", exCyr: "Цирк", exLat: "Sirk" },
  { cyr: "Ч ч", lat: "Ch", exCyr: "Чой", exLat: "Choy" },
  { cyr: "Ш ш", lat: "Sh", exCyr: "Шаҳар", exLat: "Shahar" },
  { cyr: "Ъ ъ", lat: "ʼ", exCyr: "Маъно", exLat: "Maʼno" },
  { cyr: "Ь ь", lat: "—", exCyr: "Конький", exLat: "Konkiy" },
  { cyr: "Э э", lat: "E e", exCyr: "Эшик", exLat: "Eshik" },
  { cyr: "Ю ю", lat: "Yu", exCyr: "Юлдуз", exLat: "Yulduz" },
  { cyr: "Я я", lat: "Ya", exCyr: "Ярим", exLat: "Yarim" },
  { cyr: "Ў ў", lat: "Oʻ", exCyr: "Ўзбек", exLat: "Oʻzbek" },
  { cyr: "Қ қ", lat: "Q", exCyr: "Қалам", exLat: "Qalam" },
  { cyr: "Ғ ғ", lat: "Gʻ", exCyr: "Ғоя", exLat: "Gʻoya" },
  { cyr: "Ҳ ҳ", lat: "H", exCyr: "Ҳаво", exLat: "Havo" },
];
