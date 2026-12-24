import type { Metadata } from "next";
import { ConverterPage } from "@/components/ConverterPage";
import { JsonLd } from "@/components/JsonLd";
import { HOME_LANGUAGES } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo";
import { getConverterPageJsonLd } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import { translations } from "@/lib/translations";

/*
 * The converter in Uzbek Cyrillic. In Search Console most impressions with
 * no clicks are Cyrillic queries ("кирилдан лотинга", "кирил лотин",
 * "лотиндан кирилга"); this page answers them in the script they were typed in.
 */
const t = translations["uz-cyr"];

export const metadata: Metadata = buildPageMetadata({
  title: t.metaTitle,
  description: t.metaDesc,
  path: "/uz-cyrl",
  useAbsoluteTitle: true,
  locale: "uz_UZ",
  alternateLocales: ["en_US", "ru_RU"],
  languages: HOME_LANGUAGES,
  keywords: [
    "кирилдан лотинга",
    "лотиндан кирилга",
    "кирил лотин",
    "кирилл лотин таржима",
    "кирилчадан лотинчага",
    "крил лотин",
  ],
});

export default function UzbekCyrillicHomePage() {
  return (
    <>
      <JsonLd
        data={getConverterPageJsonLd({
          url: `${SITE_URL}/uz-cyrl`,
          name: "Кирил Лотин Конвертор — Kirillotin.uz",
          description: t.metaDesc,
          inLanguage: "uz-Cyrl",
        })}
      />
      <ConverterPage />
    </>
  );
}
