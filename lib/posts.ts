import type { ReactNode } from "react";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingMinutes: number;
  keywords: string[];
  content: () => ReactNode;
};

import { KirilLotinTarix } from "@/components/posts/KirilLotinTarix";
import { WordKirilLotin } from "@/components/posts/WordKirilLotin";
import { ApostrofQoidasi } from "@/components/posts/ApostrofQoidasi";
import { XvaHFarqi } from "@/components/posts/XvaHFarqi";
import { DocxKonvertatsiya } from "@/components/posts/DocxKonvertatsiya";
import { OnlaynKonvertor } from "@/components/posts/OnlaynKonvertor";
import { UzbekAlifbosiQoidalari } from "@/components/posts/UzbekAlifbosiQoidalari";
import { TxtFaylKonvertatsiya } from "@/components/posts/TxtFaylKonvertatsiya";
import { KirilLotinFarqi } from "@/components/posts/KirilLotinFarqi";
import { TransliteratsiyaNima } from "@/components/posts/TransliteratsiyaNima";
import { LotinAlifbosiIslohoti } from "@/components/posts/LotinAlifbosiIslohoti";
import { SuniyIntellektOzbekTili } from "@/components/posts/SuniyIntellektOzbekTili";
import { DavlatIshYuritishLotin } from "@/components/posts/DavlatIshYuritishLotin";
import { SeoGoogleKirilLotin } from "@/components/posts/SeoGoogleKirilLotin";
import { KirildanLotingaQollanma } from "@/components/posts/KirildanLotingaQollanma";
import { OzbekKlaviaturasi } from "@/components/posts/OzbekKlaviaturasi";
import { ImloXatolariRoyxati } from "@/components/posts/ImloXatolariRoyxati";
import { PdfExcelKirilLotin } from "@/components/posts/PdfExcelKirilLotin";

export const posts: Post[] = [
  {
    slug: "kiril-lotin-tarix-farqi",
    title: "Кирил ва Лотин ёзуви тарихи ва фарқи",
    description:
      "Ўзбек тилидаги кирил ва лотин ёзуви тарихи, асосий фарқлари ҳамда бугунги кунда қандай қўлланилиши.",
    date: "2026-05-15",
    readingMinutes: 8,
    keywords: [
      "кирил лотин тарих",
      "ўзбек алифбоси",
      "лотин ёзуви",
      "kiril lotin tarix",
      "uzbek alphabet history",
    ],
    content: KirilLotinTarix,
  },
  {
    slug: "word-kiril-lotin-otkazish",
    title: "Word'да кирил матнни лотинга ўтказиш",
    description:
      "Microsoft Word (.docx) ҳужжатини кирилдан лотинга форматлаш ва жадвалларни бузмай ўтказиш қўлланмаси.",
    date: "2026-05-18",
    readingMinutes: 6,
    keywords: [
      "word kiril lotin",
      "docx kiril lotin",
      "microsoft word ўгириш",
      "word kirill latin convert",
    ],
    content: WordKirilLotin,
  },
  {
    slug: "apostrof-qachon-ishlatiladi",
    title: "Ўзбек лотин ёзувида апостроф қоидаси",
    description:
      "Ўзбек лотин алифбосида апостроф (') қачон ишлатилиши, Oʻ ва Gʻ ёзилиши ҳамда кенг тарқалган хатолар.",
    date: "2026-05-20",
    readingMinutes: 5,
    keywords: [
      "апостроф қачон ишлатилади",
      "o'zbek apostrof",
      "ўзбек тилида апостроф",
      "o' va g' qoidasi",
    ],
    content: ApostrofQoidasi,
  },
  {
    slug: "x-va-h-farqi",
    title: "Х ва Ҳ ҳарфларининг фарқи ва мисоллар",
    description:
      "Кирил Х ва Ҳ ҳарфлари лотинда X ва H шаклида ёзилади. Талаффуз, имло фарқлари ва осон эслаб қолиш.",
    date: "2026-05-21",
    readingMinutes: 4,
    keywords: ["x va h farqi", "х ва ҳ фарқи", "uzbek x h", "lotin x h"],
    content: XvaHFarqi,
  },
  {
    slug: "docx-faylni-konvertatsiya-qilish",
    title: "Docx файлни кирилдан лотинга ўгириш",
    description:
      "Word (.docx) ҳужжатларини шрифт, ранг ва жадвалларни тўлиқ сақлаб қолган ҳолда кирилдан лотинга ўгириш.",
    date: "2026-05-22",
    readingMinutes: 5,
    keywords: [
      "docx konvertatsiya",
      ".docx файл ўгириш",
      "word fayl o'girish",
      "docx kiril lotin",
    ],
    content: DocxKonvertatsiya,
  },
  {
    slug: "onlayn-kiril-lotin-konvertor",
    title: "Онлайн кирил лотин конвертор танлаш",
    description:
      "Кирил лотин конверторини танлашда имло аниқлиги, форматлашни сақлаш ва махфийлик бўйича муҳим мезонлар.",
    date: "2026-06-01",
    readingMinutes: 5,
    keywords: [
      "onlayn kiril lotin konvertor",
      "онлайн конвертор",
      "kiril lotin online",
      "uzbek transliterator online",
      "bepul konvertor",
    ],
    content: OnlaynKonvertor,
  },
  {
    slug: "uzbek-alifbosi-qoidalari",
    title: "Ўзбек лотин алифбоси жадвали ва ёзилиш қоидалари",
    description:
      "Ўзбек лотин алифбоси жадвали: кирил ва лотин ҳарфлари мослиги, X/H, апостроф, Ye/E, Sh, Ch, Oʻ, Gʻ ҳарфларини тўғри ёзиш қоидалари мисоллар билан.",
    date: "2026-06-03",
    readingMinutes: 7,
    keywords: [
      "лотин алифбоси жадвали",
      "lotin alifbosi jadvali",
      "ўзбек лотин алифбоси",
      "лотинча алфавит ёзилиши",
      "uzbek lotin alifbosi qoidalari",
      "o'zbek lotin yozuvi",
      "lotin alifbosi",
      "uzbek latin alphabet rules",
      "ўзбек алифбоси қоидалари",
    ],
    content: UzbekAlifbosiQoidalari,
  },
  {
    slug: "txt-faylni-kiril-lotinga-otkazish",
    title: "Кирил лотин файл: TXT файлни кирилдан лотинга ўтказиш",
    description:
      "Кирил лотин файл конвертори: .txt файлни кирилдан лотинга ёки лотиндан кирилга бепул ўгириш ва UTF-8 кодировка муаммосини ҳал қилиш.",
    date: "2026-06-05",
    readingMinutes: 4,
    keywords: [
      "кирил лотин файл",
      "kiril lotin fayl",
      "кирил лотин конвертер файл",
      "txt fayl kiril lotin",
      "txt konvertatsiya",
      "matn fayl o'girish",
      "txt file converter uzbek",
      ".txt кирил лотин",
    ],
    content: TxtFaylKonvertatsiya,
  },
  {
    slug: "kiril-lotin-nima-farqi",
    title: "Кирил ва Лотин ёзувлари ўртасидаги фарқ",
    description:
      "Ўзбекистонда кирил ва лотин ёзувларининг қўлланилиши, фарқлари, ҳарфлар жадвали ва тезкор ўгириш.",
    date: "2026-06-07",
    readingMinutes: 5,
    keywords: [
      "kiril lotin farqi",
      "кирил лотин фарқи",
      "o'zbek yozuvi",
      "uzbek script comparison",
      "кирил ёки лотин",
    ],
    content: KirilLotinFarqi,
  },
  {
    slug: "transliteratsiya-nima",
    title: "Транслитерация нима ва қандай ишлайди?",
    description:
      "Транслитерация ва таржима фарқи, ўзбек тилидаги автоматик кирил-лотин транслитерацияси қоидалари.",
    date: "2026-06-10",
    readingMinutes: 5,
    keywords: [
      "transliteratsiya nima",
      "транслитерация",
      "uzbek transliteration",
      "kiril lotin transliteratsiya",
      "ўзбек транслитерация",
    ],
    content: TransliteratsiyaNima,
  },
  {
    slug: "yangi-lotin-alifbosi-islohoti",
    title: "Лотин алифбосидаги ўзгаришлар: янги Ö, Ğ, Ş, Ç ҳарфлари",
    description:
      "Янги ўзбек лотин алифбосидаги ўзгаришлар: Oʻ → Ö, Gʻ → Ğ, Sh → Ş, Ch → Ç, апостроф тақдири ва матнни янги лотинга бепул ўгириш.",
    date: "2026-11-10",
    readingMinutes: 7,
    keywords: [
      "лотин алифбосидаги ўзгаришлар",
      "lotin alifbosidagi o'zgarishlar",
      "янги лотин алифбосига ўгириш",
      "янги ўзбек алифбоси",
      "ўзбек лотин ислоҳоти",
      "yangi uzbek alifbosi",
      "o'zbek lotin islohoti",
      "lotin harflari ozgarishi",
      "yangi harflar uzbek",
    ],
    content: LotinAlifbosiIslohoti,
  },
  {
    slug: "suniy-intellekt-va-ozbek-tili",
    title: "Сунъий интеллект ва ўзбек тили ёзуви",
    description:
      "ChatGPT, Gemini ва Claude каби LLM моделларда ўзбек тили токенизацияси: кирил ва лотин ёзуви фарқлари.",
    date: "2026-11-12",
    readingMinutes: 6,
    keywords: [
      "сунъий интеллект ўзбек тили",
      "chatgpt ozbekcha",
      "ai kiril lotin",
      "uzbek language llm",
      "o'zbekcha ai modellar",
    ],
    content: SuniyIntellektOzbekTili,
  },
  {
    slug: "davlat-tilida-ish-yuritish-lotin-yozuvi",
    title: "Давлат тилида иш юритиш: лотин ёзуви",
    description:
      "Ijro.gov.uz ва E-qaror тизимларида лотин ёзувида иш юритиш, кўп учрайдиган хатолар ва .docx ўгириш.",
    date: "2026-11-15",
    readingMinutes: 6,
    keywords: [
      "давлат тилида иш юритиш",
      "ijro gov uz lotin",
      "e qaror lotin yozuvi",
      "rasmiy hujjatlar lotin",
      "ish yuritish lotin",
    ],
    content: DavlatIshYuritishLotin,
  },
  {
    slug: "seo-google-kiril-yoki-lotin",
    title: "Google ва SEO: кирил ёки лотин афзалми?",
    description:
      "Ўзбекистон бозорида Google ва Yandex қидирувлари, икки ёзувли сайтлар учун техник SEO стратегияси.",
    date: "2026-11-18",
    readingMinutes: 6,
    keywords: [
      "seo ozbekiston",
      "google kiril yoki lotin",
      "saytni lotinda yoki kirilda yuritish",
      "uzbekistan seo strategiya",
      "sayt qidiruv tizimlari",
    ],
    content: SeoGoogleKirilLotin,
  },
  {
    slug: "kirildan-lotinga-va-lotindan-kirilga-togri-ogirish",
    title: "Кирилдан лотинга тўғри ўгириш қоидалари",
    description:
      "Кирилдан лотинга ва лотиндан кириллга ўгиришда Е, Ц, Ў, Ғ, Х, Ҳ, Ъ ва Ь ҳарфларининг аниқ қоидалари.",
    date: "2026-11-25",
    readingMinutes: 6,
    keywords: [
      "kirildan lotinga",
      "lotindan kirilga",
      "kiril lotin qoidalari",
      "lotin kiril transliteratsiya",
      "кирилдан лотинга ўгириш",
    ],
    content: KirildanLotingaQollanma,
  },
  {
    slug: "ozbek-klaviaturasi-o-va-g-yozish",
    title: "Ўзбек клавиатурасида Oʻ ва Gʻ ёзиш усули",
    description:
      "Windows, macOS, Android ва iPhone қурилмаларида ўзбек лотинча Oʻ, Gʻ ва тутуқ белгисини тўғри ёзиш.",
    date: "2026-11-27",
    readingMinutes: 5,
    keywords: [
      "o'zbekcha klaviatura",
      "o' va g' yozish",
      "apostrof yozish",
      "uzbek latin keyboard",
      "ўзбек клавиатураси",
    ],
    content: OzbekKlaviaturasi,
  },
  {
    slug: "lotin-kiril-imlo-xatolari-royxati",
    title: "Кирил лотин: энг кўп 14 та имло хатоси",
    description:
      "Матнни кирилдан лотинга ўгиришда Х/Ҳ, апостроф, Е/Ye ва Ц бўйича энг кўп учрайдиган хатолар жадвали.",
    date: "2026-11-29",
    readingMinutes: 5,
    keywords: [
      "lotin kiril xatolar",
      "o'zbekcha imlo xatolari",
      "x va h so'zlar",
      "tutuq belgisi misollar",
      "имло хатолари рўйхати",
    ],
    content: ImloXatolariRoyxati,
  },
  {
    slug: "pdf-va-excel-kiril-lotin-ogirish",
    title: "PDF ва Excel файлларни кирил лотин ўгириш",
    description:
      "Word (.docx), PDF ва Excel жадвалларини форматлашни бузмай кирилдан лотинга бепул ўтказиш йўллари.",
    date: "2026-12-01",
    readingMinutes: 5,
    keywords: [
      "pdf kiril lotin",
      "excel kiril lotin",
      "docx kiril lotin",
      "hujjat o'girish onlayn",
      "файлларни кирил лотин ўгириш",
    ],
    content: PdfExcelKirilLotin,
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
