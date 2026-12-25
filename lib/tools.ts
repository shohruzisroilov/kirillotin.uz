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

export type ToolGroup = "text" | "file" | "write";

export interface ToolInfo {
  slug: ToolSlug;
  /** The job it is for, on the /vositalar page. */
  group: ToolGroup;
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
    group: "text",
    sign: "Qq",
    name: { uz: "Kirilldan lotinga", ru: "С кириллицы на латиницу", en: "Cyrillic to Latin" },
    blurb: {
      uz: "Kirill harfli matnni lotinga oʻgiradi",
      ru: "Переводит текст с кириллицы на латиницу",
      en: "Converts Cyrillic text to Latin",
    },
  },
  {
    slug: "lotindan-kirilga",
    group: "text",
    sign: "Ққ",
    name: { uz: "Lotindan kirillga", ru: "С латиницы на кириллицу", en: "Latin to Cyrillic" },
    blurb: {
      uz: "Lotin harfli matnni kirillga oʻgiradi",
      ru: "Переводит текст с латиницы на кириллицу",
      en: "Converts Latin text to Cyrillic",
    },
  },
  {
    slug: "word-kiril-lotin",
    group: "file",
    sign: "W",
    name: { uz: "Word faylni oʻgirish", ru: "Перевод файла Word", en: "Convert a Word file" },
    blurb: {
      uz: "Word faylni jadval va rasmlari bilan oʻgiradi",
      ru: "Переводит файл вместе с таблицами и изображениями",
      en: "Converts the file with its tables and pictures",
    },
  },
  {
    slug: "excel-kiril-lotin",
    group: "file",
    sign: "X",
    name: { uz: "Excel faylni oʻgirish", ru: "Перевод файла Excel", en: "Convert an Excel file" },
    blurb: {
      uz: "Jadvalni formula va raqamlari bilan oʻgiradi",
      ru: "Переводит таблицу, сохраняя формулы и числа",
      en: "Converts the table and keeps formulas and numbers",
    },
  },
  {
    slug: "yangi-lotin-alifbosi",
    group: "text",
    sign: "Öö",
    name: { uz: "Yangi lotin alifbosi", ru: "Новая латиница", en: "New Latin alphabet" },
    blurb: {
      uz: "Matnni yangi Ö, Ğ, Ş, Ç harflariga oʻgiradi",
      ru: "Переводит текст на новый алфавит с буквами Ö, Ğ, Ş, Ç",
      en: "Converts text to the new letters Ö, Ğ, Ş, Ç",
    },
  },
  {
    slug: "lotin-alifbosi",
    group: "write",
    sign: "Aa",
    name: { uz: "Lotin alifbosi jadvali", ru: "Таблица латинского алфавита", en: "Latin alphabet table" },
    blurb: {
      uz: "Hamma harflar bitta jadvalda, misollari bilan",
      ru: "Все буквы в одной таблице, с примерами",
      en: "All letters in one table, with examples",
    },
  },
  {
    slug: "ism-familiya-lotincha",
    group: "write",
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
    group: "write",
    sign: "Oʻ",
    name: { uz: "Oʻzbek klaviaturasi", ru: "Узбекская клавиатура", en: "Uzbek keyboard" },
    blurb: {
      uz: "Klaviaturangizda yoʻq harflarni bosib yozasiz",
      ru: "Для букв, которых нет на вашей клавиатуре",
      en: "For letters your keyboard does not have",
    },
  },
  {
    slug: "matn-tekshirish",
    group: "write",
    sign: "✓",
    name: { uz: "Matnni tekshirish", ru: "Проверка текста", en: "Text check" },
    blurb: {
      uz: "Matndagi aralash harf va notoʻgʻri belgilarni tuzatadi",
      ru: "Исправляет буквы из другого алфавита и неверные апострофы",
      en: "Fixes letters from the wrong alphabet and wrong apostrophes",
    },
  },
  {
    slug: "soz-sanash",
    group: "write",
    sign: "123",
    name: { uz: "Soʻz va belgi sanash", ru: "Подсчёт слов и символов", en: "Word and character counter" },
    blurb: {
      uz: "Matnda nechta soʻz va belgi borligini sanaydi",
      ru: "Считает, сколько в тексте слов и символов",
      en: "Counts the words and characters in your text",
    },
  },
];
