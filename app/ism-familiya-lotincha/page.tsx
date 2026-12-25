import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { NameTool } from "@/components/tools/NameTool";
import { ToolPageLayout, type ToolFaq } from "@/components/tools/ToolPageLayout";
import { getToolPageJsonLd } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/ism-familiya-lotincha";
const TITLE = "Ism-familiyani lotincha yozish — kirill va lotinda | Kirillotin.uz";
const DESCRIPTION =
  "Ism, familiya va otasining ismini lotin va kirill yozuvida toʻgʻri yozing: rasmiy shakl, katta harfda va email uchun belgisiz variant. Bepul, brauzerda.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  useAbsoluteTitle: true,
  alternateLocales: [],
  keywords: [
    "ism familiya lotincha",
    "ismni lotincha yozish",
    "familiya lotinda",
    "исм фамилия лотинча",
    "фамилия на латинице узбекский",
  ],
});

const FAQS: ToolFaq[] = [
  {
    q: "Ўринбоев lotinda qanday yoziladi?",
    a: "Oʻrinboyev. Ў harfi Oʻ boʻladi, -боев esa -boyev deb yoziladi.",
  },
  {
    q: "Pasportda ham shunday yoziladimi?",
    a: "Har doim emas. Pasportdagi yozilishi farq qilishi mumkin. Hujjat toʻldirganda ismni pasportdagidek yozing.",
  },
  {
    q: "«Belgisiz» yozuv nimaga kerak?",
    a: "Email manzili va ʻ, ʼ belgilarini qabul qilmaydigan saytlar uchun. Bu koʻrinishda Oʻ oʻrniga O, Gʻ oʻrniga G yoziladi.",
  },
];

export default function IsmFamiliyaPage() {
  return (
    <>
      <JsonLd
        data={getToolPageJsonLd({
          path: PATH,
          name: "Ism-familiyani lotincha yozish",
          description: DESCRIPTION,
          breadcrumb: "Ism-familiya lotincha",
          faqs: FAQS,
        })}
      />
      <ToolPageLayout
        breadcrumb="Ism-familiya lotincha"
        title="Ism-familiyani lotincha yozish"
        lead="Ismingizni yozing, uning lotincha va kirillcha yozilishi koʻrsatiladi."
        tool={<NameTool />}
        faqs={FAQS}
        article={
          <>
            <h2>Ismlarda koʻp uchraydigan xatolar</h2>
            <ul>
              <li>
                <strong>Алиев</strong> lotinda <strong>Aliyev</strong> boʻladi, <strong>Тошева</strong> esa <strong>Tosheva</strong>.
                Unli harfdan keyin -yev, undosh harfdan keyin -ev yoziladi.
              </li>
              <li>
                <strong>Ғ va Ў</strong> belgi bilan yoziladi: Ғайрат → Gʻayrat. «Gayrat» deb faqat emailda yozing.
              </li>
              <li>
                <strong>Х va Ҳ</strong> boshqa-boshqa harflar: Хуршид → Xurshid, Ҳасан → Hasan. Batafsil:{" "}
                <Link href="/blog/uzbek-alifbosi-qoidalari">lotin alifbosi qoidalari</Link>.
              </li>
            </ul>
            <p>
              Uzunroq matn uchun <Link href="/kirildan-lotinga">kirildan lotinga</Link> sahifasidan foydalaning.
            </p>
          </>
        }
      />
    </>
  );
}
