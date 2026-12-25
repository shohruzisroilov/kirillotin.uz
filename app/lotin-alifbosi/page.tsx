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
  "Oʻzbek alifbosining barcha harflari: kirill, amaldagi lotin va yangi lotin yozuvi yonma-yon, har biriga misol soʻz bilan. Ye, Ts va tutuq belgisi qoidalari.";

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
  { cyr: "Е е", latin: "Ye ye / E e", note: "soʻz boshida va unli harfdan keyin Ye, boshqa joyda E", example: "ер, кетди" },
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
  { cyr: "Ц ц", latin: "S s / Ts ts", note: "unli harfdan keyin Ts, boshqa joyda S", example: "цирк, милиция" },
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

const HEAD = "px-4 sm:px-6 py-3 font-medium bg-slate-100 dark:bg-slate-800";

const lat = (s: string) => convertText(s, "cyrillic", "latin-old");
const latNew = (s: string) => convertText(s, "cyrillic", "latin-new");

const FAQS: ToolFaq[] = [
  {
    q: "Oʻzbek lotin alifbosida nechta harf bor?",
    a: "26 ta. Yana uchta qoʻshma harf bor: Sh, Ch, Ng. Ustiga bitta belgi ham bor: ʼ (tutuq belgisi).",
  },
  {
    q: "Kirill alifbosida nechta harf bor?",
    a: "35 ta. Rus alifbosidan farqi: Щ va Ы yoʻq, Ў, Қ, Ғ, Ҳ bor.",
  },
  {
    q: "Oʻ va Gʻ dagi belgi qanday yoziladi?",
    a: "Toʻgʻrisi ʻ belgisi. Klaviaturangizda boʻlmasa, oddiy ' yozsangiz ham tushunishadi, lekin hujjatda ʻ yozgan yaxshi.",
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
        breadcrumb="Lotin alifbosi jadvali"
        title="Oʻzbek lotin alifbosi jadvali"
        lead="Har bir kirill harfi lotinda qanday yoziladi. Misollari bilan."
        tool={
          <div className="panel overflow-clip">
            <table className="w-full text-left text-base max-md:block">
              <caption className="sr-only">Kirill, lotin va yangi lotin harflari</caption>
              <thead className="text-base text-slate-600 dark:text-slate-400 max-md:block sticky top-16 sm:top-[4.75rem] z-10">
                <tr className="max-md:grid max-md:grid-cols-[5rem_1fr_1fr]">
                  <th scope="col" className={HEAD}>Kirill</th>
                  <th scope="col" className={HEAD}>Lotin</th>
                  <th scope="col" className={HEAD}>Yangi lotin</th>
                  <th scope="col" className={`${HEAD} max-md:hidden`}>Misol</th>
                  <th scope="col" className={`${HEAD} max-md:hidden`}>Eslatma</th>
                </tr>
              </thead>
              <tbody className="max-md:block">
                {LETTERS.map((l) => {
                  const latin = l.latin ?? lat(l.cyr);
                  const latinNew = l.latin ?? latNew(l.cyr);
                  const changed = latin !== latinNew;
                  return (
                    <tr key={l.cyr} className="border-b last:border-0 border-slate-100 dark:border-slate-800/70 max-md:grid max-md:grid-cols-[5rem_1fr_1fr] max-md:py-2">
                      <th scope="row" lang="uz-Cyrl" className="px-4 sm:px-6 py-1 md:py-2.5 text-xl font-semibold whitespace-nowrap text-slate-900 dark:text-slate-50">
                        {l.cyr}
                      </th>
                      <td className="px-4 max-md:pr-0 sm:px-6 py-1 md:py-2.5 text-xl md:whitespace-nowrap text-slate-900 dark:text-slate-50">{latin || "—"}</td>
                      <td className={`px-4 max-md:pr-0 sm:px-6 py-1 md:py-2.5 text-xl md:whitespace-nowrap ${changed ? "text-primary-600 dark:text-primary-300 font-semibold" : "text-slate-500 dark:text-slate-400"}`}>
                        {latinNew || "—"}
                      </td>
                      <td className="px-4 sm:px-6 py-0.5 md:py-2.5 max-md:col-span-3 text-slate-700 dark:text-slate-300">
                        <span lang="uz-Cyrl">{l.example}</span> → {lat(l.example)}
                      </td>
                      <td className={`px-4 sm:px-6 py-0.5 md:py-2.5 max-md:col-span-3 text-base text-slate-600 dark:text-slate-400 ${l.note ? "" : "max-md:hidden"}`}>{l.note ?? ""}</td>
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
            <h2>Koʻk harflar nima</h2>
            <p>
              Koʻk harflar 2027-yil 22-apreldan oʻzgaradi: Oʻ → Ö, Gʻ → Ğ, Sh → Ş, Ch → Ç. Qolgan harflar oʻzgarmaydi.
              Е, Ц va Ъ har joyda har xil yoziladi, qachon qanaqa boʻlishini jadvalga yozib qoʻyganman.
            </p>
            <p>
              Matnni oʻgirish: <Link href="/kirildan-lotinga">kirildan lotinga</Link>,{" "}
              <Link href="/lotindan-kirilga">lotindan kirilga</Link>,{" "}
              <Link href="/yangi-lotin-alifbosi">yangi lotinga</Link>. Koʻproq oʻqish:{" "}
              <Link href="/blog/uzbek-alifbosi-qoidalari">oʻzbek alifbosi qoidalari</Link>.
            </p>
          </>
        }
      />
    </>
  );
}
