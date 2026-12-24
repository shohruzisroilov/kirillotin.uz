import type { Metadata } from "next";
import { FaqView } from "@/components/FaqView";
import { SiteShell } from "@/components/home/SiteShell";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { homeFaqs, translations } from "@/lib/translations";

const PATH = "/savol-javoblar";

export const metadata: Metadata = buildPageMetadata({
  title: "Savol-javoblar",
  description:
    "Kirillotin.uz haqida savollar: saytdan qanday foydalaniladi, Word va Excel fayl qanday oʻgiriladi, matningizni kim koʻradi, lotin bilan yangi lotinning farqi nima.",
  path: PATH,
  alternateLocales: [],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}${PATH}#webpage`,
      url: `${SITE_URL}${PATH}`,
      name: "Kirillotin.uz: savol-javoblar",
      inLanguage: "uz",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: homeFaqs(translations["uz-lat"]).map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}${PATH}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Bosh sahifa", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Savol-javoblar", item: `${SITE_URL}${PATH}` },
      ],
    },
  ],
};

export default function SavolJavoblarPage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FaqView />
    </SiteShell>
  );
}
