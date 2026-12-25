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
  "Matnni 2027-yil 22-apreldan kuchga kiradigan yangi oʻzbek alifbosiga oʻgiring: Oʻ → Ö, Gʻ → Ğ, Sh → Ş, Ch → Ç. Kirill va hozirgi lotindan ishlaydi.";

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
    q: "Yangi alifbo qachon boshlanadi?",
    a: "2027-yil 22-apreldan. Qonun 2026-yil 21-oktabrda imzolangan. Unga qadar hujjatlar hozirgi lotin alifbosida yoziladi: Oʻ, Gʻ, Sh, Ch.",
  },
  {
    q: "Yangi lotinni oddiy lotinga qaytarsa boʻladimi?",
    a: "Ha. Birinchi oynada «Yangi lotin», ikkinchisida «Lotin» yoki «Kirill» tugmasini tanlang.",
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
        wide
        breadcrumb="Yangi lotin alifbosi"
        title="Yangi lotin alifbosiga oʻgirish"
        tool={<ConverterTool from="latin-old" to="latin-new" />}
        faqs={FAQS}
        article={
          <>
            <h2>Qaysi harflar oʻzgaradi</h2>
            <table>
              <thead>
                <tr>
                  <th>Kirill</th>
                  <th>Hozirgi lotin</th>
                  <th>Yangi lotin</th>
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
              Oʻzgarish sabablari va hujjatlar haqida{" "}
              <Link href="/blog/yangi-lotin-alifbosi-islohoti">yangi oʻzbek alifbosi haqidagi maqolada</Link> batafsil yozilgan.
              Barcha harflar <Link href="/lotin-alifbosi">oʻzbek alifbosi jadvalida</Link> keltirilgan.
            </p>
          </>
        }
      />
    </>
  );
}
