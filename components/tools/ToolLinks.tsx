"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { convertText } from "@/lib/converter";
import type { Locale } from "@/lib/translations";
import { TOOLS, type ToolInfo } from "@/lib/tools";

export function toolText(tool: ToolInfo, field: "name" | "blurb", locale: Locale): string {
  if (locale === "ru") return tool[field].ru;
  if (locale === "en") return tool[field].en;
  if (locale === "uz-cyr") return convertText(tool[field].uz, "latin-old", "cyrillic");
  return tool[field].uz;
}

/** Every tool with one line about it: the /vositalar page. */
export function ToolLinks() {
  const { locale } = useLanguage();

  return (
    <ul className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {TOOLS.map((tool) => (
        <li key={tool.slug}>
          <Link
            href={`/${tool.slug}`}
            className="panel group flex h-full items-start gap-4 p-4 sm:p-5 hover:border-primary-400 dark:hover:border-primary-500 smooth-transition"
          >
            <span
              aria-hidden
              className="flex-shrink-0 w-11 h-11 rounded-xl bg-primary-100 dark:bg-primary-950 text-primary-700 dark:text-primary-200 group-hover:bg-primary-600 group-hover:text-white flex items-center justify-center text-xl font-bold tracking-[-0.03em] smooth-transition"
            >
              {tool.sign}
            </span>
            <span className="min-w-0">
              <span className="block text-lg font-semibold leading-snug text-slate-900 dark:text-slate-50">{toolText(tool, "name", locale)}</span>
              <span className="mt-1 block text-base leading-snug text-slate-600 dark:text-slate-400">{toolText(tool, "blurb", locale)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
