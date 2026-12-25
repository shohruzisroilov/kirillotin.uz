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
    a: "Bir necha soʻz uchun shu sahifadagi harflarni bosib, nusxa oling. Doimiy yozish uchun telefon yoki kompyuteringizga oʻzbek klaviaturasini qoʻshish qulayroq.",
  },
  {
    q: "Oʻ ning belgisini qanday yozaman?",
    a: "Oddiy klaviaturada bu belgi yoʻq. Shu sahifadagi «oʻ» yoki «gʻ» tugmasi bosilganda harf belgisi bilan birga yoziladi.",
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
              Doimiy yozish uchun telefon yoki kompyuteringizga oʻzbek klaviaturasini qoʻshing. Tartibi{" "}
              <Link href="/blog/ozbek-klaviaturasi-o-va-g-yozish">oʻzbek klaviaturasi haqidagi maqolada</Link> koʻrsatilgan.
              Barcha harflar{" "}
              <Link href="/lotin-alifbosi">alifbo jadvalida</Link>.
            </p>
          </>
        }
      />
    </>
  );
}
