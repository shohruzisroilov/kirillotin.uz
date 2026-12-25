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
  "Oʻzbek lotin va kirill harflarini ekrandagi klaviaturada yozing: Oʻ, Gʻ, tutuq belgisi, Ў, Қ, Ғ, Ҳ. Yozganingizdan bir tugma bilan nusxa oling.";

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
    a: "Bir-ikki soʻz boʻlsa, shu yerda yozib, nusxa oling. Koʻp yozsangiz, telefon yoki kompyuteringizga oʻzbek klaviaturasini qoʻshing.",
  },
  {
    q: "Oʻ ning belgisini qanday yozaman?",
    a: "Oddiy klaviaturada bu belgi yoʻq. Shu yerdagi «oʻ» yoki «gʻ» tugmasini bossangiz, harf belgisi bilan yoziladi.",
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
        breadcrumb="Oʻzbek klaviaturasi"
        title="Onlayn oʻzbek klaviaturasi"
        lead="Klaviaturangizda yoʻq harflarni shu yerda bosib yozing."
        tool={<KeyboardTool />}
        faqs={FAQS}
        article={
          <>
            <h2>Oʻzbek klaviaturasini qoʻshish</h2>
            <p>
              Telefon yoki kompyuteringizga oʻzbek klaviaturasini bir marta qoʻshib olsangiz, yetadi. Qanday qoʻshilishi{" "}
              <Link href="/blog/ozbek-klaviaturasi-o-va-g-yozish">oʻzbek klaviaturasi haqidagi maqolada</Link> yozilgan. Hamma
              harflar{" "}
              <Link href="/lotin-alifbosi">alifbo jadvalida</Link>.
            </p>
          </>
        }
      />
    </>
  );
}
