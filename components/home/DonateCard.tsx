"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { useToast } from "@/components/ToastContext";
import { track } from "@/lib/analytics";
import type { DonateSource } from "@/lib/donate";
import { copyToClipboard } from "@/lib/utils";

const CARD_NUMBER = "9860190110799466";

/** The bank card and the button that copies its number. */
export function DonateCard({ source }: { source: DonateSource }) {
  const { t } = useLanguage();
  const { addToast } = useToast();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (await copyToClipboard(CARD_NUMBER)) {
      track("donate_card_copied", { source });
      setCopied(true);
      addToast(t("modalDonateCopiedToast"), "success", 1800);
      setTimeout(() => setCopied(false), 2200);
    } else {
      addToast(t("toastCopyError"), "error");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="mt-5 w-full text-left rounded-2xl p-5 on-blue bg-primary-600 text-white smooth-transition active:scale-[0.99]"
      >
        <span className="flex items-center justify-between">
          <span className="text-sm text-white/90">{t("modalDonateCardLabel")}</span>
          <span className="text-sm font-bold tracking-[0.08em]">HUMO</span>
        </span>
        <span className="mt-3 flex items-center justify-between gap-3">
          <span className="text-[clamp(1rem,5.7vw,1.35rem)] sm:text-2xl font-semibold tracking-[0.04em] tabular whitespace-nowrap">9860 1901 1079 9466</span>
          <span className="hidden sm:inline flex-shrink-0">{copied ? <Check size={17} /> : <Copy size={17} />}</span>
        </span>
        <span className="mt-4 pt-3 border-t border-white/25 flex items-end justify-between">
          <span>
            <span className="block text-sm text-white/90">{t("modalDonateCardHolderLabel")}</span>
            <span className="block text-base font-medium">Shohruz Isroilov</span>
          </span>
          <span className="text-sm text-white/90">
            {copied ? t("modalDonateCopied") : t("modalDonateCopy")}
          </span>
        </span>
      </button>

      <button type="button" onClick={copy} className="btn-primary w-full h-11 mt-4 text-base">
        {copied ? <Check size={17} /> : <Copy size={17} />}
        {copied ? t("modalDonateCopied") : t("modalDonateButton")}
      </button>
    </>
  );
}
