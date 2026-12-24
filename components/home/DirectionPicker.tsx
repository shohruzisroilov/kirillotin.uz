"use client";

import { useCallback } from "react";
import { ArrowLeftRight, ChevronDown } from "lucide-react";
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

interface DirectionPickerProps {
  from: Script;
  to: Script;
  onFrom: (s: Script) => void;
  onTo: (s: Script) => void;
  onSwap: () => void;
}

/** From ⇄ to, in one row. The text's own script is found by itself; this is for changing it. */
export function DirectionPicker({ from, to, onFrom, onTo, onSwap }: DirectionPickerProps) {
  const { t } = useLanguage();
  return (
    <div role="group" aria-label={t("directionTitle")} className="flex items-center gap-2">
      <ScriptSelect label={t("scriptFromLabel")} value={from} onSelect={onFrom} />
      <button
        type="button"
        onClick={onSwap}
        title={t("directionSwap")}
        aria-label={t("directionSwap")}
        className="btn flex-shrink-0 w-10 h-10 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-primary-700 dark:text-primary-300 hover:border-primary-500"
      >
        <ArrowLeftRight size={17} />
      </button>
      <ScriptSelect label={t("scriptToLabel")} value={to} onSelect={onTo} />
    </div>
  );
}

function ScriptSelect({ label, value, onSelect }: { label: string; value: Script; onSelect: (s: Script) => void }) {
  const scriptLabel = useScriptLabel();
  return (
    <div className="relative flex-1 min-w-0">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onSelect(e.target.value as Script)}
        className="w-full h-10 pl-3 pr-8 rounded-xl appearance-none truncate cursor-pointer border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-base font-medium text-slate-900 dark:text-slate-50 hover:border-primary-500 smooth-transition"
      >
        {SCRIPTS.map((s) => (
          <option key={s} value={s}>
            {scriptLabel(s)}
          </option>
        ))}
      </select>
      <ChevronDown size={16} aria-hidden className="absolute right-2.5 top-3 pointer-events-none text-slate-500 dark:text-slate-400" />
    </div>
  );
}
