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

const lat = (s: string) => convertText(s, "cyrillic", "latin-old");
const latNew = (s: string) => convertText(s, "cyrillic", "latin-new");

const FAQS: ToolFaq[] = [
  {
    q: "Oʻzbek lotin alifbosida nechta harf bor?",
    a: "26 ta harf bor. Yana uchta qoʻshma harf bor: Sh, Ch, Ng. Bitta belgi ham bor: ʼ (tutuq belgisi).",
  },
  {
    q: "Kirill alifbosida nechta harf bor?",
    a: "35 ta. Rus alifbosidan farqi: Щ va Ы yoʻq, Ў, Қ, Ғ, Ҳ esa qoʻshilgan.",
  },
  {
    q: "Oʻ va Gʻ dagi belgi qanday yoziladi?",
    a: "Toʻgʻrisi ʻ belgisi. Klaviaturangizda boʻlmasa, oddiy ' belgisini yozsangiz ham tushunishadi. Hujjatda esa ʻ yozgan yaxshi.",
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
          <div tabIndex={0} role="region" aria-label="Harflar jadvali" className="panel overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-base">
              <caption className="sr-only">Kirill, lotin va yangi lotin harflari</caption>
              <thead className="text-base text-slate-600 dark:text-slate-400">
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th scope="col" className="px-4 py-3 font-medium">Kirill</th>
                  <th scope="col" className="px-4 py-3 font-medium">Lotin</th>
                  <th scope="col" className="px-4 py-3 font-medium">Yangi lotin</th>
                  <th scope="col" className="px-4 py-3 font-medium">Misol</th>
                  <th scope="col" className="px-4 py-3 font-medium">Eslatma</th>
                </tr>
              </thead>
              <tbody>
                {LETTERS.map((l) => {
                  const latin = l.latin ?? lat(l.cyr);
                  const latinNew = l.latin ?? latNew(l.cyr);
                  const changed = latin !== latinNew;
                  return (
                    <tr key={l.cyr} className="border-b last:border-0 border-slate-100 dark:border-slate-800/70">
                      <th scope="row" lang="uz-Cyrl" className="px-4 py-2.5 text-xl font-semibold text-slate-900 dark:text-slate-50">
                        {l.cyr}
                      </th>
                      <td className="px-4 py-2.5 text-xl text-slate-900 dark:text-slate-50">{latin || "—"}</td>
                      <td className={`px-4 py-2.5 text-xl ${changed ? "text-primary-600 dark:text-primary-300 font-semibold" : "text-slate-500 dark:text-slate-400"}`}>
                        {latinNew || "—"}
                      </td>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                        <span lang="uz-Cyrl">{l.example}</span> → {lat(l.example)}
                      </td>
                      <td className="px-4 py-2.5 text-base text-slate-600 dark:text-slate-400">{l.note ?? ""}</td>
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
              Е, Ц va Ъ har xil yoziladi, qachon qanday yozilishi oxirgi ustunda yozilgan.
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
