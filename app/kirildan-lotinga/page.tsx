import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ConverterTool } from "@/components/tools/ConverterTool";
import { ToolPageLayout, type ToolFaq } from "@/components/tools/ToolPageLayout";
import { getToolPageJsonLd } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/kirildan-lotinga";
const TITLE = "Kirildan lotinga oʻgirish onlayn — Кирилдан лотинга";
const DESCRIPTION =
  "Kirill yozuvidagi oʻzbekcha matnni lotinga bepul oʻgiring: matn, .txt va Word fayllar. Oʻ, Gʻ, Sh, Ch, Ye va tutuq belgisi qoidaga koʻra yoziladi.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  useAbsoluteTitle: true,
  alternateLocales: [],
  keywords: [
    "kirildan lotinga",
    "kirildan lotinga oʻgirish",
    "krilldan lotinga",
    "кирилдан лотинга",
    "кирилдан лотинга ўгириш",
    "kiril lotin tarjima",
  ],
});

const FAQS: ToolFaq[] = [
  {
    q: "Kirildan lotinga oʻgirish bepulmi?",
    a: "Ha. Roʻyxatdan oʻtish shart emas, cheklov ham yoʻq. Matn va fayllar brauzeringizda oʻgiriladi, serverga yuborilmaydi.",
  },
  {
    q: "Ў va Ғ harflari qanday yoziladi?",
    a: "Ў — Oʻ, Ғ — Gʻ boʻladi. Ulardagi belgi oddiy apostrof emas, balki ʻ (teskari vergul) — rasmiy qoidada shunday. Natijani nusxalaganingizda shu belgi saqlanadi.",
  },
  {
    q: "Е harfi qachon Ye boʻladi?",
    a: "Soʻz boshida, unli harfdan keyin hamda ъ va ь dan keyin Е — Ye boʻladi, boshqa joyda — E: ер → yer, лекин → lekin. Konvertor buni avtomatik hisobga oladi.",
  },
  {
    q: "Word hujjatini ham oʻgirsa boʻladimi?",
    a: "Ha. .docx faylni yuklang, oʻgirilgan nusxani yuklab oling: shrift, rang, jadval va sahifa tuzilishi oʻzgarmaydi.",
  },
];

export default function KirildanLotingaPage() {
  return (
    <>
      <JsonLd
        data={getToolPageJsonLd({
          path: PATH,
          name: "Kirildan lotinga oʻgirish",
          description: DESCRIPTION,
          breadcrumb: "Kirildan lotinga",
          faqs: FAQS,
        })}
      />
      <ToolPageLayout
        slug="kirildan-lotinga"
        wide
        breadcrumb="Kirildan lotinga"
        title="Kirildan lotinga oʻgirish"
        lead="Kirill yozuvidagi matnni chap oynaga qoʻying, lotincha natija oʻng oynada darhol chiqadi. Word (.docx) va .txt fayllarni ham yuklashingiz mumkin."
        leadCyrillic="Кирилдан лотинга ўгириш: матнни киритинг ёки файлни юкланг, натижани нусхалаб олинг."
        tool={<ConverterTool from="cyrillic" to="latin-old" />}
        faqs={FAQS}
        article={
          <>
            <h2>Qaysi harflar qanday oʻgiriladi</h2>
            <p>
              Koʻp harflar bir-biriga mos keladi (А — A, Б — B). Quyidagilar esa qoidaga qarab oʻzgaradi, shuning
              uchun ularni qoʻlda almashtirish koʻpincha xato beradi:
            </p>
            <table>
              <thead>
                <tr>
                  <th>Kirill</th>
                  <th>Lotin</th>
                  <th>Misol</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Ў ў</td><td>Oʻ oʻ</td><td>ўқитувчи → oʻqituvchi</td></tr>
                <tr><td>Ғ ғ</td><td>Gʻ gʻ</td><td>ғалаба → gʻalaba</td></tr>
                <tr><td>Ш ш</td><td>Sh sh</td><td>шаҳар → shahar</td></tr>
                <tr><td>Ч ч</td><td>Ch ch</td><td>чиройли → chiroyli</td></tr>
                <tr><td>Қ қ</td><td>Q q</td><td>қалам → qalam</td></tr>
                <tr><td>Ҳ ҳ</td><td>H h</td><td>ҳаво → havo</td></tr>
                <tr><td>Х х</td><td>X x</td><td>хат → xat</td></tr>
                <tr><td>Е е</td><td>Ye / e</td><td>ер → yer, кетди → ketdi</td></tr>
                <tr><td>Ё, Ю, Я</td><td>Yo, Yu, Ya</td><td>юлдуз → yulduz</td></tr>
                <tr><td>Ц ц</td><td>S / ts</td><td>цирк → sirk, милиция → militsiya</td></tr>
                <tr><td>Ъ ъ</td><td>ʼ (tutuq belgisi)</td><td>маъно → maʼno</td></tr>
              </tbody>
            </table>
            <h2>Katta harflar va qisqartmalar</h2>
            <p>
              Soʻz toʻliq katta harf bilan yozilgan boʻlsa, natija ham shunday boʻladi: ШАҲАР → SHAHAR. Faqat birinchi
              harfi katta soʻzda esa Шаҳар → Shahar. Bu sarlavha va jadvallarda muhim.
            </p>
            <h2>Teskari yoʻnalish va boshqa yozuvlar</h2>
            <p>
              Lotin matnni kirillga oʻgirish uchun <Link href="/lotindan-kirilga">lotindan kirilga</Link> sahifasidan,
              2021-yilgi loyiha harflari (Ö, Ğ, Ş, Ç) uchun{" "}
              <Link href="/yangi-lotin-alifbosi">yangi lotin alifbosi</Link> sahifasidan foydalaning. Harflarning
              toʻliq roʻyxati <Link href="/lotin-alifbosi">alifbo jadvalida</Link>.
            </p>
          </>
        }
      />
    </>
  );
}
