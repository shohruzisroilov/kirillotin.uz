"use client";

import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { SeoContent } from "@/components/SeoContent";
import { Converter } from "@/components/home/Converter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { ContactModal, DonateModal } from "@/components/home/Modals";
import { BlogTeaser, Faq, Features, Hero, HowItWorks } from "@/components/home/Sections";
import { getFromLocalStorage, saveToLocalStorage } from "@/lib/utils";

const DONATE_KEY = "converter-donate-last-prompted";
const DONATE_COOLDOWN_MS = 5 * 24 * 60 * 60 * 1000;

export function ConverterPage() {
  const { locale, t } = useLanguage();
  const [contactOpen, setContactOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);

  useEffect(() => {
    document.title = t("metaTitle");
  }, [locale, t]);

  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const openDonate = useCallback(() => setDonateOpen(true), []);
  const closeDonate = useCallback(() => {
    setDonateOpen(false);
    saveToLocalStorage(DONATE_KEY, String(Date.now()));
  }, []);

  /* A gentle, rate-limited donate prompt after a successful copy/download. */
  const onConvertSuccess = useCallback(() => {
    const last = Number(getFromLocalStorage(DONATE_KEY) || 0);
    const now = Date.now();
    if (now - last < DONATE_COOLDOWN_MS) return;
    saveToLocalStorage(DONATE_KEY, String(now));
    setTimeout(() => setDonateOpen(true), 1200);
  }, []);

  return (
    <div className="flex flex-col min-h-screen w-full max-w-full overflow-x-hidden">
      <SiteHeader onContact={openContact} onDonate={openDonate} />

      <main id="main" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 min-w-0">
        <Hero />
        <Converter onSuccess={onConvertSuccess} />

        <div className="mt-24 sm:mt-32 space-y-24 sm:space-y-32">
          <HowItWorks />
          <Features />
          <div id="about" className="scroll-mt-20">
            <SeoContent />
          </div>
          <Faq onContact={openContact} />
          <BlogTeaser />
        </div>
      </main>

      <SiteFooter onDonate={openDonate} />

      <ContactModal open={contactOpen} onClose={closeContact} />
      <DonateModal open={donateOpen} onClose={closeDonate} />
    </div>
  );
}
