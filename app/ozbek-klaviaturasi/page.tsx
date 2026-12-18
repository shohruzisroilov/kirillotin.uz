import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { KeyboardTool } from "@/components/tools/KeyboardTool";
import { ToolPageLayout, type ToolFaq } from "@/components/tools/ToolPageLayout";
import { getToolPageJsonLd } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/ozbek-klaviaturasi";
const TITLE = "Onlayn oʻzbek klaviaturasi — Oʻ, Gʻ, Ў, Қ, Ғ, Ҳ | Kirillotin.uz";
const DESCRIPTION =
  "Oʻzbek lotin va kirill harflarini ekrandagi klaviaturada yozing: Oʻ, Gʻ, tutuq belgisi, Ў, Қ, Ғ, Ҳ. Yozganingizni bir tugma bilan nusxalang.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  useAbsoluteTitle: true,
  alternateLocales: [],
  keywords: [
    "oʻzbek klaviaturasi",
    "onlayn klaviatura",
    "ўзбек клавиатураси",
    "узбекская клавиатура онлайн",
    "krilcha yozish",
    "kirilcha klaviatura",
  ],
});

const FAQS: ToolFaq[] = [
  {
    q: "Ў, Қ, Ғ, Ҳ ni kompyuterda qanday yozaman?",
    a: "Doimiy yozish uchun Windows yoki telefonga «Oʻzbek (kirill)» tartibini qoʻshing. Bir-ikki soʻz kerak boʻlsa, shu sahifadagi tugmalarni bosib, matnni nusxalab oling.",
  },
  {
    q: "Oʻ dagi belgini klaviaturada qanday chiqaraman?",
    a: "Toʻgʻri belgi — ʻ (U+02BB). Standart klaviaturada yoʻq, shuning uchun bu yerda «oʻ» va «gʻ» tugmalari tayyor belgi bilan qoʻyilgan.",
  },
  {
    q: "Kirillda yozib, keyin lotinga oʻgirsa boʻladimi?",
    a: "Ha. Yozganingizni nusxalab, kirildan lotinga sahifasiga qoʻying.",
  },
];

export default function KlaviaturaPage() {
  return (
    <>
      <JsonLd
        data={getToolPageJsonLd({
          path: PATH,
          name: "Onlayn oʻzbek klaviaturasi",
          description: DESCRIPTION,
          breadcrumb: "Oʻzbek klaviaturasi",
          faqs: FAQS,
        })}
      />
      <ToolPageLayout
        slug="ozbek-klaviaturasi"
        breadcrumb="Oʻzbek klaviaturasi"
        title="Onlayn oʻzbek klaviaturasi"
        lead="Klaviaturangizda yoʻq harflarni bosib yozing: lotinda Oʻ, Gʻ va tutuq belgisi, kirillda Ў, Қ, Ғ, Ҳ. Oddiy klaviaturada ham yozaverishingiz mumkin."
        leadCyrillic="Ўзбек кирилл ва лотин ҳарфларини экрандаги клавиатурада ёзинг."
        tool={<KeyboardTool />}
        faqs={FAQS}
        article={
          <>
            <h2>Klaviaturani doimiy sozlash</h2>
            <p>
              Har kuni yozadigan boʻlsangiz, tizimga oʻzbek tartibini qoʻshgan maʼqul. Windows, macOS, Android va
              iPhone uchun qadamlar: <Link href="/blog/ozbek-klaviaturasi-o-va-g-yozish">oʻzbek klaviaturasida Oʻ va Gʻ
              yozish</Link>. Kirill va lotin harflarining toʻliq roʻyxati —{" "}
              <Link href="/lotin-alifbosi">alifbo jadvalida</Link>.
            </p>
          </>
        }
      />
    </>
  );
}
