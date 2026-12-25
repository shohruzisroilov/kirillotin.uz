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
  "Kirildan (krilldan) lotinga bepul oʻgiring: matn, Word va Excel fayllar. Oʻ, Gʻ, Sh, Ch, Ye va tutuq belgisi qoidaga koʻra yoziladi. Кирилдан лотинга.";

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
    a: "Ha, tekin. Roʻyxatdan oʻtish ham yoʻq. Matn va fayl hech qayerga yuborilmaydi.",
  },
  {
    q: "Ў va Ғ harflari qanday yoziladi?",
    a: "Ў oʻrniga Oʻ, Ғ oʻrniga Gʻ yoziladi. ʻ belgisini klaviaturadan qidirib yurmang, sayt oʻzi qoʻyadi.",
  },
  {
    q: "Е harfi qachon Ye boʻladi?",
    a: "Soʻz boshida, unli harfdan keyin va ъ, ь dan keyin Ye boʻladi: ер → yer. Boshqa joyda oddiy E: лекин → lekin. Yodlab olish shart emas, sayt oʻzi ajratadi.",
  },
  {
    q: "Word va Excel faylni ham oʻgirsa boʻladimi?",
    a: "Ha, boʻladi. «Fayl yuklash» tugmasini bosib, faylni tanlang. Keyin «Oʻgirish» va «Yuklab olish» tugmalarini bosing. Jadval, formula va rasmlar joyida qoladi.",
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
        wide
        breadcrumb="Kirildan lotinga"
        title="Kirildan lotinga oʻgirish"
        tool={<ConverterTool from="cyrillic" to="latin-old" />}
        faqs={FAQS}
        article={
          <>
            <h2>Qaysi harflar qanday oʻgiriladi</h2>
            <p>
              Koʻp harfda muammo yoʻq: А oʻrniga A, Б oʻrniga B yoziladi. Odam adashadiganlari mana shular:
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
            <h2>Katta harflar</h2>
            <p>
              Katta yozganingiz katta chiqadi: ШАҲАР → SHAHAR, Шаҳар → Shahar.
            </p>
            <h2>Boshqa sahifalar</h2>
            <p>
              Teskarisi kerak boʻlsa, <Link href="/lotindan-kirilga">lotindan kirilga</Link> sahifasi bor. Ö, Ğ, Ş, Ç harflari
              kerak boʻlsa, <Link href="/yangi-lotin-alifbosi">yangi lotin alifbosi</Link> sahifasini oching. Hamma harflarni
              bitta <Link href="/lotin-alifbosi">alifbo jadvaliga</Link> yigʻib qoʻyganman.
            </p>
          </>
        }
      />
    </>
  );
}
