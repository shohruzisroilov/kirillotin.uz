import type { ToolSlug } from "@/lib/tools";

/**
 * Blog post metadata without the post bodies. Client components import this
 * module, so it must stay free of the post components: importing lib/posts
 * from the converter page shipped every article (~200 kB) to the home page.
 */
export type PostGroup = "spelling" | "new" | "files";

export type PostMeta = {
  slug: string;
  group: PostGroup;
  /** The tool that does what the article is about. */
  tool: ToolSlug;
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
    slug: "onlayn-kiril-lotin-konvertor",
    group: "files",
    tool: "kirildan-lotinga",
    title: "Онлайн кирил лотин конвертор танлаш",
    description:
      "Кирил лотин конвертор кўп, қайси бири яхши? Етти сўз билан бир дақиқада синаб кўринг. Файлингиз қаерга кетишига ҳам қаранг.",
    date: "2026-06-01",
    updated: "2026-12-25",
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
    group: "spelling",
    tool: "lotin-alifbosi",
    title: "Ўзбек лотин алифбоси жадвали ва ёзилиш қоидалари",
    description:
      "Ўзбек лотин алифбоси жадвали: 35 та кирил ҳарфи лотинда қандай ёзилади. Ye ва E, Ts ва S, X ва H қаерда адаштиришини ҳам ёзганман.",
    date: "2026-06-03",
    updated: "2026-12-25",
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
    slug: "txt-kirildan-lotinga",
    group: "files",
    tool: "kirildan-lotinga",
    title: "TXT файлни кирилдан лотинга ўтказиш",
    description:
      "TXT файлни кирилдан лотинга қандай ўгирасиз. Ҳарфлар ўрнига тушунарсиз белги ёки сўроқ чиқса, нима қилишни ҳам ёзганман.",
    date: "2026-06-05",
    updated: "2026-12-25",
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
    group: "spelling",
    tool: "kirildan-lotinga",
    title: "Кирил ёки лотин: қачон қайси бирида ёзиш керак",
    description:
      "Ариза, эълон ёки хабарни кирилда ёзган яхшими, лотинда? Қачон қайси бири қулай ва ҳарфлари нимаси билан фарқ қилади.",
    date: "2026-06-07",
    updated: "2026-12-25",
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
    slug: "yangi-lotin-alifbosi-islohoti",
    group: "new",
    tool: "yangi-lotin-alifbosi",
    title: "Янги ўзбек алифбоси: Ö, Ğ, Ş, Ç ҳарфлари ва муддати",
    description:
      "Янги ўзбек алифбоси 2027 йил 22 апрелдан бошланади. Тўртта ҳарф ўзгаради: Ö, Ğ, Ş, Ç. Паспорт ва дарсликлар нима бўлишини ҳам ёзганман.",
    date: "2026-11-10",
    updated: "2026-12-25",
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
    slug: "rasmiy-xat-lotinda",
    group: "spelling",
    tool: "matn-tekshirish",
    title: "Расмий хатни лотинда ёзиш: беш хато ва текширув",
    description:
      "Расмий хатни лотинга ўгирганда кўп учрайдиган бешта хато ва юборишдан олдин қаерга қараш кераклиги.",
    date: "2026-11-15",
    updated: "2026-12-25",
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
    slug: "ozbek-klaviaturasi-o-va-g-yozish",
    group: "files",
    tool: "ozbek-klaviaturasi",
    title: "Клавиатурада Oʻ ва Gʻ ёзиш: телефон ва компьютер",
    description:
      "Клавиатурада Oʻ ва Gʻ йўқ бўлса, нима қиласиз? Android, iPhone, Windows, Word ва Mac учун йўлини ёзганман.",
    date: "2026-11-27",
    updated: "2026-12-25",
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
    slug: "pdf-kirildan-lotinga",
    group: "files",
    tool: "word-kiril-lotin",
    title: "PDF файлни кирилдан лотинга ўтказиш йўллари",
    description:
      "PDF файлни тўғридан-тўғри ўгириб бўлмайди, лекин Word орқали йўли бор. Сканер қилинган PDF бўлса ҳам нима қилишни ёзганман.",
    date: "2026-12-01",
    updated: "2026-12-25",
    readingMinutes: 2,
    keywords: [
      "pdf kiril lotin",
      "docx kiril lotin",
      "hujjat o'girish onlayn",
      "файлларни кирил лотин ўгириш",
    ],
  },
  {
    slug: "yangi-alifbo-hujjatlar-almashtiriladimi",
    group: "new",
    tool: "yangi-lotin-alifbosi",
    title: "Янги алифбо: паспорт ва ID картани алмаштириш керакми?",
    description:
      "Янги алифбо чиқди деб паспорт ёки ID картани алмаштириш керак эмас. Қонунда нима ёзилган ва нима ҳали лойиҳа, шуни тушунтирганман.",
    date: "2026-12-21",
    updated: "2026-12-25",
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
    slug: "yangi-alifbo-klaviaturasi",
    group: "new",
    tool: "yangi-lotin-alifbosi",
    title: "Янги алифбо клавиатураси: Ö, Ğ, Ş, Ç ни қандай ёзиш",
    description:
      "Янги алифбо ҳарфларини телефон ва компьютерда ёзишнинг уч йўли бор. Telegram'дан келган .apk файлни нега ўрнатмаслик кераклигини ҳам ёзганман.",
    date: "2026-12-21",
    updated: "2026-12-25",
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
    group: "new",
    tool: "yangi-lotin-alifbosi",
    title: "Ng ҳарфи янги алифбода қандай ёзилади?",
    description:
      "Ng алифбодан чиқди, лекин singil ва dengiz аввалгидек ёзилади. Сатрга сиғмаса, қандай кўчиришни ҳам ёзганман.",
    date: "2026-12-21",
    updated: "2026-12-25",
    readingMinutes: 2,
    keywords: [
      "ng harfi yangi alifbo",
      "ng harfi imlosi",
      "ng harfi bor so'zlar",
      "нг ҳарфи янги алифбода",
    ],
  },
  {
    slug: "tutuq-belgisi-bor-sozlar",
    group: "spelling",
    tool: "matn-tekshirish",
    title: "Тутуқ белгиси бор сўзлар ва исмлар рўйхати",
    description:
      "Тутуқ белгиси бор сўзлар ва исмларни битта рўйхатга йиғдим. Moʻjiza каби белги қўйилмайдиган сўзлар ҳам бор.",
    date: "2026-12-21",
    updated: "2026-12-25",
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
    group: "files",
    tool: "word-kiril-lotin",
    title: "Кирил лотин дастури: юклаб олиш керакми?",
    description:
      "Кирил лотин дастурини юклаб олиш шарт эмас, матн ҳам, Word файл ҳам сайтда ўгирилади. Интернетсиз ҳам ишлайди.",
    date: "2026-12-21",
    updated: "2026-12-25",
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
