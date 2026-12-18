"use client";

import { useRef, useState } from "react";
import { ArrowBigUp, Check, Copy, Delete, Trash2 } from "lucide-react";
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
  const [layout, setLayout] = useState<Layout>("latin");
  const [shift, setShift] = useState(false);
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);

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

  const copy = async () => {
    if (!text) return;
    if (await copyToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
      addToast("Nusxalandi", "success", 1200);
      track("tool_copy", { tool: "klaviatura", layout });
    }
  };

  const keyCls =
    "h-12 sm:h-14 min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-display text-lg sm:text-xl text-slate-900 dark:text-slate-50 shadow-subtle hover:border-primary-300 dark:hover:border-primary-700 active:scale-95 smooth-transition";

  return (
    <div className="rounded-[20px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-tool overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2 border-b border-slate-200 dark:border-slate-800">
        <div role="radiogroup" aria-label="Klaviatura" className="inline-flex p-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800">
          {(["latin", "cyrillic"] as Layout[]).map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={layout === l}
              onClick={() => setLayout(l)}
              className={`h-10 px-4 rounded-full text-sm font-semibold smooth-transition ${
                layout === l ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50 shadow-subtle" : "text-slate-600 dark:text-slate-400"
              }`}
            >
              {l === "latin" ? "Lotin" : "Кирилл"}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setText("")} className="btn-ghost h-10 px-3 text-sm" aria-label="Tozalash">
            <Trash2 size={15} /> <span className="hidden sm:inline">Tozalash</span>
          </button>
          <button type="button" onClick={copy} className="btn-primary h-10 px-4 text-sm">
            {copied ? <Check size={15} /> : <Copy size={15} />} Nusxalash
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
        placeholder={layout === "latin" ? "Bu yerda yozing yoki pastdagi tugmalarni bosing" : "Шу ерда ёзинг ёки пастдаги тугмаларни босинг"}
        className="block w-full px-4 sm:px-5 py-4 bg-transparent text-lg leading-relaxed text-slate-900 dark:text-slate-50 placeholder:text-slate-400 resize-y outline-none"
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
                  className={`${keyCls} ${i === 0 ? "text-primary-700 dark:text-primary-300 font-semibold" : ""}`}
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
            <ArrowBigUp size={20} />
          </button>
          <button type="button" onClick={() => insert(" ")} className={keyCls} aria-label="Boʻsh joy">
            <span className="text-sm text-slate-500">boʻsh joy</span>
          </button>
          <button type="button" onClick={backspace} className={`${keyCls} inline-flex items-center justify-center`} aria-label="Oʻchirish">
            <Delete size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
