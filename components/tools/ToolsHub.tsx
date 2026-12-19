"use client";

import { SiteShell } from "@/components/home/SiteShell";
import { ToolLinks } from "@/components/tools/ToolLinks";
import { useLanguage } from "@/components/LanguageContext";
import type { Locale } from "@/lib/translations";

const COPY: Record<Locale, { title: string; lead: string }> = {
  "uz-lat": {
    title: "Imkoniyatlar",
    lead: "Matnni oʻgirishdan tashqari shu yerda yana nimalar qilish mumkin. Hammasi bepul.",
  },
  "uz-cyr": {
    title: "Имкониятлар",
    lead: "Матнни ўгиришдан ташқари шу ерда яна нималар қилиш мумкин. Ҳаммаси бепул.",
  },
  ru: {
    title: "Возможности",
    lead: "Что ещё можно сделать на сайте, кроме перевода текста. Всё бесплатно.",
  },
  en: {
    title: "Features",
    lead: "What else you can do here besides converting text. All free.",
  },
};

export function ToolsHub() {
  const { locale } = useLanguage();
  const copy = COPY[locale];
  return (
    <SiteShell>
      <main id="main" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        <h1 className="h-display text-3xl sm:text-5xl leading-[1.1]">{copy.title}</h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">{copy.lead}</p>
        <div className="mt-10">
          <ToolLinks headingLevel="none" />
        </div>
      </main>
    </SiteShell>
  );
}
