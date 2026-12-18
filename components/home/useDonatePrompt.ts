"use client";

import { useCallback } from "react";
import { DONATE_KEY, useSiteShell } from "@/components/home/SiteShell";
import { getFromLocalStorage, saveToLocalStorage } from "@/lib/utils";

const DONATE_COOLDOWN_MS = 5 * 24 * 60 * 60 * 1000;

/** A gentle, rate-limited donate prompt after a successful copy/download. */
export function useDonatePrompt() {
  const { openDonate } = useSiteShell();
  return useCallback(() => {
    const last = Number(getFromLocalStorage(DONATE_KEY) || 0);
    const now = Date.now();
    if (now - last < DONATE_COOLDOWN_MS) return;
    saveToLocalStorage(DONATE_KEY, String(now));
    setTimeout(openDonate, 1200);
  }, [openDonate]);
}
