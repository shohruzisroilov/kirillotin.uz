"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { SectionHeading } from "@/components/home/Sections";
import { convertText } from "@/lib/converter";
import type { Locale } from "@/lib/translations";
import { TOOLS, type ToolInfo, type ToolSlug } from "@/lib/tools";

const HEADINGS: Record<Locale, { eyebrow: string; title: string }> = {
  "uz-lat": { eyebrow: "Vositalar", title: "Boshqa foydali vositalar" },
  "uz-cyr": { eyebrow: "Воситалар", title: "Бошқа фойдали воситалар" },
  ru: { eyebrow: "Инструменты", title: "Другие полезные инструменты" },
  en: { eyebrow: "Tools", title: "More useful tools" },
};

export function toolText(tool: ToolInfo, field: "name" | "blurb", locale: Locale): string {
  if (locale === "ru") return tool[field].ru;
  if (locale === "en") return tool[field].en;
  if (locale === "uz-cyr") return convertText(tool[field].uz, "latin-old", "cyrillic");
  return tool[field].uz;
}

/** Cross-links between tool pages, so every one of them is a click away. */
export function ToolLinks({ exclude, headingLevel = "h2" }: { exclude?: ToolSlug; headingLevel?: "h2" | "none" }) {
  const { locale } = useLanguage();
  const heading = HEADINGS[locale];
  const tools = TOOLS.filter((t) => t.slug !== exclude);

  return (
    <section aria-labelledby={headingLevel === "h2" ? "tools-heading" : undefined}>
      {headingLevel === "h2" && <SectionHeading id="tools-heading" eyebrow={heading.eyebrow} title={heading.title} />}
      <ul className={`${headingLevel === "h2" ? "mt-8" : ""} grid gap-3 sm:grid-cols-2 lg:grid-cols-4`}>
        {tools.map((tool) => (
          <li key={tool.slug}>
            <Link
              href={`/${tool.slug}`}
              className="group flex h-full flex-col justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-primary-300 dark:hover:border-primary-800 smooth-transition"
            >
              <span>
                <span className="block font-semibold text-slate-900 dark:text-slate-50">{toolText(tool, "name", locale)}</span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {toolText(tool, "blurb", locale)}
                </span>
              </span>
              <ArrowRight
                size={16}
                className="text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 smooth-transition"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
