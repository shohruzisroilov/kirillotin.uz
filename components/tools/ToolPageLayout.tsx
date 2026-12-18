"use client";

import Link from "next/link";
import { ChevronRight, Lock } from "lucide-react";
import { SiteShell } from "@/components/home/SiteShell";
import { WIDE_CONTAINER } from "@/components/home/SiteHeader";
import { ToolLinks } from "@/components/tools/ToolLinks";
import type { ToolSlug } from "@/lib/tools";

export interface ToolFaq {
  q: string;
  a: string;
}

interface ToolPageLayoutProps {
  slug: ToolSlug;
  /** The page's single h1. */
  title: string;
  /** One or two sentences under the title. */
  lead: string;
  /** Same promise in Cyrillic, for people who searched in Cyrillic. */
  leadCyrillic?: string;
  breadcrumb: string;
  /** The tool itself. Wide tools (the converter) use the full width. */
  tool: React.ReactNode;
  wide?: boolean;
  /** Explanatory article below the tool. */
  article?: React.ReactNode;
  faqs?: ToolFaq[];
}

/**
 * Shared page for every standalone tool: the tool first, a short article
 * that explains it, a visible FAQ (the same one is sent as FAQPage JSON-LD)
 * and links to the other tools. Copy is Uzbek Latin, like the URLs.
 */
export function ToolPageLayout({
  slug,
  title,
  lead,
  leadCyrillic,
  breadcrumb,
  tool,
  wide = false,
  article,
  faqs,
}: ToolPageLayoutProps) {
  const container = wide ? WIDE_CONTAINER : "max-w-6xl mx-auto px-4 sm:px-6";

  return (
    <SiteShell wide={wide}>
      <main id="main" className="flex-1 w-full min-w-0">
        <div className={`${container} w-full min-w-0`}>
          <nav aria-label="Breadcrumb" className="pt-4 sm:pt-6 text-xs text-slate-500 dark:text-slate-400">
            <ol className="flex flex-wrap items-center gap-1">
              <li>
                <Link href="/" className="hover:text-slate-900 dark:hover:text-slate-100 hover:underline underline-offset-4">
                  Bosh sahifa
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight size={12} />
              </li>
              <li>
                <Link href="/vositalar" className="hover:text-slate-900 dark:hover:text-slate-100 hover:underline underline-offset-4">
                  Vositalar
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight size={12} />
              </li>
              <li aria-current="page" className="text-slate-700 dark:text-slate-300">
                {breadcrumb}
              </li>
            </ol>
          </nav>

          <header className="pt-3 pb-4 sm:pb-5 max-w-3xl">
            <h1 className="font-display font-semibold tracking-[-0.01em] text-slate-900 dark:text-slate-50 text-2xl sm:text-[2rem] leading-tight">
              {title}
            </h1>
            <p className="mt-2 text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">{lead}</p>
            {leadCyrillic && (
              <p lang="uz-Cyrl" className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {leadCyrillic}
              </p>
            )}
          </header>

          {tool}
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 min-w-0 mt-16 sm:mt-24 space-y-16 sm:space-y-24">
          {article && (
            <article className="prose prose-slate dark:prose-invert max-w-3xl prose-headings:font-display prose-headings:tracking-[-0.01em] prose-a:text-primary-700 dark:prose-a:text-primary-300 prose-table:text-sm">
              {article}
            </article>
          )}

          {faqs && faqs.length > 0 && (
            <section aria-labelledby="tool-faq-heading" className="max-w-3xl">
              <p className="eyebrow">FAQ</p>
              <h2 id="tool-faq-heading" className="h-section mt-2.5">
                Koʻp soʻraladigan savollar
              </h2>
              <div className="mt-6 border-t border-slate-200 dark:border-slate-800">
                {faqs.map((f) => (
                  <details key={f.q} className="group border-b border-slate-200 dark:border-slate-800">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[17px] font-medium leading-snug text-slate-800 dark:text-slate-200 [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span aria-hidden className="mt-0.5 text-slate-500 group-open:rotate-45 smooth-transition">
                        +
                      </span>
                    </summary>
                    <p className="pb-6 pr-10 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-prose">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <p className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <Lock size={14} /> Hamma amallar brauzeringizda bajariladi: matn serverga yuborilmaydi.
          </p>

          <ToolLinks exclude={slug} />
        </div>
      </main>
    </SiteShell>
  );
}
