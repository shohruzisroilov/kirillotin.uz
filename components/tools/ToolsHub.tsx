"use client";

import { PageBand } from "@/components/home/PageBand";
import { SiteShell } from "@/components/home/SiteShell";
import { ToolLinks } from "@/components/tools/ToolLinks";
import { useLanguage } from "@/components/LanguageContext";
import type { Locale } from "@/lib/translations";

const COPY: Record<Locale, { title: string; lead: string }> = {
  "uz-lat": {
    title: "Imkoniyatlar",
    lead: "Keraklisini tanlang. Hammasi bepul.",
  },
  "uz-cyr": {
    title: "Имкониятлар",
    lead: "Кераклисини танланг. Ҳаммаси бепул.",
  },
  ru: {
    title: "Возможности",
    lead: "Выберите, что вам нужно. Всё бесплатно.",
  },
  en: {
    title: "Tools",
    lead: "Pick what you need. Everything is free.",
  },
};

export function ToolsHub() {
  const { locale } = useLanguage();
  const copy = COPY[locale];
  return (
    <SiteShell>
      <main id="main" className="flex-1 w-full min-w-0">
        <PageBand title={copy.title} lead={copy.lead}>
          <ToolLinks />
        </PageBand>
      </main>
    </SiteShell>
  );
}
