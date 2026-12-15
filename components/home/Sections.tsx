"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Lock, Plus, ShieldCheck, WifiOff } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { postMeta as posts } from "@/lib/postMeta";
import { convertText } from "@/lib/converter";

/* ── Hero ─────────────────────────────────────────────────────────── */

const SPECIMEN = [
  { cyr: "Ўзбек", lat: "Oʻzbek" },
  { cyr: "Ғалаба", lat: "Gʻalaba" },
  { cyr: "Ҳаёт", lat: "Hayot" },
  { cyr: "Қалб", lat: "Qalb" },
];

export function Hero() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="hero-heading" className="pt-6 sm:pt-12 pb-5 sm:pb-8">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-8 lg:gap-16 items-end">
        <div className="min-w-0">
          <p className="eyebrow inline-flex items-center gap-2">
            <ShieldCheck size={14} className="text-slate-600 dark:text-slate-300" />
            {t("heroEyebrow")}
          </p>
          <h1
            id="hero-heading"
            className="h-display mt-3 text-[2rem] leading-[1.08] sm:text-5xl sm:leading-[1.05] lg:text-[3.6rem]"
          >
            {t("heroTitlePre")}
            {t("heroTitleHighlight")}
            <span className="block sm:inline font-normal italic text-slate-500 dark:text-slate-400">
              {t("heroTitlePost")}
            </span>
          </h1>
          <p className="mt-3 sm:mt-4 max-w-2xl text-[15px] sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {t("heroSubtitle")}
          </p>
        </div>

        {/* Type specimen: one word, two alphabets */}
        <figure className="hidden lg:block w-[300px] pb-2" aria-hidden>
          <div className="border-y border-slate-300 dark:border-slate-700 divide-y divide-slate-200 dark:divide-slate-800">
            {SPECIMEN.map((row) => (
              <div key={row.cyr} className="grid grid-cols-[1fr_auto_1fr] items-baseline gap-3 py-2">
                <span className="font-display text-2xl text-slate-900 dark:text-slate-50">{row.cyr}</span>
                <span className="text-slate-400 dark:text-slate-600 text-sm">↔</span>
                <span className="font-display text-2xl italic text-primary-700 dark:text-primary-300 text-right">{row.lat}</span>
              </div>
            ))}
          </div>
          <figcaption className="eyebrow mt-2.5">{t("specimenCaption")}</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ── Section heading ──────────────────────────────────────────────── */

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="h-section mt-2.5">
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
      <SectionHeading id="how-heading" eyebrow={t("howItWorksEyebrow")} title={t("howItWorksTitle")} subtitle={t("howItWorksSubtitle")} />
      <ol className="mt-10 grid md:grid-cols-3 gap-x-10 gap-y-8">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t border-slate-300 dark:border-slate-700 pt-5">
            <span className="font-display text-5xl font-light leading-none text-slate-300 dark:text-slate-700 tabular">
              {i + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-50">{s.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ── Features (unequal blocks, no identical icon grid) ────────────── */

export function Features() {
  const { t } = useLanguage();
  const minor = [
    { title: t("feat1Title"), desc: t("feat1Desc") },
    { title: t("feat3Title"), desc: t("feat3Desc") },
    { title: t("feat2Title"), desc: t("feat2Desc") },
    { title: t("feat5Title"), desc: t("feat5Desc") },
  ];

  return (
    <section id="features" aria-labelledby="features-heading" className="scroll-mt-20">
      <SectionHeading id="features-heading" eyebrow={t("featuresEyebrow")} title={t("featuresTitle")} subtitle={t("featuresSubtitle")} />

      <div className="mt-10 grid lg:grid-cols-5 gap-4">
        {/* Privacy: the core promise */}
        <article className="lg:col-span-2 rounded-[20px] bg-slate-900 dark:bg-slate-900 text-slate-100 p-7 sm:p-8 flex flex-col justify-between min-h-[300px] border border-slate-900 dark:border-slate-800">
          <div>
            <p className="eyebrow !text-slate-400 inline-flex items-center gap-2">
              <Lock size={13} /> {t("featuresPrivacyEyebrow")}
            </p>
            <h3 className="font-display text-[1.7rem] leading-[1.15] font-semibold mt-3 text-slate-50">
              {t("featuresPrivacyTitle")}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300">{t("featuresPrivacyDesc")}</p>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-400">
            <WifiOff size={15} /> {t("pwaBadgeOffline")}
          </p>
        </article>

        {/* Word documents: show, don't tell */}
        <article className="lg:col-span-3 rounded-[20px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 sm:p-8 grid sm:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="eyebrow">{t("featuresWordEyebrow")}</p>
            <h3 className="font-display text-[1.7rem] leading-[1.15] font-semibold mt-3 text-slate-900 dark:text-slate-50">
              {t("featuresWordTitle")}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{t("featuresWordDesc")}</p>
          </div>
          <DocMock />
        </article>
      </div>

      <dl className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 rounded-[20px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y sm:divide-y-0 divide-slate-200 dark:divide-slate-800 overflow-hidden">
        {minor.map((f, i) => (
          <div
            key={f.title}
            className={`p-6 ${i > 0 ? "lg:border-l" : ""} ${i % 2 === 1 ? "sm:border-l" : ""} ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} border-slate-200 dark:border-slate-800`}
          >
            <dt className="font-semibold text-slate-900 dark:text-slate-50">{f.title}</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.desc}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{t("featuresFootnote")}</p>
    </section>
  );
}

/** A tiny "before / after" Word page: formatting stays, only letters change. */
function DocMock() {
  return (
    <div aria-hidden className="relative w-[220px] mx-auto sm:mx-0 h-[190px]">
      <div className="absolute left-0 top-0 w-[170px] rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3.5 rotate-[-4deg] shadow-card">
        <p className="font-display font-bold text-[15px] text-slate-900 dark:text-slate-100">Ҳисобот</p>
        <p className="mt-1 text-[10px] leading-snug text-slate-500"><b className="text-slate-700 dark:text-slate-300">Қарор:</b> йиғилиш</p>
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
        <p className="mt-1 text-[10px] leading-snug text-slate-500"><b className="text-slate-700 dark:text-slate-300">Qaror:</b> yigʻilish</p>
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
  const items = ([1, 2, 3, 4, 5, 6, 7, 8] as const).map((n) => ({
    q: t(`faqQ${n}` as const),
    a: t(`faqA${n}` as const),
  }));

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-10 lg:gap-16">
      <div className="lg:sticky lg:top-24 self-start">
        <SectionHeading id="faq-heading" eyebrow={t("faqEyebrow")} title={t("faqTitle")} subtitle={t("faqSubtitle")} />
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
                  <p className="pb-6 pr-10 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-prose">{item.a}</p>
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
  const featured = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const latin = locale === "uz-lat" || locale === "en";

  return (
    <section aria-labelledby="blog-heading">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <SectionHeading id="blog-heading" eyebrow={t("blogEyebrow")} title={t("blogTitle")} subtitle={t("blogSubtitle")} />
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
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular">
                {post.date} · {post.readingMinutes} {t("blogReadTime")}
              </p>
              <h3 className="mt-2 font-display text-xl leading-snug font-semibold text-slate-900 dark:text-slate-50">
                <Link
                  href={`/blog/${post.slug}`}
                  className="bg-[length:0%_1px] bg-no-repeat bg-left-bottom bg-gradient-to-r from-current to-current group-hover:bg-[length:100%_1px] transition-[background-size] duration-300"
                >
                  {title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">{desc}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
