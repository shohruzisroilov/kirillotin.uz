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
    a: "Har doim emas. Pasportda ism boshqacha yozilgan boʻlishi mumkin. Hujjat toʻldirayotganda ismingizni pasportdagidek yozing.",
  },
  {
    q: "«Belgisiz» yozuv nimaga kerak?",
    a: "Email ochganda va baʼzi saytlarda ʻ va ʼ belgilarini yozib boʻlmaydi. Shunda belgisiz yozuvni ishlating: Oʻ oʻrniga O, Gʻ oʻrniga G.",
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
        lead="Ismingizni yozing, lotincha va kirillchasi chiqadi."
        tool={<NameTool />}
        faqs={FAQS}
        article={
          <>
            <h2>Ismlarda koʻp qilinadigan xatolar</h2>
            <ul>
              <li>
                <strong>Алиев</strong> lotinda <strong>Aliyev</strong> boʻladi, <strong>Тошева</strong> esa <strong>Tosheva</strong>.
                Unli harfdan keyin -yev, undosh harfdan keyin -ev yoziladi.
              </li>
              <li>
                <strong>Ғ va Ў</strong> belgi bilan yoziladi: Ғайрат → Gʻayrat. «Gayrat» deb faqat emailda yozing.
              </li>
              <li>
                <strong>Х va Ҳ</strong> boshqa-boshqa harflar: Хуршид → Xurshid, Ҳасан → Hasan. Koʻproq oʻqish:{" "}
                <Link href="/blog/uzbek-alifbosi-qoidalari">lotin alifbosi qoidalari</Link>.
              </li>
            </ul>
            <p>
              Uzunroq matn uchun <Link href="/kirildan-lotinga">kirildan lotinga</Link> sahifasini oching.
            </p>
          </>
        }
      />
    </>
  );
}
