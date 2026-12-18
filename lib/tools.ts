/**
 * Every standalone tool page. Each one answers a search people already make
 * (see Search Console): a fixed conversion direction, Word files, the new
 * Latin alphabet, the alphabet table, names, a keyboard and a text check.
 * Titles are written in Uzbek Latin; Cyrillic is derived with the converter.
 */
export type ToolSlug =
  | "kirildan-lotinga"
  | "lotindan-kirilga"
  | "word-kiril-lotin"
  | "yangi-lotin-alifbosi"
  | "lotin-alifbosi"
  | "ism-familiya-lotincha"
  | "ozbek-klaviaturasi"
  | "matn-tekshirish";

export interface ToolInfo {
  slug: ToolSlug;
  /** Short name for links and cards. */
  name: { uz: string; ru: string; en: string };
  /** One line under the name in tool lists. */
  blurb: { uz: string; ru: string; en: string };
}

export const TOOLS: ToolInfo[] = [
  {
    slug: "kirildan-lotinga",
    name: { uz: "Kirildan lotinga", ru: "Кириллица → латиница", en: "Cyrillic to Latin" },
    blurb: {
      uz: "Kirill matnni lotin yozuviga oʻgirish",
      ru: "Узбекский текст с кириллицы на латиницу",
      en: "Uzbek Cyrillic text to Latin script",
    },
  },
  {
    slug: "lotindan-kirilga",
    name: { uz: "Lotindan kirilga", ru: "Латиница → кириллица", en: "Latin to Cyrillic" },
    blurb: {
      uz: "Lotin matnni kirill yozuviga oʻgirish",
      ru: "Узбекский текст с латиницы на кириллицу",
      en: "Uzbek Latin text to Cyrillic script",
    },
  },
  {
    slug: "word-kiril-lotin",
    name: { uz: "Word fayl (.docx)", ru: "Файл Word (.docx)", en: "Word file (.docx)" },
    blurb: {
      uz: "Hujjatni formatini buzmasdan oʻgirish",
      ru: "Документ без потери форматирования",
      en: "Convert a document, formatting kept",
    },
  },
  {
    slug: "yangi-lotin-alifbosi",
    name: { uz: "Yangi lotin alifbosi", ru: "Новая латиница", en: "New Latin alphabet" },
    blurb: {
      uz: "Oʻ, Gʻ, Sh, Ch → Ö, Ğ, Ş, Ç",
      ru: "Oʻ, Gʻ, Sh, Ch → Ö, Ğ, Ş, Ç",
      en: "Oʻ, Gʻ, Sh, Ch → Ö, Ğ, Ş, Ç",
    },
  },
  {
    slug: "lotin-alifbosi",
    name: { uz: "Lotin alifbosi jadvali", ru: "Таблица алфавита", en: "Alphabet table" },
    blurb: {
      uz: "Kirill, lotin va yangi lotin harflari yonma-yon",
      ru: "Кириллица, латиница и новая латиница рядом",
      en: "Cyrillic, Latin and new Latin side by side",
    },
  },
  {
    slug: "ism-familiya-lotincha",
    name: { uz: "Ism-familiya lotincha", ru: "Имя и фамилия латиницей", en: "Names in Latin" },
    blurb: {
      uz: "Ism, familiya va otasining ismini yozish",
      ru: "Как написать ФИО на узбекской латинице",
      en: "Write Uzbek names in Latin script",
    },
  },
  {
    slug: "ozbek-klaviaturasi",
    name: { uz: "Oʻzbek klaviaturasi", ru: "Узбекская клавиатура", en: "Uzbek keyboard" },
    blurb: {
      uz: "Oʻ, Gʻ, Ў, Қ, Ғ, Ҳ harflarini bosib yozing",
      ru: "Печатайте Oʻ, Gʻ, Ў, Қ, Ғ, Ҳ мышкой",
      en: "Type Oʻ, Gʻ, Ў, Қ, Ғ, Ҳ by clicking",
    },
  },
  {
    slug: "matn-tekshirish",
    name: { uz: "Matnni tekshirish", ru: "Проверка текста", en: "Text check" },
    blurb: {
      uz: "Aralash harf va notoʻgʻri apostrofni topish",
      ru: "Смешанные буквы и неверные апострофы",
      en: "Find mixed letters and wrong apostrophes",
    },
  },
];

export function getTool(slug: ToolSlug): ToolInfo {
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) throw new Error(`Unknown tool "${slug}"`);
  return tool;
}
