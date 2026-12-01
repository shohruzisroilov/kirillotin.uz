import type { Metadata } from "next";
import { ConverterPage } from "@/components/ConverterPage";
import { buildPageMetadata } from "@/lib/seo";
import { getConverterPageJsonLd } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import { translations } from "@/lib/translations";

const t = translations["ru"];

export const metadata: Metadata = buildPageMetadata({
  title: t.metaTitle,
  description: t.metaDesc,
  path: "/ru",
  useAbsoluteTitle: true,
  locale: "ru_RU",
  alternateLocales: ["uz_UZ", "en_US"],
  languages: {
    uz: SITE_URL,
    en: `${SITE_URL}/en`,
    ru: `${SITE_URL}/ru`,
  },
  keywords: [
    "конвертер кириллица латиница",
    "узбекская кириллица в латиницу",
    "перевод кириллицы в латиницу онлайн",
    "транслитерация узбекского текста",
    "docx кириллица латиница",
  ],
});

export default function RussianHomePage() {
  const pageJsonLd = getConverterPageJsonLd({
    url: `${SITE_URL}/ru`,
    name: "Конвертер узбекской кириллицы в латиницу — Kirillotin.uz",
    description: t.metaDesc,
    inLanguage: "ru",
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
