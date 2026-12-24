"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { postMeta as posts } from "@/lib/postMeta";
import { convertText } from "@/lib/converter";
import { homeFaqs, translations } from "@/lib/translations";

/* ── Section heading ──────────────────────────────────────────────── */

/** Title with the way to the full page next to it. */
function SectionHeader({ id, title, href, more }: { id: string; title: string; href: string; more: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 id={id} className="h-section min-w-0 max-sm:text-2xl">
        {title}
      </h2>
      <Link href={href} className="btn-secondary h-10 px-3 sm:px-4 text-sm sm:text-[15px] flex-shrink-0">
        {more}
      </Link>
    </div>
  );
}

/* ── FAQ ──────────────────────────────────────────────────────────── */

/** What a new visitor asks first; the rest is on /savol-javoblar. */
export function FaqTeaser() {
  const { t, locale } = useLanguage();
  const all = homeFaqs(translations[locale]);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20">
      <SectionHeader id="faq-heading" title={t("faqTitle")} href="/savol-javoblar" more={t("faqAll")} />
      <div className="mt-6 sm:mt-8">
        <FaqList items={[all[0], all[1], all[3]]} />
      </div>
    </section>
  );
}

export function FaqList({ items, as: Heading = "h3" }: { items: { q: string; a: string }[]; as?: "h2" | "h3" }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="panel px-5 sm:px-7">
      {items.map((item, idx) => {
        const isOpen = open === idx;
        return (
          <div key={idx} data-open={isOpen} className="faq-item border-b last:border-0 border-slate-200 dark:border-slate-800">
            <Heading>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${idx}`}
                id={`faq-q-${idx}`}
                className="w-full flex items-start justify-between gap-6 py-5 text-left group"
              >
                <span
                  className={`text-lg font-medium leading-snug smooth-transition ${
                    isOpen ? "text-primary-700 dark:text-primary-300" : "text-slate-900 dark:text-slate-100 group-hover:text-primary-700 dark:group-hover:text-primary-300"
                  }`}
                >
                  {item.q}
                </span>
                <Plus size={20} className="faq-chevron flex-shrink-0 text-primary-600 dark:text-primary-400" />
              </button>
            </Heading>
            <div className="faq-body" id={`faq-a-${idx}`} role="region" aria-labelledby={`faq-q-${idx}`}>
              <div>
                <p className="pb-6 pr-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-prose">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
);
}

/* ── Blog teaser ──────────────────────────────────────────────────── */

/** Most opened from Google, except the one about choosing a converter. The cover shows what the article is about. */
const FEATURED: { slug: string; cover: string }[] = [
  { slug: "uzbek-alifbosi-qoidalari", cover: "Ўў Oʻoʻ" },
  { slug: "yangi-lotin-alifbosi-islohoti", cover: "Ö Ğ Ş Ç" },
  { slug: "pdf-va-excel-kiril-lotin-ogirish", cover: "PDF" },
];

export function BlogTeaser() {
  const { t, locale } = useLanguage();
  const latin = locale === "uz-lat" || locale === "en";
  const inScript = (text: string) => (latin ? convertText(text, "cyrillic", "latin-old") : text);

  return (
    <section aria-labelledby="blog-heading">
      <SectionHeader id="blog-heading" title={t("blogTitle")} href="/blog" more={t("blogViewAll")} />
      <div className="mt-6 sm:mt-8 grid md:grid-cols-3 gap-4 sm:gap-5">
        {FEATURED.map(({ slug, cover }) => {
          const post = posts.find((p) => p.slug === slug);
          if (!post) return null;
          return (
            <article key={slug} className="panel group relative overflow-hidden hover:border-primary-400 dark:hover:border-primary-500 smooth-transition">
              <div aria-hidden className="flex h-24 md:h-32 lg:h-40 items-center justify-center bg-primary-600 text-white text-[2.5rem] lg:text-5xl font-medium whitespace-nowrap select-none">
                {cover}
              </div>
              <div className="p-6">
                <h3 className="text-xl leading-snug font-semibold text-slate-900 dark:text-slate-50 group-hover:text-primary-700 dark:group-hover:text-primary-300 smooth-transition">
                  <Link href={`/blog/${slug}`} className="after:absolute after:inset-0 after:rounded-3xl">
                    {inScript(post.title)}
                  </Link>
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">{inScript(post.description)}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
