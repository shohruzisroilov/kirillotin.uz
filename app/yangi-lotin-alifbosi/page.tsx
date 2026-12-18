import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ConverterTool } from "@/components/tools/ConverterTool";
import { ToolPageLayout, type ToolFaq } from "@/components/tools/ToolPageLayout";
import { getToolPageJsonLd } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/yangi-lotin-alifbosi";
const TITLE = "Yangi lotin alifbosiga oʻgirish — Ö, Ğ, Ş, Ç | Kirillotin.uz";
const DESCRIPTION =
  "Matnni 2021-yilgi yangi oʻzbek lotin alifbosi loyihasiga oʻgiring: Oʻ → Ö, Gʻ → Ğ, Sh → Ş, Ch → Ç. Kirill va amaldagi lotin yozuvidan ham ishlaydi.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  useAbsoluteTitle: true,
  alternateLocales: [],
  keywords: [
    "yangi lotin alifbosi",
    "lotin to yangi lotin",
    "янги лотин алифбосига ўгириш",
    "янги лотин",
    "lotin alifbosidagi oʻzgarishlar",
    "yangi alifbo konvertor",
  ],
});

const FAQS: ToolFaq[] = [
  {
    q: "Yangi lotin alifbosi rasman qabul qilinganmi?",
    a: "2021-yilda alifboni takomillashtirish loyihasi muhokamaga qoʻyilgan. Hozir rasmiy hujjatlarda amaldagi (1995-yilgi) lotin alifbosi — Oʻ, Gʻ, Sh, Ch — ishlatiladi. Rasmiy matn uchun aynan shu yozuvni tanlang.",
  },
  {
    q: "Qaysi harflar oʻzgaradi?",
    a: "Toʻrttasi: Oʻ → Ö, Gʻ → Ğ, Sh → Ş, Ch → Ç. Qolgan harflar, jumladan Ng va tutuq belgisi, avvalgidek yoziladi.",
  },
  {
    q: "Yangi lotindagi matnni eski lotinga qaytarsa boʻladimi?",
    a: "Ha. Konvertorda chap tomonda «Yangi lotin», oʻng tomonda «Lotin» yoki «Kirill»ni tanlang — oʻgirish ikki tomonga ishlaydi.",
  },
];

export default function YangiLotinPage() {
  return (
    <>
      <JsonLd
        data={getToolPageJsonLd({
          path: PATH,
          name: "Yangi lotin alifbosiga oʻgirish",
          description: DESCRIPTION,
          breadcrumb: "Yangi lotin alifbosi",
          faqs: FAQS,
        })}
      />
      <ToolPageLayout
        slug="yangi-lotin-alifbosi"
        wide
        breadcrumb="Yangi lotin alifbosi"
        title="Yangi lotin alifbosiga oʻgirish"
        lead="Amaldagi lotin yoki kirill yozuvidagi matnni 2021-yilgi loyiha harflariga — Ö, Ğ, Ş, Ç — oʻgiring. Teskari yoʻnalish ham ishlaydi."
        leadCyrillic="Янги лотин алифбосига ўгириш: Ў → Ö, Ғ → Ğ, Ш → Ş, Ч → Ç."
        tool={<ConverterTool from="latin-old" to="latin-new" />}
        faqs={FAQS}
        article={
          <>
            <h2>Amaldagi va yangi lotin yozuvi</h2>
            <table>
              <thead>
                <tr>
                  <th>Kirill</th>
                  <th>Amaldagi lotin</th>
                  <th>Yangi lotin (loyiha)</th>
                  <th>Misol</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Ў ў</td><td>Oʻ oʻ</td><td>Ö ö</td><td>oʻzbek → özbek</td></tr>
                <tr><td>Ғ ғ</td><td>Gʻ gʻ</td><td>Ğ ğ</td><td>bogʻ → boğ</td></tr>
                <tr><td>Ш ш</td><td>Sh sh</td><td>Ş ş</td><td>shahar → şahar</td></tr>
                <tr><td>Ч ч</td><td>Ch ch</td><td>Ç ç</td><td>choy → çoy</td></tr>
              </tbody>
            </table>
            <p>
              Islohot sabablari va muhokama tarixi haqida:{" "}
              <Link href="/blog/yangi-lotin-alifbosi-islohoti">yangi lotin alifbosi islohoti</Link>. Barcha harflar
              yonma-yon: <Link href="/lotin-alifbosi">oʻzbek alifbosi jadvali</Link>.
            </p>
          </>
        }
      />
    </>
  );
}
