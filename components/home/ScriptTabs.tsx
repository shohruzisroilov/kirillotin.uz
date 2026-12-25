"use client";

import { useCallback } from "react";
import { useLanguage } from "@/components/LanguageContext";
import type { Script } from "@/lib/converter";

export const SCRIPTS: Script[] = ["cyrillic", "latin-old", "latin-new"];

/** The script's name in the interface language. */
export function useScriptLabel() {
  const { t } = useLanguage();
  return useCallback(
    (s: Script) =>
      ({
        cyrillic: t("scriptCyrillic"),
        "latin-old": t("scriptLatinOld"),
        "latin-new": t("scriptLatinNew"),
      })[s],
    [t]
  );
}

/** The alphabets, all in sight, on top of the text they belong to. */
export function ScriptTabs({ label, value, onSelect }: { label: string; value: Script; onSelect: (s: Script) => void }) {
  const { t } = useLanguage();
  const scriptLabel = useScriptLabel();
  const shortNew = t("scriptLatinNewShort");
  return (
    <div role="group" aria-label={label.replace(/:$/, "")} className="flex h-full -ml-2 min-[360px]:-ml-2.5 sm:-ml-3">
      {SCRIPTS.map((s) => {
        const active = s === value;
        const full = scriptLabel(s);
        const short = s === "latin-new" && shortNew !== full ? shortNew : null;
        return (
          <button
            key={s}
            type="button"
            aria-pressed={active}
            aria-label={short ? full : undefined}
            onClick={() => onSelect(s)}
            className={`relative h-full px-2 min-[360px]:px-2.5 sm:px-3 text-base whitespace-nowrap font-medium smooth-transition focus-visible:!outline-offset-[-3px] after:absolute after:inset-x-2 min-[360px]:after:inset-x-2.5 sm:after:inset-x-3 after:bottom-[-1px] after:h-[3px] after:rounded-t-full ${
              active
                ? "text-primary-700 dark:text-primary-300 after:bg-primary-600 dark:after:bg-primary-400"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
          >
            {short ? (
              <>
                <span className="xl:hidden">{short}</span>
                <span className="max-xl:hidden">{full}</span>
              </>
            ) : (
              full
            )}
          </button>
        );
      })}
    </div>
  );
}
