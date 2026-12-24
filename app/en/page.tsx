import type { Metadata } from "next";
import { ConverterPage } from "@/components/ConverterPage";
import { buildPageMetadata } from "@/lib/seo";
import { getConverterPageJsonLd } from "@/lib/schema";
import { HOME_LANGUAGES } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";
import { translations } from "@/lib/translations";

const t = translations["en"];

export const metadata: Metadata = buildPageMetadata({
  title: t.metaTitle,
  description: t.metaDesc,
  path: "/en",
  useAbsoluteTitle: true,
  locale: "en_US",
  alternateLocales: ["uz_UZ", "ru_RU"],
  languages: HOME_LANGUAGES,
  keywords: [
    "uzbek cyrillic to latin",
    "latin to cyrillic uzbek",
    "uzbek transliteration",
    "kiril lotin converter",
    "lotin kiril",
    "docx cyrillic latin converter",
  ],
});

export default function EnglishHomePage() {
  const pageJsonLd = getConverterPageJsonLd({
    url: `${SITE_URL}/en`,
    name: "Uzbek Cyrillic to Latin Converter — Kirillotin.uz",
    description: t.metaDesc,
    inLanguage: "en",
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
