"use client";

import { useDeferredValue, useMemo, useRef, useState } from "react";
import { Check, Copy, Undo2, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { useEarlyText } from "@/components/useEarlyText";
import { useToast } from "@/components/ToastContext";
import { track } from "@/lib/analytics";
import {
  removeDuplicateLines,
  removeEmptyLines,
  removeExtraSpaces,
  textStats,
  toLower,
  toUpper,
} from "@/lib/textTools";
import { copyToClipboard } from "@/lib/utils";

const ACTIONS: { id: string; label: string; run: (text: string) => string }[] = [
  { id: "spaces", label: "Ortiqcha boʻsh joy", run: removeExtraSpaces },
  { id: "empty_lines", label: "Boʻsh qatorlar", run: removeEmptyLines },
  { id: "duplicate_lines", label: "Bir xil qatorlar", run: removeDuplicateLines },
];

const CASES: typeof ACTIONS = [
  { id: "upper", label: "KATTA", run: toUpper },
  { id: "lower", label: "kichik", run: toLower },
];

const number = new Intl.NumberFormat("ru-RU");

/** Counts words and characters as you type, and cleans the text in place. */
export function TextToolsPanel() {
  const { addToast } = useToast();
  const { t } = useLanguage();
  const [text, setText] = useState("");
  const [previous, setPrevious] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  useEarlyText(inputRef, setText);
  const deferredText = useDeferredValue(text);
  const stats = useMemo(() => textStats(deferredText), [deferredText]);

  const replaceText = (next: string) => {
    setPrevious(text);
    setText(next);
  };

  const apply = (id: string, run: (text: string) => string) => {
    const next = run(text);
    if (next === text) {
      addToast("Oʻzgartiradigan narsa yoʻq", "info", 1800);
      return;
    }
    replaceText(next);
    track("tool_used", { tool: "soz-sanash", action: id });
  };

  const undo = () => {
    if (previous === null) return;
    setText(previous);
    setPrevious(null);
    inputRef.current?.focus();
  };

  const copy = async () => {
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
      addToast(t("panelOutputCopied"), "success", 1500);
      track("tool_copy", { tool: "soz-sanash" });
    } else {
      addToast(t("toastCopyError"), "error");
    }
  };

  const counters = [
    { label: "Soʻz", value: stats.words },
    { label: "Hamma belgilar", value: stats.characters },
    { label: "Boʻsh joysiz", value: stats.charactersNoSpaces },
    { label: "Qator", value: stats.lines },
  ];

  return (
    <div className="panel overflow-hidden">
      <dl className="grid grid-cols-2 sm:grid-cols-4 border-b border-slate-200 dark:border-slate-800">
        {counters.map((c) => (
          <div key={c.label} className="flex flex-col-reverse px-4 sm:px-5 py-3">
            <dt className="text-base text-slate-600 dark:text-slate-400">{c.label}</dt>
            <dd className="text-3xl font-bold tabular text-slate-900 dark:text-slate-50">{number.format(c.value)}</dd>
          </div>
        ))}
      </dl>

      <label htmlFor="count-text" className="sr-only">
        Matningiz
      </label>
      <textarea
        id="count-text"
        ref={inputRef}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setPrevious(null);
        }}
        rows={9}
        spellCheck={false}
        placeholder={t("panelInputPlaceholder")}
        className="block w-full px-4 sm:px-5 py-4 bg-transparent text-lg leading-relaxed text-slate-900 dark:text-slate-50 placeholder:text-slate-500 dark:placeholder:text-slate-400 resize-y outline-none min-h-[220px]"
      />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-4 sm:px-5 py-3 border-t border-slate-200 dark:border-slate-800">
        {[
          { title: "Oʻchirish:", actions: ACTIONS },
          { title: "Harflar:", actions: CASES },
        ].map((group) => (
          <div key={group.title} role="group" aria-label={group.title.slice(0, -1)} className="flex flex-wrap items-center gap-2">
            <span aria-hidden className="text-[15px] text-slate-600 dark:text-slate-400 max-sm:w-full">
              {group.title}
            </span>
            {group.actions.map((a) => (
              <button
                key={a.id}
                type="button"
                disabled={!text}
                onClick={() => apply(a.id, a.run)}
                className="btn-secondary h-11 sm:h-10 px-3 sm:px-4 text-[15px]"
              >
                {a.label}
              </button>
            ))}
          </div>
        ))}
        <div className="flex items-center gap-2 sm:ml-auto">
          {previous !== null && (
            <button type="button" onClick={undo} className="btn-ghost h-11 sm:h-9 px-3 text-[15px]">
              <Undo2 size={15} /> {t("toastUndo")}
            </button>
          )}
          {text && (
            <button
              type="button"
              onClick={() => {
                replaceText("");
                inputRef.current?.focus();
              }}
              aria-label={t("panelQuickClear")}
              title={t("panelQuickClear")}
              className="btn-ghost w-11 h-11 sm:w-9 sm:h-9"
            >
              <X size={17} />
            </button>
          )}
          <button type="button" onClick={copy} disabled={!text} className="btn-primary h-11 sm:h-10 px-4 text-[15px] disabled:opacity-50">
            {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? t("panelOutputCopied") : t("panelOutputCopy")}
          </button>
        </div>
      </div>
    </div>
  );
}
