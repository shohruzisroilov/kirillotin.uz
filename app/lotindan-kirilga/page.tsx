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
    q: "Oʻ va Gʻ ning belgisini qanday yozish kerak?",
    a: "Farqi yoʻq: «o'qituvchi», «oʻqituvchi» va «o`qituvchi» soʻzlarining uchalasi ham «ўқитувчи» boʻladi.",
  },
  {
    q: "Nega E baʼzan Э, baʼzan Е boʻladi?",
    a: "Soʻz boshida va unli harfdan keyin Э boʻladi: ekin → экин. Boshqa joyda Е: kecha → кеча. Ye esa har doim Е: yer → ер.",
  },
  {
    q: "Ts qachon Ц boʻladi?",
    a: "Soʻz boshida va -tsiya bilan tugagan soʻzlarda: tsement → цемент, militsiya → милиция. «Ketsa», «aytsam» kabi soʻzlarda т va с alohida yoziladi.",
  },
  {
    q: "Ruscha soʻzlar toʻgʻri chiqadimi?",
    a: "Koʻpi toʻgʻri chiqadi. Lekin lotinda ь yozilmaydi, shuning uchun sayt uni qaytarib qoʻya olmaydi. Ruscha soʻz koʻp boʻlsa, oʻqib chiqing.",
  },
];

export default function LotindanKirilgaPage() {
  return (
    <>
      <JsonLd
        data={getToolPageJsonLd({
          path: PATH,
          name: "Lotindan kirillga oʻgirish",
          description: DESCRIPTION,
          breadcrumb: "Lotindan kirillga",
          faqs: FAQS,
        })}
      />
      <ToolPageLayout
        wide
        breadcrumb="Lotindan kirillga"
        title="Lotindan kirillga oʻgirish"
        tool={<ConverterTool from="latin-old" to="cyrillic" />}
        faqs={FAQS}
        article={
          <>
            <h2>Qiyin soʻzlar qanday oʻgiriladi</h2>
            <p>
              Lotinda sh, ch, oʻ, gʻ ikkita belgi bilan yoziladi. Harfma-harf almashtirilsa, xato chiqadi, shuning uchun sayt soʻzga
              butunligicha qaraydi:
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
              Boshqa sahifalar: <Link href="/kirildan-lotinga">kirilldan lotinga</Link>, <Link href="/word-kiril-lotin">Word</Link> va{" "}
              <Link href="/excel-kiril-lotin">Excel</Link> fayllar.
            </p>
          </>
        }
      />
    </>
  );
}
