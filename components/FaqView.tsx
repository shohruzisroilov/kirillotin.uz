"use client";

import { useLanguage } from "@/components/LanguageContext";
import { CONTAINER, PageBand } from "@/components/home/PageBand";
import { FaqList } from "@/components/home/Sections";
import { homeFaqs, translations } from "@/lib/translations";

/** All questions, on their own page. */
export function FaqView() {
  const { t, locale } = useLanguage();

  return (
    <main id="main" className="flex-1 w-full min-w-0">
      <PageBand title={t("faqTitle")} />
      <div className={`${CONTAINER} mt-8 sm:mt-10`}>
        <FaqList items={homeFaqs(translations[locale])} as="h2" />
      </div>
    </main>
  );
}
