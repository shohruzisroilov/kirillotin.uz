import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ToolsHub } from "@/components/tools/ToolsHub";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { TOOLS } from "@/lib/tools";

const DESCRIPTION =
  "Oʻzbek tili uchun bepul onlayn vositalar: kirildan lotinga va lotindan kirilga, Word fayl, yangi lotin alifbosi, alifbo jadvali, ism-familiya, klaviatura, matnni tekshirish va soʻz sanash.";

export const metadata: Metadata = buildPageMetadata({
  title: "Oʻzbek tili uchun onlayn vositalar | Kirillotin.uz",
  description: DESCRIPTION,
  path: "/vositalar",
  useAbsoluteTitle: true,
  alternateLocales: [],
});

export default function VositalarPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/vositalar#page`,
          name: "Oʻzbek tili uchun onlayn vositalar",
          description: DESCRIPTION,
          url: `${SITE_URL}/vositalar`,
          inLanguage: "uz",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: TOOLS.map((t, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: t.name.uz,
              url: `${SITE_URL}/${t.slug}`,
            })),
          },
        }}
      />
      <ToolsHub />
    </>
  );
}
