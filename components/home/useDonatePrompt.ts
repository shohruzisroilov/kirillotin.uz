"use client";

import { useCallback, useEffect, useRef } from "react";
import { DONATE_KEY, useSiteShell } from "@/components/home/SiteShell";
import { useLanguage } from "@/components/LanguageContext";
import { useToast } from "@/components/ToastContext";
import { track } from "@/lib/analytics";
import { type DoneKind, shouldAskForSupport } from "@/lib/donate";
import { getFromLocalStorage, removeFromLocalStorage, saveToLocalStorage } from "@/lib/utils";

const COPIES_KEY = "converter-copies-since-prompt";
const DELAY_MS = 2500;

/** Heard by PWAHandler: the visitor got a result, so a suggestion no longer interrupts. */
export const DONE_EVENT = "kl:done";

/**
 * After a downloaded file or the third copied text, at most once in five days, a
 * small note asks for support; otherwise the install suggestion may show.
 * Someone who left to paste the text sees the note on return.
 */
export function useDonatePrompt() {
  const { openDonate } = useSiteShell();
  const { addToast } = useToast();
  const { t } = useLanguage();
  const cancel = useRef<(() => void) | null>(null);
  useEffect(() => () => cancel.current?.(), []);

  return useCallback(
    (kind: DoneKind) => {
      if (cancel.current) return; // The note is already on its way.
      const copies = Number(getFromLocalStorage(COPIES_KEY) || 0) + (kind === "copy" ? 1 : 0);
      saveToLocalStorage(COPIES_KEY, String(copies));

      if (!shouldAskForSupport(kind, copies, Number(getFromLocalStorage(DONATE_KEY) || 0), Date.now())) {
        window.dispatchEvent(new Event(DONE_EVENT));
        return;
      }

      const show = () => {
        if (document.hidden) return;
        cancel.current?.();
        saveToLocalStorage(DONATE_KEY, String(Date.now()));
        removeFromLocalStorage(COPIES_KEY);
        track("donate_prompt_shown", { after: kind });
        addToast(t("donateNudge"), "info", {
          duration: 10000,
          action: { label: t("navDonate"), onClick: () => openDonate("prompt") },
        });
      };
      const timer = setTimeout(() => {
        document.addEventListener("visibilitychange", show);
        show();
      }, DELAY_MS);
      cancel.current = () => {
        clearTimeout(timer);
        document.removeEventListener("visibilitychange", show);
        cancel.current = null;
      };
    },
    [openDonate, addToast, t]
  );
}
