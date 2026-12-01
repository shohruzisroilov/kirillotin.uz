import type { Metadata } from "next";
import { ConverterPage } from "@/components/ConverterPage";
import { buildPageMetadata } from "@/lib/seo";
import { getConverterPageJsonLd } from "@/lib/schema";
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
  languages: {
    uz: SITE_URL,
    en: `${SITE_URL}/en`,
    ru: `${SITE_URL}/ru`,
  },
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
    howToName: t.howItWorksTitle,
    steps: [
      { name: t.step1Title, text: t.step1Desc },
      { name: t.step2Title, text: t.step2Desc },
      { name: t.step3Title, text: t.step3Desc },
    ],
    faqs: [
      { q: t.faqQ1, a: t.faqA1 },
      { q: t.faqQ2, a: t.faqA2 },
      { q: t.faqQ3, a: t.faqA3 },
      { q: t.faqQ4, a: t.faqA4 },
      { q: t.faqQ5, a: t.faqA5 },
      { q: t.faqQ6, a: t.faqA6 },
      { q: t.faqQ7, a: t.faqA7 },
      { q: t.faqQ8, a: t.faqA8 },
    ],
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
