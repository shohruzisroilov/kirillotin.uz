"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { postMeta as posts } from "@/lib/postMeta";
import { convertText } from "@/lib/converter";

/* ── Hero ─────────────────────────────────────────────────────────── */

/*
 * The converter is the hero: one plain heading and one line of help,
 * so the tool still fills the first screen.
 */
export function Hero() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="hero-heading" className="pt-5 sm:pt-8 pb-4 sm:pb-5">
      <h1 id="hero-heading" className="font-display font-semibold tracking-[-0.01em] text-slate-900 dark:text-slate-50 text-2xl sm:text-[2rem] leading-tight">
        {t("heroTitlePre")}
      </h1>
      <p className="mt-2 text-base sm:text-lg text-slate-600 dark:text-slate-400">{t("heroSubtitle")}</p>
    </section>
  );
}

/* ── Section heading ──────────────────────────────────────────────── */

export function SectionHeading({
  id,
  title,
  subtitle,
  className = "",
}: {
  id: string;
  /** Kept for older call sites; the small caps label above headings is gone. */
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 id={id} className="h-section">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400 max-w-prose leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}

/* ── How it works ─────────────────────────────────────────────────── */

export function HowItWorks() {
  const { t } = useLanguage();
  const steps = [
    { title: t("step1Title"), desc: t("step1Desc") },
    { title: t("step2Title"), desc: t("step2Desc") },
    { title: t("step3Title"), desc: t("step3Desc") },
  ];
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-20">
      <SectionHeading id="how-heading" title={t("howItWorksTitle")} />
      <ol className="mt-8 grid md:grid-cols-3 gap-x-10 gap-y-8">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t border-slate-300 dark:border-slate-700 pt-5">
            <span className="font-display text-4xl font-semibold leading-none text-primary-600 dark:text-primary-400 tabular">
              {i + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-50">{s.title}</h3>
            <p className="mt-1.5 text-base leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ── Why it is handy: three plain promises and a Word picture ───── */

export function Features() {
  const { t } = useLanguage();
  const points = [
    { title: t("feat1Title"), desc: t("feat1Desc") },
    { title: t("feat2Title"), desc: t("feat2Desc") },
    { title: t("feat3Title"), desc: t("feat3Desc") },
  ];

  return (
    <section id="features" aria-labelledby="features-heading" className="scroll-mt-20">
      <SectionHeading id="features-heading" title={t("featuresTitle")} />
      <div className="mt-8 grid lg:grid-cols-[minmax(0,1fr)_auto] gap-10 items-center">
        <ul className="space-y-6">
          {points.map((p) => (
            <li key={p.title} className="flex gap-4">
              <Check size={22} className="mt-0.5 flex-shrink-0 text-primary-600 dark:text-primary-400" aria-hidden />
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">{p.title}</h3>
                <p className="mt-1 text-base leading-relaxed text-slate-600 dark:text-slate-400">{p.desc}</p>
              </div>
            </li>
          ))}
        </ul>
        <DocMock />
      </div>
    </section>
  );
}

/** A tiny "before / after" Word page: formatting stays, only letters change. */
function DocMock() {
  return (
    <div aria-hidden className="relative w-[220px] mx-auto sm:mx-0 h-[190px]">
      <div className="absolute left-0 top-0 w-[170px] rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3.5 rotate-[-4deg] shadow-card">
        <p className="font-display font-bold text-[15px] text-slate-900 dark:text-slate-100">Ҳисобот</p>
        <p className="mt-1 text-[10px] leading-snug text-slate-500 dark:text-slate-400"><b className="text-slate-700 dark:text-slate-300">Қарор:</b> йиғилиш</p>
        <div className="mt-2 grid grid-cols-2 border border-slate-300 dark:border-slate-700 text-[9px] text-slate-600 dark:text-slate-400">
          <span className="px-1 py-0.5 border-r border-b border-slate-300 dark:border-slate-700">Ой</span>
          <span className="px-1 py-0.5 border-b border-slate-300 dark:border-slate-700">Сумма</span>
          <span className="px-1 py-0.5 border-r border-slate-300 dark:border-slate-700">Январь</span>
          <span className="px-1 py-0.5">1 200</span>
        </div>
        <p className="mt-2 text-[9px] text-primary-700 dark:text-primary-300 underline">Батафсил</p>
      </div>
      <div className="absolute right-0 bottom-0 w-[170px] rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 p-3.5 rotate-[3deg] shadow-card-hover">
        <p className="font-display font-bold text-[15px] text-slate-900 dark:text-slate-100">Hisobot</p>
        <p className="mt-1 text-[10px] leading-snug text-slate-500 dark:text-slate-400"><b className="text-slate-700 dark:text-slate-300">Qaror:</b> yigʻilish</p>
        <div className="mt-2 grid grid-cols-2 border border-slate-300 dark:border-slate-700 text-[9px] text-slate-600 dark:text-slate-400">
          <span className="px-1 py-0.5 border-r border-b border-slate-300 dark:border-slate-700">Oy</span>
          <span className="px-1 py-0.5 border-b border-slate-300 dark:border-slate-700">Summa</span>
          <span className="px-1 py-0.5 border-r border-slate-300 dark:border-slate-700">Yanvar</span>
          <span className="px-1 py-0.5">1 200</span>
        </div>
        <p className="mt-2 text-[9px] text-primary-700 dark:text-primary-300 underline">Batafsil</p>
      </div>
    </div>
  );
}

/* ── FAQ ──────────────────────────────────────────────────────────── */

export function Faq({ onContact }: { onContact: () => void }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);
  const items = ([1, 2, 3, 4, 5, 6] as const).map((n) => ({
    q: t(`faqQ${n}` as const),
    a: t(`faqA${n}` as const),
  }));

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-10 lg:gap-16">
      <div className="lg:sticky lg:top-24 self-start">
        <SectionHeading id="faq-heading" title={t("faqTitle")} subtitle={t("faqSubtitle")} />
        <button type="button" onClick={onContact} className="btn-secondary h-11 px-4 text-sm mt-6">
          {t("navContact")} <ArrowRight size={15} />
        </button>
      </div>

      <div className="border-t border-slate-300 dark:border-slate-700">
        {items.map((item, idx) => {
          const isOpen = open === idx;
          return (
            <div key={idx} data-open={isOpen} className="faq-item border-b border-slate-200 dark:border-slate-800">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${idx}`}
                  id={`faq-q-${idx}`}
                  className="w-full flex items-start justify-between gap-6 py-5 text-left group"
                >
                  <span
                    className={`text-[17px] leading-snug smooth-transition ${
                      isOpen ? "font-semibold text-slate-900 dark:text-slate-50" : "font-medium text-slate-800 dark:text-slate-200 group-hover:text-slate-950 dark:group-hover:text-slate-50"
                    }`}
                  >
                    {item.q}
                  </span>
                  <Plus size={18} className="faq-chevron flex-shrink-0 mt-0.5 text-slate-500 dark:text-slate-400" />
                </button>
              </h3>
              <div className="faq-body" id={`faq-a-${idx}`} role="region" aria-labelledby={`faq-q-${idx}`}>
                <div>
                  <p className="pb-6 pr-10 text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-prose">{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ── Blog teaser ──────────────────────────────────────────────────── */

export function BlogTeaser() {
  const { t, locale } = useLanguage();
  const featured = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);
  const latin = locale === "uz-lat" || locale === "en";

  return (
    <section aria-labelledby="blog-heading">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <SectionHeading id="blog-heading" title={t("blogTitle")} />
        <Link href="/blog" className="btn-secondary h-11 px-4 text-sm self-start sm:self-auto flex-shrink-0">
          {t("blogViewAll")} <ArrowRight size={15} />
        </Link>
      </div>

      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-x-8">
        {featured.map((post) => {
          const title = latin ? convertText(post.title, "cyrillic", "latin-old") : post.title;
          const desc = latin ? convertText(post.description, "cyrillic", "latin-old") : post.description;
          return (
            <article key={post.slug} className="group border-t border-slate-300 dark:border-slate-700 py-6">
              <h3 className="font-display text-xl leading-snug font-semibold text-slate-900 dark:text-slate-50">
                <Link
                  href={`/blog/${post.slug}`}
                  className="bg-[length:0%_1px] bg-no-repeat bg-left-bottom bg-gradient-to-r from-current to-current group-hover:bg-[length:100%_1px] transition-[background-size] duration-300"
                >
                  {title}
                </Link>
              </h3>
              <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">{desc}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
