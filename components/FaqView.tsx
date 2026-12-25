"use client";

import { useLanguage } from "@/components/LanguageContext";
import { CONTAINER, PageBand, WITH_ASIDE } from "@/components/home/PageBand";
import { FaqList } from "@/components/home/Sections";
import { AUTHOR_TELEGRAM } from "@/lib/site";
import { homeFaqs, translations } from "@/lib/translations";

/** All questions, on their own page. */
export function FaqView() {
  const { t, locale } = useLanguage();

  return (
    <main id="main" className="flex-1 w-full min-w-0">
      <PageBand title={t("faqTitle")} />
      <div className={`${CONTAINER} mt-8 sm:mt-10`}>
        <div className={WITH_ASIDE}>
          <FaqList items={homeFaqs(translations[locale])} as="h2" />
          <aside className="card p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">{t("faqAskTitle")}</h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-400">{t("faqAskText")}</p>
            <a href={AUTHOR_TELEGRAM} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 h-11 px-4 text-[15px]">
              {t("faqAskButton")}
            </a>
          </aside>
        </div>
      </div>
    </main>
  );
}
