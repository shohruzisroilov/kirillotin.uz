"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { convertText } from "@/lib/converter";
import type { Locale } from "@/lib/translations";
import { TOOLS, type ToolGroup, type ToolInfo, type ToolSlug } from "@/lib/tools";

export function toolText(tool: ToolInfo, field: "name" | "blurb", locale: Locale): string {
  if (locale === "ru") return tool[field].ru;
  if (locale === "en") return tool[field].en;
  // Program names stay in Latin, as in every other Cyrillic text of the site.
  if (locale === "uz-cyr")
    return tool[field].uz
      .split(/(Word|Excel)/)
      .map((part) => (/^(Word|Excel)$/.test(part) ? part : convertText(part, "latin-old", "cyrillic")))
      .join("");
  return tool[field].uz;
}

function ToolSign({ tool }: { tool: ToolInfo }) {
  return (
    <span
      aria-hidden
      translate="no"
      className={`flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-950 text-primary-700 dark:text-primary-200 font-bold tracking-[-0.03em] group-hover:bg-primary-600 group-hover:text-white smooth-transition ${tool.sign.length > 2 ? "text-xl" : "text-2xl"}`}
    >
      {tool.sign}
    </span>
  );
}

/** The one tool that does what an article is about. */
export function ToolCard({ slug }: { slug: ToolSlug }) {
  const { locale } = useLanguage();
  const tool = TOOLS.find((item) => item.slug === slug);
  if (!tool) return null;
  return (
    <Link
      href={`/${tool.slug}`}
      className="on-blue group flex items-center gap-4 rounded-2xl bg-primary-600 p-4 sm:p-5 text-white hover:bg-primary-700 smooth-transition"
    >
      <span aria-hidden translate="no" className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white text-xl font-bold tracking-[-0.03em] text-primary-600">
        {tool.sign}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-semibold leading-snug">{toolText(tool, "name", locale)}</span>
        <span className="mt-0.5 block text-[15px] leading-snug text-white/90">{toolText(tool, "blurb", locale)}</span>
      </span>
      <ArrowRight size={20} aria-hidden className="flex-shrink-0 group-hover:translate-x-1 smooth-transition" />
    </Link>
  );
}

const GROUPS: { id: ToolGroup; title: Record<Locale, string> }[] = [
  { id: "text", title: { "uz-lat": "Matn uchun", "uz-cyr": "Матн учун", ru: "Для текста", en: "For text" } },
  { id: "file", title: { "uz-lat": "Fayl uchun", "uz-cyr": "Файл учун", ru: "Для файлов", en: "For files" } },
  { id: "write", title: { "uz-lat": "Yozishga yordam", "uz-cyr": "Ёзишга ёрдам", ru: "Помощь с текстом", en: "Writing help" } },
];

/** Every tool, by the job it is for: the /vositalar page. */
export function ToolLinks() {
  const { locale } = useLanguage();

  return (
    <div className="space-y-4">
      {GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={`tools-${group.id}`} className="panel p-5 sm:p-7 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-8">
          <h2 id={`tools-${group.id}`} className="text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-slate-50 lg:pt-3.5">
            {group.title[locale]}
          </h2>
          <ul className="mt-2 lg:mt-0 grid sm:grid-cols-2 xl:grid-cols-3 gap-x-6">
            {TOOLS.filter((tool) => tool.group === group.id).map((tool) => (
              <li key={tool.slug}>
                <Link href={`/${tool.slug}`} className="group flex h-full items-start gap-4 rounded-xl py-3">
                  <ToolSign tool={tool} />
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold leading-snug text-slate-900 dark:text-slate-50 group-hover:text-primary-700 dark:group-hover:text-primary-300 smooth-transition">
                      {toolText(tool, "name", locale)}
                    </span>
                    <span className="mt-1 block text-base leading-snug text-slate-600 dark:text-slate-400">{toolText(tool, "blurb", locale)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
