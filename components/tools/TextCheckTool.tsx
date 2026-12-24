"use client";

import { useMemo, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { useEarlyText } from "@/components/useEarlyText";
import { useToast } from "@/components/ToastContext";
import { track } from "@/lib/analytics";
import { checkText, type IssueKind } from "@/lib/textCheck";
import { copyToClipboard } from "@/lib/utils";

const KIND_LABEL: Record<IssueKind, { title: string; hint: string }> = {
  mixed: {
    title: "Aralash harflar",
    hint: "Bitta soʻzda kirill va lotin harflari aralashib qolgan. Koʻzga bilinmaydi.",
  },
  okina: { title: "Oʻ va Gʻ belgisi", hint: "Oʻ va Gʻ da shu belgi yoziladi: ʻ" },
  tutuq: { title: "Tutuq belgisi", hint: "Maʼno, sanʼat kabi soʻzlarda shu belgi yoziladi: ʼ" },
  spaces: { title: "Ortiqcha boʻsh joy", hint: "Soʻzlar orasida bittadan koʻp boʻsh joy qolgan." },
};

/** How many finds of one kind are listed. */
const SHOWN = 12;

const SAMPLE = "Тoшкентда o'qituvchilar ma'naviyat haqida  gapirishdi. Bog'da g`alaba bayrami bo'ldi.";

/** Finds look-alike letters and wrong apostrophes, and fixes them in one click. */
export function TextCheckTool() {
  const { addToast } = useToast();
  const { t } = useLanguage();
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  useEarlyText(inputRef, setText);
  const result = useMemo(() => checkText(text), [text]);
  const total = result.issues.length;

  const copyFixed = async () => {
    if (await copyToClipboard(result.fixed)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
      addToast(t("toastCopied"), "success", 1500);
      track("tool_copy", { tool: "matn-tekshirish", issues: total });
    } else {
      addToast(t("toastCopyError"), "error");
    }
  };

  const applyFix = () => {
    setText(result.fixed);
    track("tool_fix", { tool: "matn-tekshirish", issues: total });
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="panel overflow-hidden flex flex-col">
        <div className="flex items-center justify-between gap-2 px-4 py-2 min-h-[3.75rem] sm:min-h-14 border-b border-slate-200 dark:border-slate-800">
          <label htmlFor="check-text" className="text-lg font-semibold text-slate-900 dark:text-slate-50">
            Matningiz
          </label>
          {/* Only while the field is empty, so the example never replaces the visitor's text. */}
          {!text && (
            <button type="button" onClick={() => setText(SAMPLE)} className="btn-ghost h-11 sm:h-9 px-3 text-[15px]">
              Misol koʻrsatish
            </button>
          )}
        </div>
        <textarea
          id="check-text"
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          spellCheck={false}
          placeholder="Matnni shu yerga yozing yoki qoʻying"
          className="block w-full flex-1 px-4 sm:px-5 py-4 bg-transparent text-lg leading-relaxed text-slate-900 dark:text-slate-50 placeholder:text-slate-500 dark:placeholder:text-slate-400 resize-y outline-none min-h-[220px]"
        />
      </div>

      <div aria-live="polite" className="panel p-4 sm:p-5">
        {!text.trim() ? (
          <p className="text-lg text-slate-600 dark:text-slate-400">Topilgan xatolar shu yerda chiqadi.</p>
        ) : total === 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 text-lg font-medium text-slate-900 dark:text-slate-50">
              <Check size={18} className="text-primary-600 dark:text-primary-400" /> Xato topilmadi.
            </p>
            <button type="button" onClick={copyFixed} className="btn-primary h-11 sm:h-10 px-4 text-[15px]">
              {copied ? <Check size={15} /> : <Copy size={15} />} Nusxa olish
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xl font-semibold text-slate-900 dark:text-slate-50">{total} ta xato topildi</p>
              <div className="flex flex-wrap grow sm:grow-0 gap-2">
                <button type="button" onClick={applyFix} className="btn-secondary grow sm:grow-0 whitespace-nowrap h-11 sm:h-9 px-3.5 text-[15px]">
                  Hammasini tuzatish
                </button>
                <button type="button" onClick={copyFixed} className="btn-primary grow sm:grow-0 whitespace-nowrap h-11 sm:h-10 px-4 text-[15px]">
                  {copied ? <Check size={15} /> : <Copy size={15} />} Nusxa olish
                </button>
              </div>
            </div>
            <ul className="mt-4 space-y-4">
              {(Object.keys(KIND_LABEL) as IssueKind[])
                .filter((k) => result.counts[k] > 0)
                .map((k) => (
                  <li key={k}>
                    <p className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                      {KIND_LABEL[k].title}: {result.counts[k]}
                    </p>
                    <p className="text-base text-slate-600 dark:text-slate-400">{KIND_LABEL[k].hint}</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {result.issues
                        .filter((i) => i.kind === k)
                        .slice(0, SHOWN)
                        .map((i) => (
                          <li key={`${i.index}-${k}`} className="rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-base">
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
                                <span className="font-medium text-slate-900 dark:text-slate-50">{i.after}</span>
                              </>
                            )}
                          </li>
                        ))}
                      {result.counts[k] > SHOWN && (
                        <li className="px-1 py-1.5 text-base text-slate-600 dark:text-slate-400">va yana {result.counts[k] - SHOWN} ta</li>
                      )}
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
