import type { Metadata } from "next";
import { DonorsView } from "@/components/DonorsView";
import { SiteShell } from "@/components/home/SiteShell";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const PATH = "/minnatdorchilik";

export const metadata: Metadata = buildPageMetadata({
  title: "Minnatdorchilik",
  description: "Kirillotin.uz saytini qanday qoʻllab-quvvatlash mumkin va uni kimlar qoʻllab-quvvatlagan.",
  path: PATH,
  alternateLocales: [],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${SITE_URL}${PATH}#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Bosh sahifa", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Minnatdorchilik", item: `${SITE_URL}${PATH}` },
  ],
};

export default function MinnatdorchilikPage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DonorsView />
    </SiteShell>
  );
}
