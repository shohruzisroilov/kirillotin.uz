"use client";

import { useLanguage } from "@/components/LanguageContext";
import { DonateCard } from "@/components/home/DonateCard";
import { CONTAINER, PageBand, WITH_ASIDE } from "@/components/home/PageBand";
import { donors } from "@/lib/donors";
import { formatMonth } from "@/lib/formatDate";
import { AUTHOR_TELEGRAM } from "@/lib/site";

/** The card to send money to, and the people who already did. */
export function DonorsView() {
  const { t, locale } = useLanguage();

  return (
    <main id="main" className="flex-1 w-full min-w-0">
      <PageBand title={t("modalDonateTitle")} />
      <div className={`${CONTAINER} mt-8 sm:mt-10`}>
        <div className={WITH_ASIDE}>
          <div className="min-w-0">
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">{t("modalDonateDesc")}</p>
            <div className="max-w-md">
              <DonateCard source="page" />
            </div>

            {donors.length > 0 && (
              <section aria-labelledby="donors-heading" className="mt-12 sm:mt-14">
                <h2 id="donors-heading" className="h-section">{t("donorsTitle")}</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {donors.map(({ name, month }, i) => (
                    <li key={i} className="card px-5 py-4">
                      <span className="block text-lg font-medium text-slate-900 dark:text-slate-50 break-words">{name}</span>
                      <span className="block text-base text-slate-600 dark:text-slate-400">{formatMonth(month, locale)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="card p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">{t("donorsInvite")}</h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-400">{t("donorsInviteText")}</p>
            <a href={AUTHOR_TELEGRAM} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 h-11 px-4 text-[15px]">
              {t("faqAskButton")}
            </a>
          </aside>
        </div>
      </div>
    </main>
  );
}
