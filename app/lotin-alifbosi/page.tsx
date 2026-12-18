import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ToolPageLayout, type ToolFaq } from "@/components/tools/ToolPageLayout";
import { convertText } from "@/lib/converter";
import { getToolPageJsonLd } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/lotin-alifbosi";
const TITLE = "Oʻzbek lotin alifbosi jadvali — Лотин алифбоси жадвали";
const DESCRIPTION =
  "Oʻzbek alifbosining barcha harflari: kirill, amaldagi lotin va yangi lotin (2021) yozuvi yonma-yon, har biriga misol soʻz bilan. Ye, Ts va tutuq belgisi qoidalari.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  useAbsoluteTitle: true,
  alternateLocales: [],
  keywords: [
    "lotin alifbosi",
    "oʻzbek lotin alifbosi",
    "лотин алифбоси",
    "лотин алифбоси жадвали",
    "лотин алифбоси ёзилиши",
    "лотин алифбосидаги ўзгаришлар",
    "kiril alifbosi",
  ],
});

/** Cyrillic letter, the rule in words where it is not one-to-one, and an example word. */
const LETTERS: { cyr: string; latin?: string; note?: string; example: string }[] = [
  { cyr: "А а", example: "ота" },
  { cyr: "Б б", example: "бола" },
  { cyr: "В в", example: "вақт" },
  { cyr: "Г г", example: "гул" },
  { cyr: "Д д", example: "дарё" },
  { cyr: "Е е", latin: "Ye ye / E e", note: "soʻz boshida va unlidan keyin Ye, boshqa joyda E", example: "ер, кетди" },
  { cyr: "Ё ё", example: "ёз" },
  { cyr: "Ж ж", example: "жон" },
  { cyr: "З з", example: "зар" },
  { cyr: "И и", example: "ит" },
  { cyr: "Й й", example: "йил" },
  { cyr: "К к", example: "китоб" },
  { cyr: "Л л", example: "лола" },
  { cyr: "М м", example: "мактаб" },
  { cyr: "Н н", example: "нон" },
  { cyr: "О о", example: "олма" },
  { cyr: "П п", example: "пахта" },
  { cyr: "Р р", example: "ранг" },
  { cyr: "С с", example: "сув" },
  { cyr: "Т т", example: "тош" },
  { cyr: "У у", example: "уй" },
  { cyr: "Ф ф", example: "фикр" },
  { cyr: "Х х", example: "хат" },
  { cyr: "Ц ц", latin: "S s / Ts ts", note: "unlidan keyin Ts, boshqa joyda S", example: "цирк, милиция" },
  { cyr: "Ч ч", example: "чой" },
  { cyr: "Ш ш", example: "шаҳар" },
  { cyr: "Ъ ъ", latin: "ʼ", note: "tutuq belgisi ʼ; е, ё, ю, я oldidan yozilmaydi", example: "маъно" },
  { cyr: "Ь ь", latin: "", note: "lotinda yozilmaydi", example: "мебель" },
  { cyr: "Э э", example: "эрта" },
  { cyr: "Ю ю", example: "юлдуз" },
  { cyr: "Я я", example: "ярим" },
  { cyr: "Ў ў", example: "ўқиш" },
  { cyr: "Қ қ", example: "қалам" },
  { cyr: "Ғ ғ", example: "ғалаба" },
  { cyr: "Ҳ ҳ", example: "ҳаво" },
];

const lat = (s: string) => convertText(s, "cyrillic", "latin-old");
const latNew = (s: string) => convertText(s, "cyrillic", "latin-new");

const FAQS: ToolFaq[] = [
  {
    q: "Oʻzbek lotin alifbosida nechta harf bor?",
    a: "Amaldagi alifboda 26 ta harf (C va W dan boshqa 24 ta lotin harfi hamda Oʻ va Gʻ), uchta harf birikmasi — Sh, Ch, Ng — va tutuq belgisi ʼ bor.",
  },
  {
    q: "Kirill alifbosida nechta harf bor?",
    a: "Oʻzbek kirill alifbosida 35 ta harf bor: rus alifbosidagi 33 ta harfdan Щ va Ы olib tashlangan, Ў, Қ, Ғ, Ҳ qoʻshilgan.",
  },
  {
    q: "Oʻ va Gʻ dagi belgi qanday yoziladi?",
    a: "Rasmiy yozuvda bu ʻ (teskari vergul, U+02BB). Klaviaturada boʻlmasa, oddiy apostrof ' ham tushunarli, lekin hujjat va saytlarda ʻ toʻgʻriroq.",
  },
];

export default function LotinAlifbosiPage() {
  return (
    <>
      <JsonLd
        data={getToolPageJsonLd({
          path: PATH,
          name: "Oʻzbek lotin alifbosi jadvali",
          description: DESCRIPTION,
          breadcrumb: "Lotin alifbosi jadvali",
          faqs: FAQS,
          kind: "WebPage",
        })}
      />
      <ToolPageLayout
        slug="lotin-alifbosi"
        breadcrumb="Lotin alifbosi jadvali"
        title="Oʻzbek lotin alifbosi jadvali"
        lead="Kirill alifbosining har bir harfi amaldagi lotin va 2021-yilgi yangi lotin loyihasida qanday yozilishi, misol soʻzlar bilan."
        leadCyrillic="Лотин алифбоси жадвали: кирилл, лотин ва янги лотин ҳарфлари ёнма-ён."
        tool={
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <table className="w-full min-w-[640px] text-left text-[15px]">
              <caption className="sr-only">Kirill, lotin va yangi lotin harflari</caption>
              <thead className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th scope="col" className="px-4 py-3 font-semibold">Kirill</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Lotin</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Yangi lotin</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Misol</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Izoh</th>
                </tr>
              </thead>
              <tbody>
                {LETTERS.map((l) => {
                  const latin = l.latin ?? lat(l.cyr);
                  const latinNew = l.latin ?? latNew(l.cyr);
                  const changed = latin !== latinNew;
                  return (
                    <tr key={l.cyr} className="border-b last:border-0 border-slate-100 dark:border-slate-800/70">
                      <th scope="row" lang="uz-Cyrl" className="px-4 py-2.5 font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                        {l.cyr}
                      </th>
                      <td className="px-4 py-2.5 font-display text-lg text-slate-900 dark:text-slate-50">{latin || "—"}</td>
                      <td className={`px-4 py-2.5 font-display text-lg ${changed ? "text-primary-700 dark:text-primary-300 font-semibold" : "text-slate-500 dark:text-slate-400"}`}>
                        {latinNew || "—"}
                      </td>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                        <span lang="uz-Cyrl">{l.example}</span> → {lat(l.example)}
                      </td>
                      <td className="px-4 py-2.5 text-sm text-slate-500 dark:text-slate-400">{l.note ?? ""}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        }
        faqs={FAQS}
        article={
          <>
            <h2>Jadvalni qanday oʻqish kerak</h2>
            <p>
              Koʻk rang bilan yangi lotin loyihasida oʻzgaradigan toʻrt harf ajratilgan: Oʻ → Ö, Gʻ → Ğ, Sh → Ş,
              Ch → Ç. Qolgan harflar ikkala lotin yozuvida bir xil. Е, Ц va Ъ harflari soʻzdagi oʻrniga qarab har xil
              yoziladi — izoh ustunida qoida berilgan.
            </p>
            <h2>Qoʻlda emas, avtomatik</h2>
            <p>
              Butun matn yoki hujjatni oʻgirish uchun jadvalga qarab oʻtirish shart emas:{" "}
              <Link href="/kirildan-lotinga">kirildan lotinga</Link>,{" "}
              <Link href="/lotindan-kirilga">lotindan kirilga</Link> va{" "}
              <Link href="/yangi-lotin-alifbosi">yangi lotinga</Link> oʻgiruvchi sahifalar bu qoidalarning hammasini
              hisobga oladi. Alifbo qoidalari haqida batafsil:{" "}
              <Link href="/blog/uzbek-alifbosi-qoidalari">oʻzbek alifbosi qoidalari</Link>.
            </p>
          </>
        }
      />
    </>
  );
}
