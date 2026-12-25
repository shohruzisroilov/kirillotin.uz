import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ConverterTool } from "@/components/tools/ConverterTool";
import { ToolPageLayout, type ToolFaq } from "@/components/tools/ToolPageLayout";
import { getToolPageJsonLd } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/lotindan-kirilga";
const TITLE = "Lotindan kirilga oʻgirish onlayn — Лотиндан кирилга";
const DESCRIPTION =
  "Lotin yozuvidagi oʻzbekcha matnni kirillga bepul oʻgiring. Oʻ, Gʻ ning har xil apostroflari, sh, ch, ye va tutuq belgisi toʻgʻri taniladi.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  useAbsoluteTitle: true,
  alternateLocales: [],
  keywords: [
    "lotindan kirilga",
    "lotindan krilga",
    "lotinchadan kirilchaga",
    "лотиндан кирилга",
    "лотинчадан кирилчага",
    "lotin kiril tarjima",
  ],
});

const FAQS: ToolFaq[] = [
  {
    q: "Oʻ va Gʻ ning belgisini qanday yozay?",
    a: "Qanday yozsangiz ham boʻladi. o'qituvchi, oʻqituvchi, o`qituvchi: hammasidan ўқитувчи chiqadi.",
  },
  {
    q: "Nega E baʼzan Э, baʼzan Е boʻladi?",
    a: "Soʻz boshida va unli harfdan keyin Э boʻladi: ekin → экин. Boshqa joyda Е: kecha → кеча. Ye esa har doim Е: yer → ер.",
  },
  {
    q: "Ts qachon Ц boʻladi?",
    a: "Soʻz boshida va -tsiya bilan tugagan soʻzlarda: tsement → цемент, militsiya → милиция. «Ketsa», «aytsam» kabi soʻzlarda т va с alohida qoladi.",
  },
  {
    q: "Ruscha soʻzlar toʻgʻri chiqadimi?",
    a: "Koʻpi toʻgʻri chiqadi, lekin hammasi emas. Lotinda ь yozilmaydi, shuning uchun sayt uni qaytarib qoʻya olmaydi. Matnda ruscha soʻz koʻp boʻlsa, bir oʻqib chiqing.",
  },
];

export default function LotindanKirilgaPage() {
  return (
    <>
      <JsonLd
        data={getToolPageJsonLd({
          path: PATH,
          name: "Lotindan kirilga oʻgirish",
          description: DESCRIPTION,
          breadcrumb: "Lotindan kirilga",
          faqs: FAQS,
        })}
      />
      <ToolPageLayout
        wide
        breadcrumb="Lotindan kirilga"
        title="Lotindan kirilga oʻgirish"
        tool={<ConverterTool from="latin-old" to="cyrillic" />}
        faqs={FAQS}
        article={
          <>
            <h2>Odam adashadigan joylari</h2>
            <p>
              Lotinda sh, ch, oʻ, gʻ ikkita belgi bilan yoziladi. Harfma-harf almashtirsangiz, xato chiqib ketadi. Shuning
              uchun sayt soʻzga butunligicha qaraydi:
            </p>
            <ul>
              <li>
                <strong>s va h yonma-yon</strong> kelib, orasida ʼ boʻlsa, ular qoʻshilmaydi: Isʼhoq → Исҳоқ («Ишоқ» emas).
              </li>
              <li>
                <strong>yoʻ</strong> harflari йў boʻladi: yoʻl → йўл, «ёъл» emas.
              </li>
              <li>
                <strong>harflar orasidagi ʼ belgisi</strong> ъ boʻladi: maʼno → маъно.
              </li>
              <li>
                <strong>katta harflar</strong> katta boʻlib qoladi: SHAHAR → ШАҲАР, Shahar → Шаҳар.
              </li>
            </ul>
            <p>
              Teskarisi kerak boʻlsa, <Link href="/kirildan-lotinga">kirildan lotinga</Link> sahifasi bor. Fayl boʻlsa,{" "}
              <Link href="/word-kiril-lotin">Word</Link> yoki <Link href="/excel-kiril-lotin">Excel</Link> sahifasini oching.
            </p>
          </>
        }
      />
    </>
  );
}
