"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { convertText } from "@/lib/converter";
import { postMeta } from "@/lib/postMeta";
import { formatPostDate } from "@/lib/formatDate";
import { targetScriptFromLocale } from "@/lib/blogTransliteration";
import { useLanguage } from "@/components/LanguageContext";
import { SiteShell } from "@/components/home/SiteShell";
import { useHomeAnchors } from "@/components/home/useHomeAnchors";

const POPULAR = [
  "uzbek-alifbosi-qoidalari",
  "word-kiril-lotin-otkazish",
  "apostrof-qachon-ishlatiladi",
  "lotin-kiril-imlo-xatolari-royxati",
];

export function NotFoundView() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}

function NotFoundContent() {
  const { t, locale } = useLanguage();
  const { homeHref } = useHomeAnchors();
  const script = targetScriptFromLocale(locale);
  const popular = POPULAR.map((slug) => postMeta.find((p) => p.slug === slug)).filter(
    (p): p is (typeof postMeta)[number] => Boolean(p)
  );

  return (
    <main id="main" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 min-w-0">
      <section className="pt-14 sm:pt-24 grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center">
        <div>
          <p className="eyebrow">{t("notFoundEyebrow")}</p>
          <h1 className="mt-4 h-display text-[2.6rem] sm:text-7xl leading-[1.02]">{t("notFoundTitle")}</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400 max-w-xl">{t("notFoundText")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={homeHref} className="btn-primary h-12 px-5 text-[15px]">
              {t("notFoundHome")} <ArrowRight size={16} />
            </Link>
            <Link href="/blog" className="btn-secondary h-12 px-5 text-[15px]">
              {t("navBlog")}
            </Link>
          </div>
        </div>

        {/* The message itself, written in both alphabets. */}
        <figure aria-hidden className="rounded-[24px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card p-7 sm:p-9">
          <p className="font-display text-[5.5rem] sm:text-[7rem] leading-none font-semibold tracking-[-0.04em] text-slate-900 dark:text-slate-50 tabular">
            404
          </p>
          <dl className="mt-8 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="eyebrow">{t("scriptCyrillic")}</dt>
              <dd className="font-display text-xl text-slate-800 dark:text-slate-200">Саҳифа топилмади</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="eyebrow">{t("scriptLatinOld")}</dt>
              <dd className="font-display italic text-xl text-primary-700 dark:text-primary-300">Sahifa topilmadi</dd>
            </div>
          </dl>
          <figcaption className="mt-4 text-xs text-slate-500 dark:text-slate-400">{t("specimenCaption")}</figcaption>
        </figure>
      </section>

      <section aria-labelledby="popular-heading" className="mt-20 sm:mt-28">
        <h2 id="popular-heading" className="h-section text-2xl sm:text-3xl">
          {t("notFoundPopular")}
        </h2>
        <ul className="mt-8 grid md:grid-cols-2 gap-x-8">
          {popular.map((p) => (
            <li key={p.slug} className="group relative border-t border-slate-300 dark:border-slate-700 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular">
                  {formatPostDate(p.date, locale, script)} · {p.readingMinutes} {t("blogReadTime")}
                </p>
                <Link
                  href={`/blog/${p.slug}`}
                  className="mt-1.5 block font-display text-lg sm:text-xl leading-snug font-semibold text-slate-900 dark:text-slate-50 after:absolute after:inset-0 group-hover:text-primary-800 dark:group-hover:text-primary-200 smooth-transition"
                >
                  {script === "cyrillic" ? p.title : convertText(p.title, "cyrillic", script)}
                </Link>
              </div>
              <ArrowUpRight size={18} aria-hidden className="mt-6 flex-shrink-0 text-slate-400 group-hover:text-primary-700 dark:group-hover:text-primary-300 smooth-transition" />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
