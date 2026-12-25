"use client";

import { useRef, useState } from "react";
import { ArrowBigUp, Check, Copy, Delete, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { useEarlyText } from "@/components/useEarlyText";
import { useToast } from "@/components/ToastContext";
import { track } from "@/lib/analytics";
import { copyToClipboard } from "@/lib/utils";

type Layout = "latin" | "cyrillic";

/** Keys in alphabet order, the letters a phone or a Russian layout lacks first. */
const ROWS: Record<Layout, string[][]> = {
  latin: [
    ["oʻ", "gʻ", "sh", "ch", "ng", "ʼ"],
    ["a", "b", "d", "e", "f", "g", "h", "i", "j", "k"],
    ["l", "m", "n", "o", "p", "q", "r", "s", "t", "u"],
    ["v", "x", "y", "z", ",", ".", "?", "!", "—", "«", "»"],
  ],
  cyrillic: [
    ["ў", "қ", "ғ", "ҳ", "ъ", "ь"],
    ["а", "б", "в", "г", "д", "е", "ё", "ж", "з", "и", "й"],
    ["к", "л", "м", "н", "о", "п", "р", "с", "т", "у", "ф"],
    ["х", "ц", "ч", "ш", "э", "ю", "я", ",", ".", "?", "—"],
  ],
};

function applyShift(key: string, shift: boolean): string {
  if (!shift || key.length === 0) return key;
  // Oʻ, Gʻ, Sh, Ch, Ng: only the first letter is capital.
  return key.charAt(0).toLocaleUpperCase("uz") + key.slice(1);
}

/** On-screen keyboard for the letters that are hard to type: Oʻ, Gʻ, Ў, Қ, Ғ, Ҳ. */
export function KeyboardTool() {
  const { addToast } = useToast();
  const { t } = useLanguage();
  const [layout, setLayout] = useState<Layout>("latin");
  const [shift, setShift] = useState(false);
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);
  useEarlyText(ref, setText);

  const insert = (str: string) => {
    const el = ref.current;
    const start = el?.selectionStart ?? text.length;
    const end = el?.selectionEnd ?? text.length;
    const next = text.slice(0, start) + str + text.slice(end);
    setText(next);
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      el.setSelectionRange(start + str.length, start + str.length);
    });
    if (shift) setShift(false);
  };

  const backspace = () => {
    const el = ref.current;
    const start = el?.selectionStart ?? text.length;
    const end = el?.selectionEnd ?? text.length;
    const from = start === end ? Math.max(0, start - 1) : start;
    setText(text.slice(0, from) + text.slice(end));
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      el.setSelectionRange(from, from);
    });
  };

  const clear = () => {
    const old = text;
    setText("");
    ref.current?.focus();
    addToast(t("toastCleared"), "info", { duration: 5000, action: { label: t("toastUndo"), onClick: () => setText(old) } });
  };

  const copy = async () => {
    if (!text) return;
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
      addToast(t("panelOutputCopied"), "success", 1200);
      track("tool_copy", { tool: "klaviatura", layout });
    } else {
      addToast(t("toastCopyError"), "error");
    }
  };

  const keyCls =
    "h-11 sm:h-12 min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-medium text-lg sm:text-xl text-slate-900 dark:text-slate-50 hover:border-primary-300 dark:hover:border-primary-700 active:scale-95 smooth-transition";

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2 border-b border-slate-200 dark:border-slate-800">
        <div role="radiogroup" aria-label="Klaviatura" className="inline-flex gap-1">
          {(["latin", "cyrillic"] as Layout[]).map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={layout === l}
              onClick={() => setLayout(l)}
              className={`h-11 sm:h-9 px-3.5 rounded-xl text-[15px] font-medium smooth-transition ${
                layout === l ? "bg-primary-600 text-white" : "text-slate-600 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-slate-800"
              }`}
            >
              {l === "latin" ? "Lotin" : "Kirill"}
            </button>
          ))}
        </div>
        <div className="flex w-full sm:w-auto items-center gap-1">
          <button type="button" onClick={clear} disabled={!text} className="btn-ghost h-11 sm:h-9 px-3 text-[15px] disabled:opacity-50" aria-label={t("panelQuickClear")}>
            <X size={17} /> <span className="hidden sm:inline">{t("panelQuickClear")}</span>
          </button>
          <button type="button" onClick={copy} disabled={!text} className="btn-primary flex-1 sm:flex-none h-11 sm:h-10 px-4 text-[15px] disabled:opacity-50">
            {copied ? <Check size={15} /> : <Copy size={15} />} {t("panelOutputCopy")}
          </button>
        </div>
      </div>

      <label htmlFor="kb-text" className="sr-only">
        Matn
      </label>
      <textarea
        id="kb-text"
        ref={ref}
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        spellCheck={false}
        placeholder={layout === "latin" ? "Pastdagi harflarni bosing" : "Пастдаги ҳарфларни босинг"}
        className="block w-full px-4 sm:px-5 py-4 bg-transparent text-lg leading-relaxed text-slate-900 dark:text-slate-50 placeholder:text-slate-500 dark:placeholder:text-slate-400 resize-y outline-none"
      />

      <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 p-2 sm:p-3 space-y-2">
        {ROWS[layout].map((row, i) => (
          <div key={i} className="grid gap-1.5 sm:gap-2" style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}>
            {row.map((k) => {
              const label = applyShift(k, shift);
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => insert(label)}
                  className={`${keyCls} ${i === 0 ? "!bg-primary-600 !border-primary-600 !text-white" : ""}`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        ))}
        <div className="grid grid-cols-[1fr_3fr_1fr] gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setShift((s) => !s)}
            aria-pressed={shift}
            aria-label="Katta harf"
            className={`${keyCls} inline-flex items-center justify-center ${shift ? "border-primary-500 text-primary-700 dark:text-primary-300" : ""}`}
          >
            <ArrowBigUp size={18} />
          </button>
          <button type="button" onClick={() => insert(" ")} className={keyCls} aria-label="Boʻsh joy">
            <span className="text-base font-medium">boʻsh joy</span>
          </button>
          <button type="button" onClick={backspace} className={`${keyCls} inline-flex items-center justify-center`} aria-label="Bitta harfni oʻchirish">
            <Delete size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
