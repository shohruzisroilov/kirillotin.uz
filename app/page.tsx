import type { Metadata } from "next";
import { ConverterPage } from "@/components/ConverterPage";
import { buildPageMetadata } from "@/lib/seo";
import { getConverterPageJsonLd } from "@/lib/schema";
import { HOME_LANGUAGES } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";
import { translations } from "@/lib/translations";

const t = translations["uz-lat"];

export const metadata: Metadata = buildPageMetadata({
  title: t.metaTitle,
  description: t.metaDesc,
  path: "/",
  useAbsoluteTitle: true,
  locale: "uz_UZ",
  alternateLocales: ["en_US", "ru_RU"],
  languages: HOME_LANGUAGES,
});

export default function Home() {
  const pageJsonLd = getConverterPageJsonLd({
    url: SITE_URL,
    name: "Kiril Lotin Konvertor — Kirillotin.uz",
    description: t.metaDesc,
    inLanguage: "uz",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />
      <ConverterPage />
    </>
  );
}
