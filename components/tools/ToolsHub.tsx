"use client";

import { PageBand } from "@/components/home/PageBand";
import { SiteShell } from "@/components/home/SiteShell";
import { ToolLinks } from "@/components/tools/ToolLinks";
import { useLanguage } from "@/components/LanguageContext";
import type { Locale } from "@/lib/translations";

const COPY: Record<Locale, { title: string; lead: string }> = {
  "uz-lat": {
    title: "Bu yerda nimalar bor",
    lead: "Keraklisini tanlang. Hammasi bepul.",
  },
  "uz-cyr": {
    title: "Бу ерда нималар бор",
    lead: "Кераклисини танланг. Ҳаммаси бепул.",
  },
  ru: {
    title: "Что есть на сайте",
    lead: "Выберите, что вам нужно. Всё бесплатно.",
  },
  en: {
    title: "What you can do here",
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
