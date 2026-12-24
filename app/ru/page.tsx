import type { Metadata } from "next";
import { ConverterPage } from "@/components/ConverterPage";
import { buildPageMetadata } from "@/lib/seo";
import { getConverterPageJsonLd } from "@/lib/schema";
import { HOME_LANGUAGES } from "@/lib/routes";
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
  languages: HOME_LANGUAGES,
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
