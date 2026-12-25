"use client";

import { useLanguage } from "@/components/LanguageContext";
import { DonateCard } from "@/components/home/DonateCard";
import { CONTAINER, PageBand } from "@/components/home/PageBand";

/** The card to send money to. The bot and the footer link here. */
export function DonateView() {
  const { t } = useLanguage();

  return (
    <main id="main" className="flex-1 w-full min-w-0">
      <PageBand title={t("modalDonateTitle")} />
      <div className={`${CONTAINER} mt-8 sm:mt-10`}>
        <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">{t("modalDonateDesc")}</p>
        <div className="max-w-md">
          <DonateCard source="page" />
        </div>
      </div>
    </main>
  );
}
