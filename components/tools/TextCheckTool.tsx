"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Wand2 } from "lucide-react";
import { useToast } from "@/components/ToastContext";
import { track } from "@/lib/analytics";
import { checkText, type IssueKind } from "@/lib/textCheck";
import { copyToClipboard } from "@/lib/utils";

const KIND_LABEL: Record<IssueKind, { title: string; hint: string }> = {
  mixed: {
    title: "Aralash harflar",
    hint: "Soʻz ichida kirill va lotin harflari aralashgan (koʻzga bir xil koʻrinadi, lekin qidiruv va imlo tekshiruvi topmaydi).",
  },
  okina: { title: "Oʻ va Gʻ belgisi", hint: "Oʻ, Gʻ da ' ` ’ oʻrniga ʻ yoziladi." },
  tutuq: { title: "Tutuq belgisi", hint: "Harflar orasidagi ' oʻrniga ʼ yoziladi: maʼno, sanʼat." },
  spaces: { title: "Ortiqcha boʻsh joy", hint: "Soʻzlar orasida ikki va undan koʻp boʻsh joy." },
};

const SAMPLE = "Тoшкентда o'qituvchilar ma'naviyat haqida  gapirishdi. Bog'da g`alaba bayrami bo'ldi.";

/** Finds look-alike letters and wrong apostrophes, and fixes them in one click. */
export function TextCheckTool() {
  const { addToast } = useToast();
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const result = useMemo(() => checkText(text), [text]);
  const total = result.issues.length;

  const copyFixed = async () => {
    if (await copyToClipboard(result.fixed)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
      addToast("Tuzatilgan matn nusxalandi", "success", 1500);
      track("tool_copy", { tool: "matn-tekshirish", issues: total });
    }
  };

  const applyFix = () => {
    setText(result.fixed);
    track("tool_fix", { tool: "matn-tekshirish", issues: total });
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-[20px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-tool overflow-hidden flex flex-col">
        <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-slate-200 dark:border-slate-800">
          <label htmlFor="check-text" className="text-sm font-semibold text-slate-900 dark:text-slate-50">
            Tekshiriladigan matn
          </label>
          <button type="button" onClick={() => setText(SAMPLE)} className="btn-ghost h-10 px-3 text-sm">
            Namuna
          </button>
        </div>
        <textarea
          id="check-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          spellCheck={false}
          placeholder="Matnni shu yerga qoʻying — kirill yoki lotinda"
          className="block w-full flex-1 px-4 sm:px-5 py-4 bg-transparent text-lg leading-relaxed text-slate-900 dark:text-slate-50 placeholder:text-slate-400 resize-y outline-none min-h-[220px]"
        />
      </div>

      <div aria-live="polite" className="rounded-[20px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        {!text.trim() ? (
          <p className="text-slate-500 dark:text-slate-400">Matn qoʻyilgach, topilgan xatolar shu yerda koʻrinadi.</p>
        ) : total === 0 ? (
          <p className="inline-flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-50">
            <Check size={18} className="text-primary-600 dark:text-primary-400" /> Aralash harf va notoʻgʻri belgi topilmadi.
          </p>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">{total} ta tuzatish</p>
              <div className="flex gap-2">
                <button type="button" onClick={applyFix} className="btn-secondary h-10 px-3.5 text-sm">
                  <Wand2 size={15} /> Hammasini tuzatish
                </button>
                <button type="button" onClick={copyFixed} className="btn-primary h-10 px-3.5 text-sm">
                  {copied ? <Check size={15} /> : <Copy size={15} />} Nusxalash
                </button>
              </div>
            </div>
            <ul className="mt-4 space-y-4">
              {(Object.keys(KIND_LABEL) as IssueKind[])
                .filter((k) => result.counts[k] > 0)
                .map((k) => (
                  <li key={k}>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                      {KIND_LABEL[k].title} · {result.counts[k]}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{KIND_LABEL[k].hint}</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {result.issues
                        .filter((i) => i.kind === k)
                        .slice(0, 12)
                        .map((i) => (
                          <li key={`${i.index}-${k}`} className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-sm">
                            {k === "spaces" ? (
                              <span className="text-slate-600 dark:text-slate-300">{i.before.length} ta boʻsh joy → 1</span>
                            ) : k === "mixed" ? (
                              /* Look-alike letters are invisible, so mark the ones from the other alphabet. */
                              <span className="text-slate-900 dark:text-slate-50">
                                {[...i.before].map((ch, n) =>
                                  ch !== [...i.after][n] ? (
                                    <mark
                                      key={n}
                                      title="Boshqa alifbodagi harf"
                                      className="rounded bg-amber-200 dark:bg-amber-700/60 text-inherit px-0.5"
                                    >
                                      {ch}
                                    </mark>
                                  ) : (
                                    <span key={n}>{ch}</span>
                                  )
                                )}
                              </span>
                            ) : (
                              <>
                                <span className="line-through decoration-slate-400 text-slate-500">{i.before}</span>
                                {" → "}
                                <span className="font-semibold text-slate-900 dark:text-slate-50">{i.after}</span>
                              </>
                            )}
                          </li>
                        ))}
                    </ul>
                  </li>
                ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
