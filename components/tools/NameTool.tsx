"use client";

import { useMemo, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { useEarlyText } from "@/components/useEarlyText";
import { useToast } from "@/components/ToastContext";
import { track } from "@/lib/analytics";
import { nameForms, type NameForms } from "@/lib/names";
import { copyToClipboard } from "@/lib/utils";

const FORMS: { key: keyof NameForms; label: string; hint: string }[] = [
  { key: "latin", label: "Lotincha", hint: "" },
  { key: "upper", label: "Katta harflar bilan", hint: "" },
  { key: "plain", label: "Belgisiz", hint: "email uchun" },
  { key: "cyrillic", label: "Kirillcha", hint: "" },
];

const EXAMPLE = "Ўринбоева Гулшан Ғайратовна";
const MAX_NAMES = 50;

/** Writes a full name in every common form at once, one name per line. */
export function NameTool() {
  const { addToast } = useToast();
  const { t } = useLanguage();
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  useEarlyText(inputRef, setInput);

  const names = useMemo(() => input.split("\n").map((line) => line.trim()).filter(Boolean), [input]);
  /* Nothing typed yet: an example shows what comes out, and nothing has to be deleted first. */
  const rows = useMemo(() => (names.length ? names.slice(0, MAX_NAMES) : [EXAMPLE]).map(nameForms), [names]);

  const copy = async (text: string, id: string) => {
    if (await copyToClipboard(text)) {
      setCopied(id);
      setTimeout(() => setCopied(null), 1500);
      addToast(t("panelOutputCopied"), "success", 1200);
      track("tool_copy", { tool: "ism-familiya" });
    } else {
      addToast(t("toastCopyError"), "error");
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
      <div className="panel p-4 sm:p-5">
        <label htmlFor="names-input" className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Ism va familiyangizni yozing
        </label>
        <p className="mt-1 text-base text-slate-500 dark:text-slate-400">Bir necha kishi boʻlsa, har birini yangi qatordan yozing.</p>
        <textarea
          id="names-input"
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={5}
          spellCheck={false}
          className="input-base mt-3 resize-y text-lg"
          placeholder={`Masalan: ${EXAMPLE}`}
        />
        {names.length > MAX_NAMES && (
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            Birinchi {MAX_NAMES} ta ism koʻrsatildi. Qolganlarini alohida qoʻying.
          </p>
        )}
      </div>

      <div aria-live="polite" className="space-y-3">
        {rows.map((row, r) => (
          <div key={r} className="panel divide-y divide-slate-100 dark:divide-slate-800">
            {names.length === 0 && (
              <p className="px-4 py-3 text-base text-slate-600 dark:text-slate-400">Bu misol. Ismingizni yozsangiz, oʻrniga sizniki chiqadi.</p>
            )}
            {FORMS.map((f) => {
              const id = `${r}-${f.key}`;
              return (
                <div key={f.key} className="flex items-center gap-3 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-slate-700 dark:text-slate-300">{f.label}</span>
                      {f.hint && <>, {f.hint}</>}
                    </p>
                    <p lang={f.key === "cyrillic" ? "uz-Cyrl" : "uz"} className="mt-0.5 text-xl font-medium text-slate-900 dark:text-slate-50 break-words">
                      {row[f.key]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copy(row[f.key], id)}
                    aria-label={`${f.label}: nusxa olish`}
                    className="btn-secondary h-11 sm:h-10 px-3 sm:px-4 text-[15px] flex-shrink-0"
                  >
                    {copied === id ? <Check size={16} /> : <Copy size={16} />}
                    {copied === id ? "Olindi" : "Nusxa"}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
