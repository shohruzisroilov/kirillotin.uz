"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Copy } from "lucide-react";
import { convertText, detectScript, type Script } from "@/lib/converter";
import { copyToClipboard, saveToLocalStorage } from "@/lib/utils";
import { useLanguage } from "@/components/LanguageContext";
import { useEarlyText } from "@/components/useEarlyText";
import { useToast } from "@/components/ToastContext";
import { useHomeAnchors } from "@/components/home/useHomeAnchors";

const target = (s: Script): Script => (s === "cyrillic" ? "latin-old" : "cyrillic");

/**
 * A small converter for readers who came to a guide with one sentence to
 * fix. The text can be carried over to the full converter.
 */
export function QuickConvert() {
  const { t } = useLanguage();
  const { addToast } = useToast();
  const { homeHref } = useHomeAnchors();
  const router = useRouter();
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  useEarlyText(inputRef, setInput);

  const from = useMemo(() => detectScript(input), [input]);
  const to = target(from);
  const output = useMemo(() => (input.trim() ? convertText(input, from, to) : ""), [input, from, to]);

  const scriptName: Record<Script, string> = {
    cyrillic: t("scriptCyrillic"),
    "latin-old": t("scriptLatinOld"),
    "latin-new": t("scriptLatinNew"),
  };

  const copy = async () => {
    if (!output) return;
    if (await copyToClipboard(output)) {
      setCopied(true);
      addToast(t("toastCopied"), "success", 1500);
      setTimeout(() => setCopied(false), 1800);
    } else {
      addToast(t("toastCopyError"), "error");
    }
  };

  const openFull = () => {
    if (input.trim()) {
      saveToLocalStorage("converter-input", input);
      saveToLocalStorage("converter-from-script", from);
      saveToLocalStorage("converter-to-script-v2", to);
    }
    router.push(`${homeHref}#converter`);
  };

  return (
    <section
      aria-labelledby="quick-convert-title"
      className="panel overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 pt-5">
        <div>
          <h2 id="quick-convert-title" className="text-2xl font-bold tracking-[-0.02em] text-slate-900 dark:text-slate-50">
            {t("quickTitle")}
          </h2>
          <p className="mt-1 text-base text-slate-600 dark:text-slate-400">{t("quickHint")}</p>
        </div>
        <p className="inline-flex items-center gap-2 text-base font-medium text-slate-600 dark:text-slate-400" aria-live="polite">
          {output && (
            <>
              <span>{scriptName[from]}</span>
              <ArrowRight size={16} aria-hidden />
              <span className="text-primary-700 dark:text-primary-300">{scriptName[to]}</span>
            </>
          )}
        </p>
      </div>

      <div className="mt-4 grid md:grid-cols-2 border-t border-slate-200 dark:border-slate-800">
        <label className="block">
          <span className="sr-only">{t("quickPlaceholder")}</span>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t("quickPlaceholder")}
            rows={4}
            spellCheck={false}
            className="block w-full h-full min-h-[8rem] resize-y bg-transparent px-5 sm:px-6 py-4 text-lg leading-relaxed text-slate-900 dark:text-slate-50 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus-visible:bg-slate-50 dark:focus-visible:bg-slate-950/40"
          />
        </label>
        <div className="relative border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/30">
          <p className="sr-only">{t("quickResult")}</p>
          <output
            aria-live="polite"
            className="block min-h-[8rem] px-5 sm:px-6 py-4 pb-14 text-lg leading-relaxed whitespace-pre-wrap break-words text-slate-900 dark:text-slate-50"
          >
            {output || <span className="text-slate-500 dark:text-slate-400">{t("quickResult")}</span>}
          </output>
          <div className="absolute right-3 bottom-3 flex gap-2">
            <button
              type="button"
              onClick={copy}
              disabled={!output}
              className="btn-secondary h-11 sm:h-10 px-4 text-[15px] disabled:opacity-50 disabled:pointer-events-none"
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? t("panelOutputCopied") : t("panelOutputCopy")}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 px-5 sm:px-6 py-4 border-t border-slate-200 dark:border-slate-800">
        <button type="button" onClick={openFull} className="btn-primary h-11 sm:h-10 px-4 text-[15px]">
          {t("quickOpenFull")}
        </button>
      </div>
    </section>
  );
}
