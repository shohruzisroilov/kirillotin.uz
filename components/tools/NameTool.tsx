"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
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

/** Writes a full name in every common form at once, one name per line. */
export function NameTool() {
  const { addToast } = useToast();
  const [input, setInput] = useState("Ўринбоева Гулшан Ғайратовна");
  const [copied, setCopied] = useState<string | null>(null);

  const rows = useMemo(
    () =>
      input
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 50)
        .map(nameForms),
    [input]
  );

  const copy = async (text: string, id: string) => {
    if (await copyToClipboard(text)) {
      setCopied(id);
      setTimeout(() => setCopied(null), 1500);
      addToast("Nusxa olindi", "success", 1200);
      track("tool_copy", { tool: "ism-familiya" });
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
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={5}
          spellCheck={false}
          className="input-base mt-3 resize-y text-lg"
          placeholder="Masalan: Каримов Ботир"
        />
      </div>

      <div aria-live="polite" className="space-y-3">
        {rows.length === 0 && (
          <p className="panel p-6 text-lg text-slate-600 dark:text-slate-400">
            Ism yozing, shu yerda chiqadi.
          </p>
        )}
        {rows.map((row, r) => (
          <div key={r} className="panel divide-y divide-slate-100 dark:divide-slate-800">
            {FORMS.map((f) => {
              const id = `${r}-${f.key}`;
              return (
                <div key={f.key} className="flex items-center gap-3 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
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
                    className="btn-ghost h-10 w-10 sm:h-9 sm:w-9 flex-shrink-0"
                  >
                    {copied === id ? <Check size={16} /> : <Copy size={16} />}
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
