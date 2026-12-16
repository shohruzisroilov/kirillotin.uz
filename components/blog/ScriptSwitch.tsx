"use client";

import { useRef } from "react";
import type { Script } from "@/lib/converter";
import { useLanguage } from "@/components/LanguageContext";

const ORDER: Script[] = ["latin-old", "cyrillic", "latin-new"];

/** Segmented radio group that chooses the alphabet a post is read in. */
export function ScriptSwitch({
  value,
  onChange,
  className = "",
}: {
  value: Script;
  onChange: (s: Script) => void;
  className?: string;
}) {
  const { t } = useLanguage();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const label: Record<Script, string> = {
    "latin-old": t("scriptLatinOld"),
    cyrillic: t("scriptCyrillic"),
    "latin-new": t("scriptLatinNew"),
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + ORDER.length) % ORDER.length;
    onChange(ORDER[next]);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={t("blogScriptToggle").replace(/:$/, "")}
      className={`inline-flex items-center p-0.5 rounded-full bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${className}`}
    >
      {ORDER.map((s, i) => {
        const active = s === value;
        return (
          <button
            key={s}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(s)}
            onKeyDown={(e) => onKey(e, i)}
            className={`h-10 px-3.5 sm:px-4 rounded-full text-[13px] font-semibold whitespace-nowrap smooth-transition ${
              active
                ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-subtle"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
          >
            {label[s]}
          </button>
        );
      })}
    </div>
  );
}
