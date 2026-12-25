"use client";

import { useEffect } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { Converter } from "@/components/home/Converter";
import { SiteShell } from "@/components/home/SiteShell";
import { CONTAINER, PageBand } from "@/components/home/PageBand";
import { BlogTeaser, FaqTeaser } from "@/components/home/Sections";
import { useDonatePrompt } from "@/components/home/useDonatePrompt";

export function ConverterPage() {
  return (
    <SiteShell>
      <HomeContent />
    </SiteShell>
  );
}

function HomeContent() {
  const { locale, t } = useLanguage();
  const onConvertSuccess = useDonatePrompt();

  useEffect(() => {
    document.title = t("metaTitle");
  }, [locale, t]);

  return (
    <main id="main" className="flex-1 w-full min-w-0">
      {/* Visitors come to do one job, so the tool is all there is on the first screen. */}
      <PageBand title={t("heroTitlePre")} hideTitle wide>
        <Converter onSuccess={onConvertSuccess} />
      </PageBand>

      <div className={`${CONTAINER} min-w-0 mt-16 sm:mt-20 space-y-16 sm:space-y-20`}>
        <BlogTeaser />
        <FaqTeaser />
      </div>
    </main>
  );
}
