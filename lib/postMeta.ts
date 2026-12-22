/**
 * Blog post metadata without the post bodies. Client components import this
 * module, so it must stay free of the post components: importing lib/posts
 * from the converter page shipped every article (~200 kB) to the home page.
 */
export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Date of the last rewrite, when it is later than `date`. */
  updated?: string;
  readingMinutes: number;
  keywords: string[];
};

export const postMeta: PostMeta[] = [
  {
    slug: "kiril-lotin-tarix-farqi",
    title: "Кирил ва лотин ёзуви тарихи: 1929 йилдан янги алифбогача",
    description:
      "Ўзбек ёзуви қачон ва қандай ўзгарган: араб, лотин, кирил, 1993 ва 1995 йиллар, 2026 йилги янги алифбо қонуни.",
    date: "2026-05-15",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "кирил лотин тарих",
      "ўзбек алифбоси",
      "лотин ёзуви",
      "kiril lotin tarix",
      "uzbek alphabet history",
    ],
  },
  {
    slug: "word-kiril-lotin-otkazish",
    title: "Word'да кирил матнни лотинга ўтказиш",
    description:
      "Word (.docx) ҳужжатни жадвал ва шрифтини бузмай кирилдан лотинга ўтказиш: қадамлар ва юборишдан олдин текшириладиган жойлар.",
    date: "2026-05-18",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "word kiril lotin",
      "docx kiril lotin",
      "microsoft word ўгириш",
      "word kirill latin convert",
    ],
  },
  {
    slug: "apostrof-qachon-ishlatiladi",
    title: "Ўзбек лотин ёзувида апостроф қоидаси",
    description:
      "Oʻ ва Gʻ ичидаги белги билан тутуқ белгиси фарқи, қачон қайси бири қўйилади, истиснолар ва тўғри белгини танлаш.",
    date: "2026-05-20",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "апостроф қачон ишлатилади",
      "o'zbek apostrof",
      "ўзбек тилида апостроф",
      "o' va g' qoidasi",
    ],
  },
  {
    slug: "x-va-h-farqi",
    title: "Х ва Ҳ ҳарфларининг фарқи ва мисоллар",
    description:
      "Rahmat ёки raxmat? X ва H ҳарфи билан ёзиладиган сўзлар рўйхати, талаффуз фарқи ва маъноси ўзгарадиган жуфтликлар.",
    date: "2026-05-21",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "x va h farqi",
      "х ва ҳ фарқи",
      "uzbek x h",
      "lotin x h",
    ],
  },
  {
    slug: "docx-faylni-konvertatsiya-qilish",
    title: "Docx файлда нима ўгирилади, нима қолади",
    description:
      "Word (.docx) файлни кирилдан лотинга ўгирганда жадвал, расм, колонтитул ва шрифт билан нима бўлади. Кўп учрайдиган муаммолар ечими.",
    date: "2026-05-22",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "docx konvertatsiya",
      ".docx файл ўгириш",
      "word fayl o'girish",
      "docx kiril lotin",
    ],
  },
  {
    slug: "onlayn-kiril-lotin-konvertor",
    title: "Онлайн кирил лотин конвертор танлаш",
    description:
      "Кирил лотин конверторни бир дақиқада синаш: етти сўзлик текширув, файл махфийлиги ва Word форматини сақлаш.",
    date: "2026-06-01",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "onlayn kiril lotin konvertor",
      "онлайн конвертор",
      "kiril lotin online",
      "uzbek transliterator online",
      "bepul konvertor",
    ],
  },
  {
    slug: "uzbek-alifbosi-qoidalari",
    title: "Ўзбек лотин алифбоси жадвали ва ёзилиш қоидалари",
    description:
      "Ўзбек лотин алифбоси жадвали: 35 та кирил ҳарфининг лотинчаси, Ye ва E, Ts ва S, X ва H, Oʻ, Gʻ ҳарфларини ёзиш қоидалари.",
    date: "2026-06-03",
    updated: "2026-12-21",
    readingMinutes: 2,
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
  },
  {
    slug: "txt-faylni-kiril-lotinga-otkazish",
    title: "TXT файлни кирилдан лотинга ўтказиш",
    description:
      "TXT файлни кирилдан лотинга ўгириш, бузуқ чиққан ҳарфлар ва сўроқ белгиларини UTF-8 кодировка орқали тузатиш.",
    date: "2026-06-05",
    updated: "2026-12-21",
    readingMinutes: 2,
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
  },
  {
    slug: "kiril-lotin-nima-farqi",
    title: "Кирил ёки лотин: қачон қайси бирида ёзиш керак",
    description:
      "Ариза, эълон, сайт ва шахсий хабарда кирил ёки лотинни танлаш. Икки ёзув ҳарфларидаги асосий фарқлар мисоллар билан.",
    date: "2026-06-07",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "kiril lotin farqi",
      "кирил лотин фарқи",
      "o'zbek yozuvi",
      "uzbek script comparison",
      "кирил ёки лотин",
    ],
  },
  {
    slug: "transliteratsiya-nima",
    title: "Транслитерация нима ва таржимадан фарқи",
    description:
      "Транслитерация таржимадан нимаси билан фарқ қилади, кирилдан лотинга ўгиришда қандай ишлайди ва қаерда адашиши мумкин.",
    date: "2026-06-10",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "transliteratsiya nima",
      "транслитерация",
      "uzbek transliteration",
      "kiril lotin transliteratsiya",
      "ўзбек транслитерация",
    ],
  },
  {
    slug: "yangi-lotin-alifbosi-islohoti",
    title: "Янги ўзбек алифбоси: Ö, Ğ, Ş, Ç ҳарфлари ва муддати",
    description:
      "Янги ўзбек алифбоси 2027 йил 22 апрелдан кучга киради. Қайси ҳарфлар ўзгарди, нима қолди, паспорт ва дарсликлар нима бўлади.",
    date: "2026-11-10",
    updated: "2026-12-21",
    readingMinutes: 2,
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
      "янги алифбо",
      "yangi alifbo 2027",
      "yangi alifbo qachon kuchga kiradi",
    ],
  },
  {
    slug: "suniy-intellekt-va-ozbek-tili",
    title: "Сунъий интеллект ва ўзбекча матн: кирил ёки лотин?",
    description:
      "ChatGPT, Gemini ва Claude билан ўзбекча ишлаш: кирил ёки лотинни танлаш, кўп учрайдиган камчиликлар ва уларни тузатиш.",
    date: "2026-11-12",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "сунъий интеллект ўзбек тили",
      "chatgpt ozbekcha",
      "ai kiril lotin",
      "uzbek language llm",
      "o'zbekcha ai modellar",
    ],
  },
  {
    slug: "davlat-tilida-ish-yuritish-lotin-yozuvi",
    title: "Расмий хатни лотинда ёзиш: беш хато ва текширув",
    description:
      "Расмий ҳужжатни кирилдан лотинга ўтказишда кўп учрайдиган хатолар, атамалар жадвали ва юборишдан олдинги беш қадам.",
    date: "2026-11-15",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "давлат тилида иш юритиш",
      "ijro gov uz lotin",
      "e qaror lotin yozuvi",
      "rasmiy hujjatlar lotin",
      "ish yuritish lotin",
    ],
  },
  {
    slug: "seo-google-kiril-yoki-lotin",
    title: "Сайт учун кирил ёки лотин: Google'да қайси бири?",
    description:
      "Ўз мавзуингиз Google'да қайси ёзувда қидирилишини текшириш, икки ёзувли сайт ва hreflang созламаси.",
    date: "2026-11-18",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "seo ozbekiston",
      "google kiril yoki lotin",
      "saytni lotinda yoki kirilda yuritish",
      "uzbekistan seo strategiya",
      "sayt qidiruv tizimlari",
    ],
  },
  {
    slug: "kirildan-lotinga-va-lotindan-kirilga-togri-ogirish",
    title: "Кирилдан лотинга тўғри ўгириш қоидалари",
    description:
      "Кирилдан лотинга ўгиришда адаштирадиган ҳарфлар: Ye ва E, Ts ва S, X ва H. Истисно сўзлар ва лотиндан кирилга ўгиришнинг қийин жойлари.",
    date: "2026-11-25",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "kirildan lotinga",
      "lotindan kirilga",
      "kiril lotin qoidalari",
      "lotin kiril transliteratsiya",
      "кирилдан лотинга ўгириш",
    ],
  },
  {
    slug: "ozbek-klaviaturasi-o-va-g-yozish",
    title: "Клавиатурада Oʻ ва Gʻ ёзиш: телефон ва компьютер",
    description:
      "Android, iPhone, Windows, Word ва Mac'да Oʻ, Gʻ ва тутуқ белгисини тўғри ёзиш йўллари.",
    date: "2026-11-27",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "o'zbekcha klaviatura",
      "o' va g' yozish",
      "apostrof yozish",
      "uzbek latin keyboard",
      "ўзбек клавиатураси",
    ],
  },
  {
    slug: "lotin-kiril-imlo-xatolari-royxati",
    title: "Лотинда энг кўп учрайдиган 20 та имло хатоси",
    description:
      "Hujjat ёки xujjat, maʼno ёки mano? Лотин ёзувида энг кўп учрайдиган 20 та имло хатоси ва тўғри шакли жадвалда.",
    date: "2026-11-29",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "lotin kiril xatolar",
      "o'zbekcha imlo xatolari",
      "x va h so'zlar",
      "tutuq belgisi misollar",
      "имло хатолари рўйхати",
    ],
  },
  {
    slug: "pdf-va-excel-kiril-lotin-ogirish",
    title: "PDF файлни кирилдан лотинга ўтказиш йўллари",
    description:
      "Матнли ва сканерланган PDF, Excel ва PowerPoint матнини кирилдан лотинга ўтказиш тартиби, файл махфийлиги.",
    date: "2026-12-01",
    updated: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "pdf kiril lotin",
      "excel kiril lotin",
      "docx kiril lotin",
      "hujjat o'girish onlayn",
      "файлларни кирил лотин ўгириш",
    ],
  },
  {
    slug: "yangi-alifbo-hujjatlar-almashtiriladimi",
    title: "Янги алифбо: паспорт ва ID картани алмаштириш керакми?",
    description:
      "Янги алифбо кучга киргач паспорт, ID карта ва диплом алмаштириладими? Қонунда нима ёзилган, нима ҳали лойиҳа ва ҳозир нима қилиш керак.",
    date: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "янги алифбо паспорт",
      "yangi alifbo pasport",
      "id karta almashtirish yangi alifbo",
      "янги алифбо ҳужжатлар",
      "yangi alifbo qachon kuchga kiradi",
    ],
  },
  {
    slug: "yangi-alifbo-klaviatura-telefon-kompyuter",
    title: "Янги алифбо клавиатураси: Ö, Ğ, Ş, Ç ни қандай ёзиш",
    description:
      "Телефон ва компьютерда янги алифбо ҳарфларини ёзишнинг уч йўли, номаълум APK файл хавфи ва турк клавиатураси нега тўғри келмайди.",
    date: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "yangi alifbo klaviatura",
      "янги алифбо клавиатураси",
      "yangi alifbo klaviatura yuklab olish",
      "yangi alifbo klaviatura o'rnatish",
      "ş ç ö ğ harflarini yozish",
    ],
  },
  {
    slug: "ng-harfi-yangi-alifboda",
    title: "Ng ҳарфи янги алифбода қандай ёзилади?",
    description:
      "Ng янги алифбодан чиқди, лекин singil ва dengiz ёзилиши ўзгармади. Сатрга кўчириш қоидаси ва адаштирадиган сўзлар.",
    date: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "ng harfi yangi alifbo",
      "ng harfi imlosi",
      "ng harfi bor so'zlar",
      "нг ҳарфи янги алифбода",
    ],
  },
  {
    slug: "excel-kiril-lotin",
    title: "Excel жадвални кирилдан лотинга ўтказиш",
    description:
      "Excel устунини кирилдан лотинга ўгириш: формула, бошидаги ноллар ва узун рақамларни бузмаслик тартиби.",
    date: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "excel kiril lotin",
      "kiril lotin excel",
      "excel кирил лотин",
      "excel kirildan lotinga",
      "xlsx kiril lotin",
    ],
  },
  {
    slug: "tutuq-belgisi-bor-sozlar",
    title: "Тутуқ белгиси бор сўзлар ва исмлар рўйхати",
    description:
      "Тутуқ белгиси қўйиладиган сўзлар ва исмлар рўйхати, moʻjiza каби истиснолар ва белги қайси ҳарфдан кейин тушиши.",
    date: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "tutuq belgisi bor so'zlar",
      "tutuq belgisi bor ismlar",
      "tutuq belgisi misollar",
      "тутуқ белгиси бор сўзлар",
      "tutuq belgisi imlosi",
    ],
  },
  {
    slug: "kiril-lotin-dasturi-yuklab-olish",
    title: "Кирил лотин дастури: юклаб олиш керакми?",
    description:
      "Кирил лотин дастурини юклаб олмасдан Word ва матнни ўгириш, интернетсиз ишлатиш ва хавфли .exe, .apk файлдан сақланиш.",
    date: "2026-12-21",
    readingMinutes: 2,
    keywords: [
      "kiril lotin dasturi",
      "kiril lotin programma skachat",
      "кирил лотин дастури",
      "kiril lotin yuklab olish",
      "word kiril lotin dasturi",
    ],
  },
];
