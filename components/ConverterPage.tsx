"use client";

import { useCallback, useEffect } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { SeoContent } from "@/components/SeoContent";
import { Converter } from "@/components/home/Converter";
import { DONATE_KEY, SiteShell, useSiteShell } from "@/components/home/SiteShell";
import { WIDE_CONTAINER } from "@/components/home/SiteHeader";
import { BlogTeaser, Faq, Features, Hero, HowItWorks } from "@/components/home/Sections";
import { getFromLocalStorage, saveToLocalStorage } from "@/lib/utils";

const DONATE_COOLDOWN_MS = 5 * 24 * 60 * 60 * 1000;

export function ConverterPage() {
  return (
    <SiteShell wide>
      <HomeContent />
    </SiteShell>
  );
}

function HomeContent() {
  const { locale, t } = useLanguage();
  const { openContact, openDonate } = useSiteShell();

  useEffect(() => {
    document.title = t("metaTitle");
  }, [locale, t]);

  /* A gentle, rate-limited donate prompt after a successful copy/download. */
  const onConvertSuccess = useCallback(() => {
    const last = Number(getFromLocalStorage(DONATE_KEY) || 0);
    const now = Date.now();
    if (now - last < DONATE_COOLDOWN_MS) return;
    saveToLocalStorage(DONATE_KEY, String(now));
    setTimeout(openDonate, 1200);
  }, [openDonate]);

  return (
    <main id="main" className="flex-1 w-full min-w-0">
      {/* The tool uses the full width; the reading sections below stay narrow. */}
      <div className={`${WIDE_CONTAINER} w-full min-w-0`}>
        <Hero />
        <Converter onSuccess={onConvertSuccess} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 min-w-0 mt-24 sm:mt-32 space-y-24 sm:space-y-32">
        <HowItWorks />
        <Features />
        <div id="about" className="scroll-mt-20">
          <SeoContent />
        </div>
        <Faq onContact={openContact} />
        <BlogTeaser />
      </div>
    </main>
  );
}
