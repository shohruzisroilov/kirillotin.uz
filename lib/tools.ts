/**
 * Every standalone tool page. Each one answers a search people already make
 * (see Search Console): a fixed conversion direction, Word and Excel files, the new
 * Latin alphabet, the alphabet table, names, a keyboard and a text check.
 * Titles are written in Uzbek Latin; Cyrillic is derived with the converter.
 */
export type ToolSlug =
  | "kirildan-lotinga"
  | "lotindan-kirilga"
  | "word-kiril-lotin"
  | "excel-kiril-lotin"
  | "yangi-lotin-alifbosi"
  | "lotin-alifbosi"
  | "ism-familiya-lotincha"
  | "ozbek-klaviaturasi"
  | "matn-tekshirish"
  | "soz-sanash";

export interface ToolInfo {
  slug: ToolSlug;
  /** What the card shows instead of an icon. */
  sign: string;
  /** Short name for links and cards. */
  name: { uz: string; ru: string; en: string };
  /** One line under the name in tool lists. */
  blurb: { uz: string; ru: string; en: string };
}

export const TOOLS: ToolInfo[] = [
  {
    slug: "kirildan-lotinga",
    sign: "Qq",
    name: { uz: "Kirildan lotinga", ru: "Кириллица в латиницу", en: "Cyrillic to Latin" },
    blurb: {
      uz: "Kirill harfli matnni lotinga oʻgiradi",
      ru: "Меняет кириллицу на латиницу",
      en: "Changes Cyrillic text to Latin",
    },
  },
  {
    slug: "lotindan-kirilga",
    sign: "Ққ",
    name: { uz: "Lotindan kirilga", ru: "Латиница в кириллицу", en: "Latin to Cyrillic" },
    blurb: {
      uz: "Lotin harfli matnni kirillga oʻgiradi",
      ru: "Меняет латиницу на кириллицу",
      en: "Changes Latin text to Cyrillic",
    },
  },
  {
    slug: "word-kiril-lotin",
    sign: "W",
    name: { uz: "Word faylni oʻgirish", ru: "Перевод файла Word", en: "Convert a Word file" },
    blurb: {
      uz: "Word faylni jadval va rasmlari bilan oʻgiradi",
      ru: "Переводит файл вместе с таблицами и картинками",
      en: "Converts the file with its tables and pictures",
    },
  },
  {
    slug: "excel-kiril-lotin",
    sign: "X",
    name: { uz: "Excel faylni oʻgirish", ru: "Перевод файла Excel", en: "Convert an Excel file" },
    blurb: {
      uz: "Jadvalni formula va raqamlari bilan oʻgiradi",
      ru: "Переводит таблицу, формулы и числа остаются",
      en: "Converts the table and keeps formulas and numbers",
    },
  },
  {
    slug: "yangi-lotin-alifbosi",
    sign: "Öö",
    name: { uz: "Yangi lotin alifbosi", ru: "Новая латиница", en: "New Latin alphabet" },
    blurb: {
      uz: "Matnni yangi Ö, Ğ, Ş, Ç harflariga oʻgiradi",
      ru: "Меняет текст на новые буквы Ö, Ğ, Ş, Ç",
      en: "Changes text to the new letters Ö, Ğ, Ş, Ç",
    },
  },
  {
    slug: "lotin-alifbosi",
    sign: "Aa",
    name: { uz: "Lotin alifbosi jadvali", ru: "Таблица букв", en: "Letter table" },
    blurb: {
      uz: "Hamma harflar bitta jadvalda, misollari bilan",
      ru: "Все буквы в одной таблице, с примерами",
      en: "All letters in one table, with examples",
    },
  },
  {
    slug: "ism-familiya-lotincha",
    sign: "Ism",
    name: { uz: "Ism-familiya lotincha", ru: "Имя и фамилия латиницей", en: "Names in Latin" },
    blurb: {
      uz: "Ism va familiyangiz lotinda qanday yozilishini koʻrsatadi",
      ru: "Показывает, как писать имя и фамилию латиницей",
      en: "Shows how to write your name in Latin",
    },
  },
  {
    slug: "ozbek-klaviaturasi",
    sign: "Oʻ",
    name: { uz: "Oʻzbek klaviaturasi", ru: "Узбекская клавиатура", en: "Uzbek keyboard" },
    blurb: {
      uz: "Klaviaturangizda yoʻq harflarni bosib yozasiz",
      ru: "Нажимайте буквы, которых нет на клавиатуре",
      en: "Click the letters your keyboard does not have",
    },
  },
  {
    slug: "matn-tekshirish",
    sign: "✓",
    name: { uz: "Matnni tekshirish", ru: "Проверка текста", en: "Text check" },
    blurb: {
      uz: "Matndagi adashib yozilgan harflarni topib tuzatadi",
      ru: "Находит и исправляет перепутанные буквы",
      en: "Finds and fixes mixed-up letters",
    },
  },
  {
    slug: "soz-sanash",
    sign: "123",
    name: { uz: "Soʻz va belgi sanash", ru: "Подсчёт слов", en: "Word counter" },
    blurb: {
      uz: "Matnda nechta soʻz va harf borligini sanaydi",
      ru: "Считает, сколько в тексте слов и букв",
      en: "Counts the words and letters in your text",
    },
  },
];
