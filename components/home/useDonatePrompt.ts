"use client";

import { useCallback } from "react";
import { DONATE_KEY, useSiteShell } from "@/components/home/SiteShell";
import { useLanguage } from "@/components/LanguageContext";
import { useToast } from "@/components/ToastContext";
import { getFromLocalStorage, saveToLocalStorage } from "@/lib/utils";

const DONATE_COOLDOWN_MS = 5 * 24 * 60 * 60 * 1000;

/** Heard by PWAHandler: the visitor got a result, so a suggestion no longer interrupts. */
export const DONE_EVENT = "kl:done";

/**
 * After a successful copy or download: at most once in five days a small note
 * asks for support, otherwise the install suggestion may show. Neither covers the tool.
 */
export function useDonatePrompt() {
  const { openDonate } = useSiteShell();
  const { addToast } = useToast();
  const { t } = useLanguage();
  return useCallback(() => {
    const last = Number(getFromLocalStorage(DONATE_KEY) || 0);
    const now = Date.now();
    if (now - last < DONATE_COOLDOWN_MS) {
      window.dispatchEvent(new Event(DONE_EVENT));
      return;
    }
    saveToLocalStorage(DONATE_KEY, String(now));
    setTimeout(
      () => addToast(t("donateNudge"), "info", { duration: 8000, action: { label: t("navDonate"), onClick: openDonate } }),
      2500
    );
  }, [openDonate, addToast, t]);
}
