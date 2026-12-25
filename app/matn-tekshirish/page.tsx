import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { TextCheckTool } from "@/components/tools/TextCheckTool";
import { ToolPageLayout, type ToolFaq } from "@/components/tools/ToolPageLayout";
import { getToolPageJsonLd } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/matn-tekshirish";
const TITLE = "Oʻzbekcha matnni tekshirish: aralash harf va apostrof";
const DESCRIPTION =
  "Matndagi yashirin xatolarni toping: soʻz ichida aralashgan kirill va lotin harflari, Oʻ va Gʻ dagi notoʻgʻri belgi, tutuq belgisi va ortiqcha boʻsh joy. Bir tugma bilan tuzating.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  useAbsoluteTitle: true,
  alternateLocales: [],
  keywords: [
    "matn tekshirish",
    "imlo tekshirish",
    "oʻzbekcha imlo",
    "aralash harflar",
    "apostrof tekshirish",
    "матн текшириш",
  ],
});

const FAQS: ToolFaq[] = [
  {
    q: "«Aralash harf» nima?",
    a: "Kirillcha «о» va lotincha «o» bir xil koʻrinadi, lekin kompyuter uchun ular boshqa-boshqa harf. Klaviatura almashtirilmay qolsa, ular bitta soʻzda aralashib ketadi. Bunday soʻzni Word xato deb belgilaydi, qidiruv esa topmaydi.",
  },
  {
    q: "Hamma imlo xatolarini topadimi?",
    a: "Yoʻq, soʻzlarning imlosi tekshirilmaydi. Faqat koʻzga koʻrinmaydigan xatolar topiladi: aralash harf, notoʻgʻri belgi va ortiqcha boʻsh joy.",
  },
  {
    q: "Matnim saqlanadimi?",
    a: "Yoʻq. Matningiz hech qayerga yuborilmaydi va saqlanmaydi.",
  },
];

export default function MatnTekshirishPage() {
  return (
    <>
      <JsonLd
        data={getToolPageJsonLd({
          path: PATH,
          name: "Oʻzbekcha matnni tekshirish",
          description: DESCRIPTION,
          breadcrumb: "Matnni tekshirish",
          faqs: FAQS,
        })}
      />
      <ToolPageLayout
        breadcrumb="Matnni tekshirish"
        title="Matnni tekshirish: aralash harflar va apostroflar"
        lead="Matnni qoʻying, undagi aralash harf va notoʻgʻri belgilar topilib, tuzatiladi."
        tool={<TextCheckTool />}
        faqs={FAQS}
        article={
          <>
            <p>
              Oʻ va Gʻ da ʻ belgisi, maʼno kabi soʻzlarda ʼ belgisi yoziladi. Batafsil:{" "}
              <Link href="/blog/uzbek-alifbosi-qoidalari">lotin alifbosi qoidalari</Link>.
            </p>
          </>
        }
      />
    </>
  );
}
