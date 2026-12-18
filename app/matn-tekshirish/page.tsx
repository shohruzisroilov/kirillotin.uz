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
    a: "Kirill «о» va lotin «o» koʻzga bir xil, lekin kompyuter uchun har xil belgi. Agar soʻz ichida ikkalasi aralashsa, qidiruv u soʻzni topmaydi, Word esa xato deb belgilaydi. Bunday harflar odatda klaviatura tartibini almashtirishni unutganda paydo boʻladi.",
  },
  {
    q: "Bu toʻliq imlo tekshiruvchimi?",
    a: "Yoʻq. Vosita soʻzning toʻgʻri yozilganini lugʻat bilan solishtirmaydi. U faqat koʻzga koʻrinmaydigan texnik xatolarni topadi: aralash alifbo, notoʻgʻri apostrof va ortiqcha boʻsh joy.",
  },
  {
    q: "Matnim saqlanadimi?",
    a: "Yoʻq. Tekshiruv brauzeringizda bajariladi, matn hech qayerga yuborilmaydi.",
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
        slug="matn-tekshirish"
        breadcrumb="Matnni tekshirish"
        title="Matnni tekshirish: aralash harflar va apostroflar"
        lead="Matnni qoʻying — soʻz ichida aralashgan kirill va lotin harflari, Oʻ va Gʻ dagi notoʻgʻri belgi va tutuq belgisi xatolari koʻrsatiladi. Hammasini bir tugma bilan tuzatasiz."
        leadCyrillic="Матндаги аралаш кирилл ва лотин ҳарфларини топиш ва тузатиш."
        tool={<TextCheckTool />}
        faqs={FAQS}
        article={
          <>
            <h2>Bu xatolar qayerdan chiqadi</h2>
            <p>
              Koʻpchilik bir klaviaturada ham kirill, ham lotin tartibini ishlatadi. Tartibni almashtirish
              unutilsa, «Тoшкент» kabi soʻz paydo boʻladi: unda bitta lotin «o» bor. Matn chiroyli koʻrinadi, lekin
              saytda qidirilganda topilmaydi, Google ham uni boshqa soʻz deb biladi.
            </p>
            <p>
              Apostrof bilan ham shunday: Oʻ va Gʻ uchun ʻ, harflarni ajratish uchun ʼ (tutuq belgisi) yoziladi.
              Batafsil: <Link href="/blog/apostrof-qachon-ishlatiladi">apostrof qoidasi</Link> va{" "}
              <Link href="/blog/lotin-kiril-imlo-xatolari-royxati">koʻp uchraydigan imlo xatolari</Link>.
            </p>
          </>
        }
      />
    </>
  );
}
