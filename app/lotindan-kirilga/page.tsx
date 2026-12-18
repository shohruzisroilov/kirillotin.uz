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
    q: "Oʻ va Gʻ ni qaysi apostrof bilan yozsam boʻladi?",
    a: "Istalganini: ' ʻ ’ ‘ ` va ʼ belgilarining hammasi taniladi. o'qituvchi, oʻqituvchi va o`qituvchi — uchalasi ham ўқитувчи boʻladi.",
  },
  {
    q: "Nega E baʼzan Э, baʼzan Е boʻladi?",
    a: "Soʻz boshida va unlidan keyin E — Э (ekin → экин), boshqa joyda — Е (kecha → кеча). Ye harf birikmasi Е boʻladi (yer → ер).",
  },
  {
    q: "Ts qachon Ц boʻladi?",
    a: "Faqat -tsiya qoʻshimchasida va soʻz boshida (militsiya → милиция, tsement → цемент). Ketsa, aytsam kabi soʻzlarda ts — т va с.",
  },
  {
    q: "Ruscha soʻzlar toʻgʻri chiqadimi?",
    a: "Oʻzbek lotin yozuvidagi ruscha oʻzlashma soʻzlar qoidaga koʻra oʻgiriladi. Lekin lotincha yozilganda yoʻqolgan harflar (masalan ь) qaytib tiklanmaydi, shuning uchun bunday soʻzlarni bir koʻzdan kechiring.",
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
        slug="lotindan-kirilga"
        wide
        breadcrumb="Lotindan kirilga"
        title="Lotindan kirilga oʻgirish"
        lead="Lotin yozuvidagi matnni chap oynaga qoʻying, kirillcha natija oʻng oynada darhol chiqadi. Oʻ va Gʻ ni qaysi apostrof bilan yozgan boʻlsangiz ham toʻgʻri taniladi."
        leadCyrillic="Лотиндан кирилга ўгириш: матнни киритинг ёки Word файлни юкланг."
        tool={<ConverterTool from="latin-old" to="cyrillic" />}
        faqs={FAQS}
        article={
          <>
            <h2>Lotindan kirillga oʻgirishning nozik joylari</h2>
            <p>
              Lotin yozuvida bir tovush ikki harf bilan yoziladi (sh, ch, oʻ, gʻ), shuning uchun oddiy «harfni harfga
              almashtirish» xato beradi. Konvertor soʻzni butunligicha koʻrib chiqadi:
            </p>
            <ul>
              <li>
                <strong>s + ʼ + h</strong> — ikki alohida tovush: Isʼhoq → Исҳоқ («Ишоқ» emas).
              </li>
              <li>
                <strong>yoʻ</strong> — й + ў: yoʻl → йўл, «ёъл» emas.
              </li>
              <li>
                <strong>tutuq belgisi</strong> — harflar orasidagi apostrof ъ boʻladi: maʼno → маъно. Qoʻshtirnoq
                oʻrnida ishlatilgan apostrof esa oʻzgarmaydi.
              </li>
              <li>
                <strong>katta harflar</strong> — SHAHAR → ШАҲАР, Shahar → Шаҳар.
              </li>
            </ul>
            <h2>Kimlarga kerak boʻladi</h2>
            <p>
              Kirill yozuvida oʻqishga oʻrgangan yaqinlaringizga xabar yuborishda, eski hujjat yoki kitob uslubida matn
              tayyorlashda va kirill yozuvini talab qiladigan idoralar bilan ishlashda.
            </p>
            <p>
              Teskari yoʻnalish uchun <Link href="/kirildan-lotinga">kirildan lotinga</Link> sahifasi, butun hujjat
              uchun <Link href="/word-kiril-lotin">Word faylni oʻgirish</Link> sahifasi bor.
            </p>
          </>
        }
      />
    </>
  );
}
