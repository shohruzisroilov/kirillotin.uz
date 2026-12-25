"use client";

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeftRight, ArrowUpDown, Check, ClipboardPaste, Copy, Share2, X } from "lucide-react";
import { useToast } from "@/components/ToastContext";
import { useLanguage } from "@/components/LanguageContext";
import { ScriptTabs } from "@/components/home/ScriptTabs";
import { type Script, convertText, counterpartScript, detectDirection } from "@/lib/converter";
import { ShareModal } from "@/components/home/Modals";
import { track } from "@/lib/analytics";
import type { DoneKind } from "@/lib/donate";
import { HOME_PATH_BY_LOCALE } from "@/lib/routes";
import { SHARED_TEXT_EVENT, makeShareLink, readSharedText } from "@/lib/shareLink";
import {
  copyToClipboard,
  getFromLocalStorage,
  removeFromLocalStorage,
  saveToLocalStorage,
} from "@/lib/utils";

const TO_SCRIPT_KEY = "converter-to-script-v2";

function isScript(v: string | null): v is Script {
  return v === "cyrillic" || v === "latin-old" || v === "latin-new";
}

/** Focusing the field on a phone opens the keyboard, which hides the result. */
const hasTouchKeyboard = () => window.matchMedia("(pointer: coarse)").matches;

interface TextConverterProps {
  /** Called once for each copied text (used for the gentle donate prompt). */
  onSuccess?: (kind: DoneKind) => void;
  /**
   * Fixed starting direction for a landing page (e.g. /lotindan-kirilga).
   * The visitor's saved direction is ignored there, so the page does what
   * its title promises; auto-detection still flips it for pasted text.
   */
  preset?: { from: Script; to: Script };
  /** Tells the file block which direction is chosen. */
  onDirection?: (from: Script, to: Script) => void;
  /** Put the cursor in the field on arrival, so one can type or paste at once. */
  autoFocus?: boolean;
  /** Lower fields, for pages where the text is not the main thing. */
  compact?: boolean;
}

/** Type or paste text on one side, read and copy the result on the other. */
export function TextConverter({ onSuccess, preset, onDirection, autoFocus = false, compact = false }: TextConverterProps) {
  const { addToast } = useToast();
  const { t, locale } = useLanguage();

  /* A landing page keeps its own draft so it never shows the home page's text in the wrong direction. */
  const inputKey = preset ? `converter-input-${preset.from}-${preset.to}` : "converter-input";
  const [input, setInput] = useState("");
  const [fromScript, setFromScript] = useState<Script>(preset?.from ?? "cyrillic");
  const [toScript, setToScript] = useState<Script>(preset?.to ?? "latin-old");

  /* Deferred, so typing stays smooth while a long text is converted. */
  const deferredInput = useDeferredValue(input);
  const output = useMemo(
    () => (deferredInput.trim() ? convertText(deferredInput, fromScript, toScript) : ""),
    [deferredInput, fromScript, toScript]
  );

  const latest = useRef({ input, fromScript, toScript });
  useEffect(() => {
    latest.current = { input, fromScript, toScript };
  }, [input, fromScript, toScript]);

  const [copied, setCopied] = useState(false);
  const lastCopied = useRef("");
  const [share, setShare] = useState<{ link: string | null } | null>(null);
  const closeShare = useCallback(() => setShare(null), []);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const outputActionsRef = useRef<HTMLDivElement>(null);
  const [toolInView, setToolInView] = useState(false);
  const [actionsInView, setActionsInView] = useState(true);

  /*
   * On phones a long text pushes the result's Copy button below the fold.
   * Track whether the tool is on screen but its own Copy button is not.
   */
  useEffect(() => {
    const root = rootRef.current;
    const actions = outputActionsRef.current;
    if (!root || !actions || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === root) setToolInView(e.isIntersecting);
        else setActionsInView(e.isIntersecting);
      }
    });
    io.observe(root);
    io.observe(actions);
    return () => io.disconnect();
  }, []);

  const copyBarVisible = !!output && toolInView && !actionsInView;
  /* Lift toasts above the bar while it is shown (see ToastContainer). */
  useEffect(() => {
    if (copyBarVisible) document.body.dataset.copybar = "";
    else delete document.body.dataset.copybar;
    return () => {
      delete document.body.dataset.copybar;
    };
  }, [copyBarVisible]);

  /* One event per visit: that the converter was used, never what was typed. */
  const usedRef = useRef(false);
  useEffect(() => {
    if (!output || usedRef.current) return;
    usedRef.current = true;
    track("converter_used", { from: fromScript, to: toScript });
  }, [output, fromScript, toScript]);

  /* ── Persisted settings ─────────────────────────────────────────── */
  useEffect(() => {
    const savedIn = getFromLocalStorage(inputKey);
    const savedFrom = getFromLocalStorage("converter-from-script");
    const savedTo = getFromLocalStorage(TO_SCRIPT_KEY);
    const from = !preset && isScript(savedFrom) ? savedFrom : fromScript;
    const to = !preset && isScript(savedTo) ? savedTo : toScript;
    // Typed on a slow connection, before the scripts loaded: newer than the saved text.
    const typed = inputRef.current?.value;
    const next = typed?.trim() ? detectDirection(typed, from, to) : { from, to };
    if (typed || savedIn) setInput(typed || savedIn || "");
    setFromScript(next.from);
    setToScript(next.to);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => saveToLocalStorage(inputKey, input), [input, inputKey]);
  /* Earlier versions also stored the result and an auto-detect switch. */
  useEffect(() => {
    removeFromLocalStorage("converter-output");
    removeFromLocalStorage("converter-auto-detect");
  }, []);
  /* Landing pages keep their own direction and leave the home page's choice alone. */
  useEffect(() => {
    if (!preset) saveToLocalStorage("converter-from-script", fromScript);
  }, [fromScript, preset]);
  useEffect(() => {
    if (!preset) saveToLocalStorage(TO_SCRIPT_KEY, toScript);
  }, [toScript, preset]);

  useEffect(() => onDirection?.(fromScript, toScript), [fromScript, toScript, onDirection]);

  const applyDetectedScript = useCallback(
    (text: string) => {
      const next = detectDirection(text, fromScript, toScript);
      setFromScript(next.from);
      setToScript(next.to);
    },
    [fromScript, toScript]
  );

  const handleInputChange = useCallback(
    (text: string) => {
      setInput(text);
      if (text.trim()) applyDetectedScript(text);
    },
    [applyDetectedScript]
  );

  useEffect(() => {
    if (!autoFocus || hasTouchKeyboard() || window.location.hash) return;
    if (document.activeElement === document.body) inputRef.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  /* Ctrl+V works anywhere on the page, not only inside the field. */
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const el = e.target instanceof Element ? e.target : null;
      if (el?.closest("input, textarea, [contenteditable], [role=dialog]")) return;
      const text = e.clipboardData?.getData("text/plain");
      if (!text) return;
      e.preventDefault();
      handleInputChange(text);
      rootRef.current?.scrollIntoView({ block: "nearest" });
    };
    document.addEventListener("paste", onPaste);
    return () => document.removeEventListener("paste", onPaste);
  }, [handleInputChange]);

  const handleSelectFrom = (s: Script) => {
    track("conversion_direction_selected", { from: s, to: toScript });
    setFromScript(s);
    if (toScript === s) setToScript(counterpartScript(s));
  };

  const handleSelectTo = (s: Script) => {
    track("conversion_direction_selected", { from: fromScript, to: s });
    setToScript(s);
    if (fromScript === s) setFromScript(counterpartScript(s));
  };

  /** The result becomes the text, so swapping twice brings everything back. */
  const handleSwap = () => {
    track("conversion_direction_selected", { from: toScript, to: fromScript });
    if (output) setInput(output);
    setFromScript(toScript);
    setToScript(fromScript);
  };

  /* ── Actions ────────────────────────────────────────────────────── */
  const handleCopy = useCallback(async () => {
    if (!output.trim()) {
      addToast(t("toastNoTextToCopy"), "info");
      return;
    }
    const ok = await copyToClipboard(output);
    if (ok) {
      setCopied(true);
      addToast(t("toastCopied"), "success", 1500);
      setTimeout(() => setCopied(false), 2000);
      track("copy_result", { from: fromScript, to: toScript, chars: output.length });
      if (output !== lastCopied.current) onSuccess?.("copy");
      lastCopied.current = output;
    } else {
      addToast(t("toastCopyError"), "error");
    }
  }, [output, addToast, t, onSuccess, fromScript, toScript]);

  /** The old text is one tap away after it was deleted or replaced. */
  const offerUndo = useCallback(
    (message: string) => {
      const snapshot = latest.current;
      if (!snapshot.input.trim()) return;
      addToast(message, "info", {
        duration: 5000,
        action: {
          label: t("toastUndo"),
          onClick: () => {
            setInput(snapshot.input);
            setFromScript(snapshot.fromScript);
            setToScript(snapshot.toScript);
          },
        },
      });
    },
    [addToast, t]
  );

  /** Someone sent a link with a text in it (see lib/shareLink.ts). */
  useEffect(() => {
    const open = async () => {
      const code = window.__sharedText;
      if (!code) return;
      delete window.__sharedText;
      const shared = await readSharedText(code);
      if (!shared) return addToast(t("shareBroken"), "error");
      if (shared.text !== latest.current.input) offerUndo(t("toastReplaced"));
      setInput(shared.text);
      setFromScript(shared.from);
      setToScript(shared.to);
    };
    void open();
    window.addEventListener(SHARED_TEXT_EVENT, open);
    return () => window.removeEventListener(SHARED_TEXT_EVENT, open);
  }, [addToast, offerUndo, t]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        if (text !== input) offerUndo(t("toastReplaced"));
        handleInputChange(text);
        if (!hasTouchKeyboard()) inputRef.current?.focus();
      } else {
        addToast(t("panelPasteEmpty"), "info");
      }
    } catch {
      inputRef.current?.focus();
      addToast(t(hasTouchKeyboard() ? "panelPasteTouch" : "panelPasteShortcut"), "info", 4000);
    }
  };

  const handleClear = () => {
    offerUndo(t("toastCleared"));
    setInput("");
    track("text_cleared");
    inputRef.current?.focus();
  };

  const handleShare = async () => {
    const home = window.location.origin + HOME_PATH_BY_LOCALE[locale];
    setShare({ link: await makeShareLink(home, { text: input, from: fromScript, to: toScript }) });
  };

  /* ── Keyboard shortcut ─────────────────────────── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && rootRef.current?.contains(document.activeElement)) {
        e.preventDefault();
        handleCopy();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleCopy]);

  const textClass = "px-4 sm:px-6 py-4 text-lg sm:text-xl leading-relaxed";
  const textareaClass = `block w-full flex-1 min-h-[13rem] max-h-[80vh] [field-sizing:content] md:flex-none md:max-h-none md:[field-sizing:fixed] ${
    compact ? "md:h-[17rem]" : "md:h-[max(18rem,calc(100svh_-_var(--around-text,12rem)))]"
  } ${textClass} bg-transparent text-slate-900 dark:text-slate-50 placeholder:text-slate-600 dark:placeholder:text-slate-400 resize-none outline-none focus-visible:outline-none`;

  const swapButton = (Icon: typeof ArrowUpDown, className: string) => (
    <button
      type="button"
      onClick={handleSwap}
      title={t("directionSwap")}
      aria-label={t("directionSwap")}
      className={`btn w-11 h-11 md:w-10 md:h-10 !rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-primary-700 dark:text-primary-300 hover:border-primary-500 ${className}`}
    >
      <Icon size={18} />
    </button>
  );

  return (
    <>
      <section ref={rootRef} aria-label={t("panelInputHeader")} className="min-w-0 bg-white dark:bg-slate-900">
        <div className="relative grid md:grid-cols-2">
          {/* ───────── Input pane ───────── */}
          <div className="flex flex-col min-w-0 md:border-r border-slate-200 dark:border-slate-800">
            <PaneBar className="md:pr-9">
              <ScriptTabs label={t("scriptFromLabel")} value={fromScript} onSelect={handleSelectFrom} />
              {input && (
                <button
                  type="button"
                  onClick={handleClear}
                  title={t("panelQuickClear")}
                  aria-label={t("panelQuickClear")}
                  className="btn-ghost w-11 h-11 md:w-10 md:h-10 flex-shrink-0"
                >
                  <X size={19} />
                </button>
              )}
            </PaneBar>
            <div className="relative flex-1 flex flex-col">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder={t("panelInputPlaceholder")}
                aria-label={t("panelInputPlaceholder")}
                spellCheck={false}
                autoCapitalize="sentences"
                className={textareaClass}
              />
            </div>
            <PaneFooter>
              <button type="button" onClick={handlePaste} className="btn-secondary h-11 md:h-10 px-4 text-[15px]">
                <ClipboardPaste size={16} />
                {t("panelPasteAction")}
              </button>
            </PaneFooter>
          </div>

          {/* On a computer the swap button sits on the line between the two texts. */}
          <div className="hidden md:block absolute left-1/2 top-2 -translate-x-1/2">{swapButton(ArrowLeftRight, "")}</div>

          {/* ───────── Output pane ───────── */}
          <div className="flex flex-col min-w-0 border-t md:border-t-0 border-slate-200 dark:border-slate-800">
            <PaneBar className="md:pl-10">
              <ScriptTabs label={t("scriptToLabel")} value={toScript} onSelect={handleSelectTo} />
              {swapButton(ArrowUpDown, "md:hidden flex-shrink-0")}
            </PaneBar>
            <div className="relative flex-1 flex flex-col">
              <textarea
                value={output}
                readOnly
                placeholder={t("panelOutputPlaceholder")}
                aria-label={t("panelOutputHeader")}
                className={textareaClass}
              />
            </div>
            <PaneFooter empty={!output}>
              <div ref={outputActionsRef} className="flex items-center gap-2 flex-shrink-0">
                {output && (
                  <>
                    <button type="button" onClick={handleShare} className="btn-secondary h-11 md:h-10 px-4 text-[15px]">
                      <Share2 size={16} />
                      {t("blogShare")}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopy}
                      title="Ctrl + Enter"
                      className="btn-primary h-11 md:h-10 px-4 text-[15px] min-w-[7.75rem]"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                      <span>{copied ? t("panelOutputCopied") : t("panelOutputCopy")}</span>
                    </button>
                  </>
                )}
              </div>
            </PaneFooter>
          </div>
        </div>
      </section>

      <ShareModal open={!!share} onClose={closeShare} link={share?.link ?? null} text={output} />

      {/* Phones: keep Copy reachable while the result's own button is off screen. */}
      {copyBarVisible && (
        <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] animate-fade-in">
          <div className="flex items-center gap-3">
            <p className="flex-1 min-w-0 text-sm text-slate-700 dark:text-slate-300 truncate" aria-hidden>
              {output}
            </p>
            <button type="button" onClick={handleCopy} className="btn-primary h-11 px-4 text-[15px] flex-shrink-0">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? t("panelOutputCopied") : t("panelOutputCopy")}</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* ── Small building blocks ────────────────────────────────────────── */

function PaneBar({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <div className={`flex items-center justify-between gap-1 h-14 px-4 sm:px-6 border-b border-slate-200 dark:border-slate-800 ${className}`}>
      {children}
    </div>
  );
}

/** Keeps its height on a computer, so the texts do not jump when the buttons appear. */
function PaneFooter({ children, empty = false }: { children: React.ReactNode; empty?: boolean }) {
  return (
    <div className={`items-center justify-end gap-2 px-4 sm:px-6 py-2 min-h-[3.75rem] min-w-0 ${empty ? "hidden md:flex" : "flex"}`}>
      {children}
    </div>
  );
}
