"use client";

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
  /** One short sentence under the title. */
  lead: string;
  /** Kept for pages that still pass it; no longer shown. */
  leadCyrillic?: string;
  /** Name used in the BreadcrumbList JSON-LD; not shown on the page. */
  breadcrumb: string;
  /** The tool itself. Wide tools (the converter) use the full width. */
  tool: React.ReactNode;
  wide?: boolean;
  /** Short explanation below the tool. */
  article?: React.ReactNode;
  faqs?: ToolFaq[];
}

/**
 * Shared page for every standalone tool: heading, the tool, a short
 * explanation, questions (also sent as FAQPage JSON-LD) and the other tools.
 */
export function ToolPageLayout({ slug, title, lead, tool, wide = false, article, faqs }: ToolPageLayoutProps) {
  const container = wide ? WIDE_CONTAINER : "max-w-6xl mx-auto px-4 sm:px-6";

  return (
    <SiteShell wide={wide}>
      <main id="main" className="flex-1 w-full min-w-0">
        <div className={`${container} w-full min-w-0`}>
          <header className="pt-5 sm:pt-8 pb-4 sm:pb-5 max-w-3xl">
            <h1 className="font-display font-semibold tracking-[-0.01em] text-slate-900 dark:text-slate-50 text-2xl sm:text-[2rem] leading-tight">
              {title}
            </h1>
            <p className="mt-2 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">{lead}</p>
          </header>

          {tool}
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 min-w-0 mt-16 sm:mt-24 space-y-16 sm:space-y-20">
          {article && (
            <article className="prose prose-slate sm:prose-lg dark:prose-invert max-w-3xl prose-headings:font-display prose-headings:tracking-[-0.01em] prose-a:text-primary-700 dark:prose-a:text-primary-300">
              {article}
            </article>
          )}

          {faqs && faqs.length > 0 && (
            <section aria-labelledby="tool-faq-heading" className="max-w-3xl">
              <h2 id="tool-faq-heading" className="h-section">
                Savollar
              </h2>
              <div className="mt-6 border-t border-slate-200 dark:border-slate-800">
                {faqs.map((f) => (
                  <details key={f.q} className="group border-b border-slate-200 dark:border-slate-800">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-medium leading-snug text-slate-800 dark:text-slate-200 [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span aria-hidden className="mt-0.5 text-xl text-slate-500 group-open:rotate-45 smooth-transition">
                        +
                      </span>
                    </summary>
                    <p className="pb-6 pr-10 text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-prose">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <ToolLinks exclude={slug} />
        </div>
      </main>
    </SiteShell>
  );
}
