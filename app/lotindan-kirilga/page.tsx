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
    a: "Qanday yozsangiz ham boʻladi. o'qituvchi, oʻqituvchi, o`qituvchi — hammasi ўқитувчи boʻlib chiqadi.",
  },
  {
    q: "Nega E baʼzan Э, baʼzan Е boʻladi?",
    a: "Soʻz boshida va unli harfdan keyin E harfi Э boʻladi: ekin → экин. Boshqa joyda Е boʻladi: kecha → кеча. Ye esa har doim Е: yer → ер.",
  },
  {
    q: "Ts qachon Ц boʻladi?",
    a: "Soʻz boshida va -tsiya bilan tugagan soʻzlarda: tsement → цемент, militsiya → милиция. Ketsa, aytsam kabi soʻzlarda ts alohida т va с boʻladi.",
  },
  {
    q: "Ruscha soʻzlar toʻgʻri chiqadimi?",
    a: "Koʻpi toʻgʻri chiqadi. Lekin ь harfi lotinda yozilmaydi, shuning uchun u oʻzi qaytib chiqmaydi. Bunday soʻzlarni bir marta oʻqib chiqing.",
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
            <h2>Qiyin soʻzlar ham toʻgʻri chiqadi</h2>
            <p>
              Lotinda baʼzi tovushlar ikki harf bilan yoziladi: sh, ch, oʻ, gʻ. Sayt har bir soʻzga butunligicha qaraydi:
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
              Kirillni lotinga oʻgirish uchun <Link href="/kirildan-lotinga">kirildan lotinga</Link> sahifasini,
              fayl uchun <Link href="/word-kiril-lotin">Word</Link> yoki <Link href="/excel-kiril-lotin">Excel</Link> sahifasini oching.
            </p>
          </>
        }
      />
    </>
  );
}
