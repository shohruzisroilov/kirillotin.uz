"use client";

import { Plus } from "lucide-react";
import { SiteShell } from "@/components/home/SiteShell";
import { CONTAINER, PageBand } from "@/components/home/PageBand";

export interface ToolFaq {
  q: string;
  a: string;
}

interface ToolPageLayoutProps {
  /** The page's single h1. */
  title: string;
  /** One short sentence under the title. The converter pages need none. */
  lead?: string;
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
 * explanation and questions (also sent as FAQPage JSON-LD).
 */
export function ToolPageLayout({ title, lead, tool, wide = false, article, faqs }: ToolPageLayoutProps) {
  return (
    <SiteShell>
      <main id="main" className="flex-1 w-full min-w-0">
        <PageBand title={title} lead={lead} wide={wide}>
          {tool}
        </PageBand>

        <div className={`${CONTAINER} mt-14 sm:mt-20 grid gap-14 lg:gap-16 lg:items-start ${article && faqs?.length ? "lg:grid-cols-2" : ""}`}>
          {article && (
            <article className="prose min-w-0 prose-slate sm:prose-lg dark:prose-invert max-w-3xl prose-headings:font-bold prose-headings:tracking-[-0.025em] prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-10 [&>h2:first-child]:mt-0 prose-a:text-primary-700 dark:prose-a:text-primary-300">
              {article}
            </article>
          )}

          {faqs && faqs.length > 0 && (
            <section aria-labelledby="tool-faq-heading" className="min-w-0 max-w-3xl">
              <h2 id="tool-faq-heading" className="h-section">
                Savol-javoblar
              </h2>
              <div className="panel mt-6 px-5 sm:px-7">
                {faqs.map((f) => (
                  <details key={f.q} className="group border-b last:border-0 border-slate-200 dark:border-slate-800">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-medium leading-snug text-slate-800 dark:text-slate-200 [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <Plus size={20} aria-hidden className="flex-shrink-0 text-primary-600 dark:text-primary-400 group-open:rotate-45 smooth-transition" />
                    </summary>
                    <p className="pb-6 pr-10 text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-prose">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </SiteShell>
  );
}
