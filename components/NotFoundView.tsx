"use client";

import Link from "next/link";
import { postMeta } from "@/lib/postMeta";
import { postText, targetScriptFromLocale } from "@/lib/blogTransliteration";
import { useLanguage } from "@/components/LanguageContext";
import { CONTAINER, PageBand } from "@/components/home/PageBand";
import { SiteShell } from "@/components/home/SiteShell";
import { useHomeAnchors } from "@/components/home/useHomeAnchors";

const POPULAR = [
  "uzbek-alifbosi-qoidalari",
  "onlayn-kiril-lotin-konvertor",
  "yangi-lotin-alifbosi-islohoti",
  "pdf-kirildan-lotinga",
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
    <main id="main" className="flex-1 w-full min-w-0">
      <PageBand title={t("notFoundTitle")} lead={t("notFoundText")} />
      <div className={CONTAINER}>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={homeHref} className="btn-primary h-11 sm:h-10 px-4 text-[15px]">
          {t("notFoundHome")}
        </Link>
        <Link href="/word-kiril-lotin" className="btn-secondary h-11 sm:h-10 px-4 text-[15px]">
          {t("fileTitleWord")}
        </Link>
        <Link href="/vositalar" className="btn-secondary h-11 sm:h-10 px-4 text-[15px]">
          {t("toolsAll")}
        </Link>
      </div>

      <section aria-labelledby="popular-heading" className="mt-16 sm:mt-20">
        <h2 id="popular-heading" className="h-section">
          {t("notFoundPopular")}
        </h2>
        <ul className="mt-8 grid md:grid-cols-2 gap-4">
          {popular.map((p) => (
            <li key={p.slug} className="card group relative p-5 sm:p-6 hover:border-primary-400 dark:hover:border-primary-500 smooth-transition">
              <div>
                <Link
                  href={`/blog/${p.slug}`}
                  className="block text-lg sm:text-xl leading-snug font-semibold text-slate-900 dark:text-slate-50 after:absolute after:inset-0 group-hover:text-primary-700 dark:group-hover:text-primary-300 smooth-transition"
                >
                  {postText(p.title, script)}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
      </div>
    </main>
  );
}
