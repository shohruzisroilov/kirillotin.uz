"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeftRight,
  Check,
  ChevronDown,
  ClipboardPaste,
  Copy,
  Download,
  FileText,
  FileUp,
  Loader2,
  Lock,
  Send,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useToast } from "@/components/ToastContext";
import { useLanguage } from "@/components/LanguageContext";
import { Script, convertText, detectScript } from "@/lib/converter";
import { track } from "@/lib/analytics";
import { SITE_URL } from "@/lib/site";
import {
  copyToClipboard,
  downloadAsTextFile,
  downloadConvertedDocx,
  extractTextFromDocx,
  extractTextFromTxt,
  getFromLocalStorage,
  isValidFileSize,
  isValidFileType,
  saveToLocalStorage,
} from "@/lib/utils";

const TO_SCRIPT_KEY = "converter-to-script-v2";
const SCRIPTS: Script[] = ["cyrillic", "latin-old", "latin-new"];

const SAMPLE_TEXT =
  "Ҳар баҳорда Самарқанд боғларида ўрик гуллайди. Ёшлар янги орзулар билан йўлга чиқади, қишлоқларда эса ғалла ўрими бошланади.";

/** Letters that are awkward to type on a phone or a Russian/English layout. */
const SPECIAL_CHARS: Record<Script, string[]> = {
  cyrillic: ["Ў", "ў", "Қ", "қ", "Ғ", "ғ", "Ҳ", "ҳ"],
  "latin-old": ["Oʻ", "oʻ", "Gʻ", "gʻ", "ʼ"],
  "latin-new": ["Ö", "ö", "Ğ", "ğ", "Ş", "ş", "Ç", "ç"],
};

function isScript(v: string | null): v is Script {
  return v === "cyrillic" || v === "latin-old" || v === "latin-new";
}

/** The natural target for a source script: Cyrillic ↔ official Latin. */
function counterpartScript(s: Script): Script {
  return s === "cyrillic" ? "latin-old" : "cyrillic";
}

function countWords(str: string) {
  const matches = str.trim().match(/\S+/g);
  return matches ? matches.length : 0;
}

interface ConverterProps {
  /** Called after a successful copy or download (used for the gentle donate prompt). */
  onSuccess?: () => void;
  /**
   * Fixed starting direction for a landing page (e.g. /lotindan-kirilga).
   * The visitor's saved direction is ignored there, so the page does what
   * its title promises; auto-detection still flips it for pasted text.
   */
  preset?: { from: Script; to: Script };
}

export function Converter({ onSuccess, preset }: ConverterProps) {
  const { addToast } = useToast();
  const { t, locale } = useLanguage();

  /* A landing page keeps its own draft so it never shows the home page's text in the wrong direction. */
  const inputKey = preset ? `converter-input-${preset.from}-${preset.to}` : "converter-input";
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [fromScript, setFromScript] = useState<Script>(preset?.from ?? "cyrillic");
  const [toScript, setToScript] = useState<Script>(preset?.to ?? "latin-old");
  const [autoDetect, setAutoDetect] = useState(true);

  const [fileName, setFileName] = useState("");
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [fileBusy, setFileBusy] = useState(false);

  const [copied, setCopied] = useState(false);
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [dragging, setDragging] = useState(false);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const downloadMenuRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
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
  const dragDepth = useRef(0);

  const nf = useCallback(
    (n: number) => n.toLocaleString(locale === "en" ? "en-US" : "ru-RU"),
    [locale]
  );

  /* ── Persisted settings ─────────────────────────────────────────── */
  useEffect(() => {
    const savedIn = getFromLocalStorage(inputKey);
    const savedFrom = getFromLocalStorage("converter-from-script");
    const savedTo = getFromLocalStorage(TO_SCRIPT_KEY);
    const savedAuto = getFromLocalStorage("converter-auto-detect");
    if (savedIn) setInput(savedIn);
    if (preset) return;
    if (isScript(savedFrom)) setFromScript(savedFrom);
    if (isScript(savedTo)) setToScript(savedTo);
    if (savedAuto !== null) setAutoDetect(savedAuto === "true");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => saveToLocalStorage(inputKey, input), [input, inputKey]);
  useEffect(() => saveToLocalStorage("converter-output", output), [output]);
  /* Landing pages keep their own direction and leave the home page's choice alone. */
  useEffect(() => {
    if (!preset) saveToLocalStorage("converter-from-script", fromScript);
  }, [fromScript, preset]);
  useEffect(() => {
    if (!preset) saveToLocalStorage(TO_SCRIPT_KEY, toScript);
  }, [toScript, preset]);
  useEffect(() => {
    if (!preset) saveToLocalStorage("converter-auto-detect", String(autoDetect));
  }, [autoDetect, preset]);

  /* ── Conversion ─────────────────────────────────────────────────── */
  useEffect(() => {
    setOutput(input.trim() ? convertText(input, fromScript, toScript) : "");
  }, [input, fromScript, toScript]);

  /*
   * Apply an auto-detected source script. When the text switches between
   * Cyrillic and Latin, the target flips to the other alphabet (Cyrillic →
   * official Latin, Latin → Cyrillic); a target the user picked for the same
   * family (e.g. old Latin → new Latin) is kept.
   */
  const applyDetectedScript = useCallback(
    (text: string) => {
      const detected = detectScript(text);
      const familyChanged = (detected === "cyrillic") !== (fromScript === "cyrillic");
      setFromScript(detected);
      if (familyChanged || toScript === detected) setToScript(counterpartScript(detected));
    },
    [fromScript, toScript]
  );

  const handleInputChange = useCallback(
    (text: string) => {
      setInput(text);
      if (text.trim() && autoDetect) applyDetectedScript(text);
    },
    [autoDetect, applyDetectedScript]
  );

  const handleSelectFrom = (s: Script) => {
    setAutoDetect(false);
    setFromScript(s);
    if (toScript === s) setToScript(counterpartScript(s));
  };

  const handleSelectTo = (s: Script) => {
    setToScript(s);
    if (fromScript === s) {
      setAutoDetect(false);
      setFromScript(counterpartScript(s));
    }
  };

  const handleToggleAuto = () => {
    const next = !autoDetect;
    setAutoDetect(next);
    if (next && input.trim()) applyDetectedScript(input);
  };

  const handleSwap = () => {
    setAutoDetect(false);
    const prevFrom = fromScript;
    const prevTo = toScript;
    setFromScript(prevTo);
    setToScript(prevFrom);
    if (output.trim()) setInput(output);
  };

  const scriptLabel = useCallback(
    (s: Script) =>
      s === "cyrillic" ? t("scriptCyrillic") : s === "latin-old" ? t("scriptLatinOld") : t("scriptLatinNew"),
    [t]
  );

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
      onSuccess?.();
    } else {
      addToast(t("toastCopyError"), "error");
    }
  }, [output, addToast, t, onSuccess, fromScript, toScript]);

  /* Shares the site, never the visitor's text: that stays in the browser. */
  const handleShareTelegram = useCallback(() => {
    const url = `${SITE_URL}${window.location.pathname === "/" ? "" : window.location.pathname}`;
    const href = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(t("shareText"))}`;
    window.open(href, "_blank", "noopener,noreferrer");
    track("share_telegram", { from: fromScript, to: toScript });
  }, [t, fromScript, toScript]);

  const baseName = () => (fileName ? fileName.replace(/\.[^/.]+$/, "") : "kirillotin");

  const handleDownloadTxt = useCallback(() => {
    setDownloadOpen(false);
    if (!output.trim()) {
      addToast(t("toastNoTextToDownload"), "info");
      return;
    }
    downloadAsTextFile(output, `${baseName()}_converted.txt`);
    track("download_result", { format: "txt", from: fromScript, to: toScript });
    onSuccess?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [output, fileName, addToast, t, onSuccess, fromScript, toScript]);

  const handleDownloadDocx = useCallback(async () => {
    setDownloadOpen(false);
    if (!sourceFile || !sourceFile.name.toLowerCase().endsWith(".docx")) {
      handleDownloadTxt();
      return;
    }
    setFileBusy(true);
    try {
      await downloadConvertedDocx(
        sourceFile,
        (txt) => convertText(txt, fromScript, toScript),
        `${sourceFile.name.replace(/\.[^/.]+$/, "")}_converted.docx`
      );
      track("download_result", { format: "docx", from: fromScript, to: toScript });
      onSuccess?.();
    } catch (err) {
      addToast(err instanceof Error ? err.message : t("toastFileLoadError"), "error");
    } finally {
      setFileBusy(false);
    }
  }, [sourceFile, fromScript, toScript, addToast, t, onSuccess, handleDownloadTxt]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        handleInputChange(text);
        inputRef.current?.focus();
      }
    } catch {
      inputRef.current?.focus();
      addToast(t("panelPasteShortcut"), "info", 1800);
    }
  };

  const clearFile = () => {
    setFileName("");
    setSourceFile(null);
  };

  const handleClear = useCallback(() => {
    const snapshot = { input, fromScript, toScript, autoDetect, fileName, sourceFile };
    const hadContent = input.trim() || fileName;
    setInput("");
    setFileName("");
    setSourceFile(null);
    if (hadContent) {
      addToast(t("toastCleared"), "info", {
        duration: 5000,
        action: {
          label: t("toastUndo"),
          onClick: () => {
            setInput(snapshot.input);
            setFromScript(snapshot.fromScript);
            setToScript(snapshot.toScript);
            setAutoDetect(snapshot.autoDetect);
            setFileName(snapshot.fileName);
            setSourceFile(snapshot.sourceFile);
          },
        },
      });
    }
    inputRef.current?.focus();
  }, [input, fromScript, toScript, autoDetect, fileName, sourceFile, addToast, t]);

  const trySample = () => {
    setAutoDetect(true);
    setInput(SAMPLE_TEXT);
    applyDetectedScript(SAMPLE_TEXT);
    inputRef.current?.focus();
  };

  const insertAtCursor = (str: string) => {
    const el = inputRef.current;
    const start = el?.selectionStart ?? input.length;
    const end = el?.selectionEnd ?? input.length;
    handleInputChange(input.slice(0, start) + str + input.slice(end));
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      el.setSelectionRange(start + str.length, start + str.length);
    });
  };

  /* ── Files ──────────────────────────────────────────────────────── */
  const loadFile = async (file: File) => {
    if (!isValidFileType(file)) return addToast(t("uploaderErrFormat"), "error");
    if (!isValidFileSize(file)) return addToast(t("uploaderErrSize"), "error");
    setFileBusy(true);
    try {
      const isDocx = file.name.toLowerCase().endsWith(".docx");
      const text = isDocx ? await extractTextFromDocx(file) : await extractTextFromTxt(file);
      if (!text.trim()) {
        addToast(t("uploaderErrEmpty"), "error");
        return;
      }
      setFileName(file.name);
      setSourceFile(file);
      setInput(text);
      // A new file is a new context: always detect its alphabet.
      setAutoDetect(true);
      applyDetectedScript(text);
      addToast(t("toastFileLoaded").replace("{name}", file.name), "success", 1800);
      track("file_upload", { format: isDocx ? "docx" : "txt" });
    } catch (err) {
      addToast(err instanceof Error ? err.message : t("uploaderErrRead"), "error");
    } finally {
      setFileBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const onDragEnter = (e: React.DragEvent) => {
    if (!e.dataTransfer.types.includes("Files")) return;
    e.preventDefault();
    dragDepth.current += 1;
    setDragging(true);
  };
  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (dragDepth.current === 0) setDragging(false);
  };
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    dragDepth.current = 0;
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) loadFile(file);
  };

  /* ── Keyboard shortcuts + outside click ─────────────────────────── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDownloadOpen(false);
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      if (e.key === "k" || e.key === "K") {
        e.preventDefault();
        handleClear();
      } else if (e.key === "Enter") {
        e.preventDefault();
        handleCopy();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleClear, handleCopy]);

  useEffect(() => {
    if (!downloadOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!downloadMenuRef.current?.contains(e.target as Node)) setDownloadOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [downloadOpen]);

  const isDocx = !!sourceFile && sourceFile.name.toLowerCase().endsWith(".docx");
  const textareaClass =
    "block w-full flex-1 min-h-[180px] md:min-h-[max(360px,calc(100svh_-_17.5rem))] max-h-[80vh] [field-sizing:content] px-4 sm:px-5 py-4 bg-transparent text-[17px] sm:text-lg leading-relaxed text-slate-900 dark:text-slate-50 placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none outline-none focus-visible:outline-none";

  return (
    <div id="converter" ref={rootRef} className="scroll-mt-24">
      <section
        aria-label={t("panelInputHeader")}
        onDragEnter={onDragEnter}
        onDragOver={(e) => e.dataTransfer.types.includes("Files") && e.preventDefault()}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className="relative rounded-[20px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-tool overflow-hidden"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,.docx"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) loadFile(f);
          }}
        />

        {/* Loaded file strip */}
        {fileName && (
          <div className="flex items-center gap-3 px-4 sm:px-5 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-primary-50/70 dark:bg-primary-950/40 animate-fade-in">
            <span className="w-9 h-9 rounded-lg bg-white dark:bg-slate-900 border border-primary-200 dark:border-primary-900 text-primary-700 dark:text-primary-300 flex items-center justify-center flex-shrink-0">
              <FileText size={17} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-50 truncate">{fileName}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                {fileBusy ? (
                  <span className="inline-flex items-center gap-1">
                    <Loader2 size={11} className="animate-spin" /> {t("uploaderConverting")}
                  </span>
                ) : (
                  <>
                    {t("uploaderReady")} · {scriptLabel(fromScript)} → {scriptLabel(toScript)}
                  </>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={isDocx ? handleDownloadDocx : handleDownloadTxt}
              disabled={fileBusy}
              className="btn-primary h-10 px-3.5 text-sm flex-shrink-0"
            >
              <Download size={15} />
              <span className="hidden sm:inline">{t("uploaderDownload")}</span>
              <span className="text-[11px] font-semibold opacity-80 uppercase">{isDocx ? "docx" : "txt"}</span>
            </button>
            <button
              type="button"
              onClick={clearFile}
              aria-label={t("uploaderRemove")}
              title={t("uploaderRemove")}
              className="btn-ghost w-10 h-10 flex-shrink-0"
            >
              <X size={16} />
            </button>
          </div>
        )}

        <div className="relative grid md:grid-cols-2">
          {/* ───────── Input pane ───────── */}
          <div className="flex flex-col min-w-0 md:border-r border-slate-200 dark:border-slate-800">
            <PaneHeader className="md:pr-7">
              <ScriptTabs
                label={t("scriptFromLabel")}
                value={fromScript}
                onSelect={handleSelectFrom}
                getLabel={scriptLabel}
              />
              <button
                type="button"
                onClick={handleToggleAuto}
                aria-pressed={autoDetect}
                title={t("scriptAuto")}
                className={`flex-shrink-0 inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-xs font-semibold smooth-transition ${
                  autoDetect
                    ? "bg-primary-50 text-primary-700 dark:bg-primary-950/60 dark:text-primary-300"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                }`}
              >
                <Sparkles size={13} />
                <span className="hidden sm:inline">{t("panelAutoTag")}</span>
                <span className="sr-only sm:hidden">{t("scriptAuto")}</span>
              </button>
            </PaneHeader>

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
              {!input && (
                <div className="absolute left-4 sm:left-5 top-[3.75rem] flex flex-wrap items-center gap-2 animate-fade-in">
                  <button type="button" onClick={trySample} className="btn-secondary h-9 px-3 text-sm">
                    <Sparkles size={14} className="text-primary-600 dark:text-primary-400" />
                    {t("panelTrySample")}
                  </button>
                  <button type="button" onClick={handlePaste} className="btn-ghost h-9 px-3 text-sm">
                    <ClipboardPaste size={14} />
                    {t("panelPasteAction")}
                  </button>
                </div>
              )}
            </div>

            <PaneFooter>
              <div
                role="group"
                aria-label={t("panelSpecialChars")}
                className="flex items-center gap-1 overflow-x-auto scrollbar-none min-w-0 -ml-1"
              >
                {SPECIAL_CHARS[fromScript].map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onPointerDown={(e) => e.preventDefault()}
                    onClick={() => insertAtCursor(ch)}
                    className="flex-shrink-0 h-10 min-w-[2.5rem] sm:h-8 sm:min-w-[2rem] px-1.5 rounded-lg font-display text-[17px] sm:text-base text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 smooth-transition"
                  >
                    {ch}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={fileBusy}
                  title={t("panelUploadFile")}
                  className="btn-ghost h-10 sm:h-8 px-2.5 text-xs"
                >
                  {fileBusy ? <Loader2 size={15} className="animate-spin" /> : <FileUp size={15} />}
                  <span className="hidden lg:inline">{t("panelUploadFile")}</span>
                  <span className="sr-only lg:hidden">{t("panelUploadFile")}</span>
                </button>
                {input && (
                  <button
                    type="button"
                    onClick={handleClear}
                    title={t("panelQuickClear")}
                    aria-label={t("panelQuickClear")}
                    className="btn-ghost w-10 h-10 sm:w-8 sm:h-8"
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </PaneFooter>
          </div>

          {/* Swap: desktop (between the two headers) */}
          <SwapButton
            onClick={handleSwap}
            label={t("scriptSwap")}
            className="hidden md:inline-flex w-10 h-10 absolute left-1/2 top-[26px] -translate-x-1/2 -translate-y-1/2 z-10"
          />

          {/* ───────── Output pane ───────── */}
          <div className="flex flex-col min-w-0 border-t-4 md:border-t-0 border-slate-100 dark:border-slate-950">
            <PaneHeader className="md:pl-8">
              <ScriptTabs
                label={t("scriptToLabel")}
                value={toScript}
                onSelect={handleSelectTo}
                getLabel={scriptLabel}
              />
              {/* Swap: mobile (in the target header, next to the tabs) */}
              <SwapButton onClick={handleSwap} label={t("scriptSwap")} className="inline-flex md:hidden flex-shrink-0 w-9 h-9 shadow-none" />
            </PaneHeader>

            <div className="relative flex-1 flex flex-col">
              <textarea
                value={output}
                readOnly
                placeholder={t("panelOutputPlaceholder")}
                aria-label={t("panelOutputHeader")}
                aria-live="polite"
                className={textareaClass}
              />
            </div>

            <PaneFooter>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular truncate">
                {nf(output.length)} {t("panelCharCount")} · {nf(countWords(output))} {t("panelWordCount")}
              </span>
              <div ref={outputActionsRef} className="flex items-center gap-1.5 flex-shrink-0">
                <div className="relative" ref={downloadMenuRef}>
                  <button
                    type="button"
                    onClick={() => setDownloadOpen((o) => !o)}
                    aria-haspopup="menu"
                    aria-expanded={downloadOpen}
                    className="btn-ghost h-10 sm:h-9 px-2.5 text-sm"
                  >
                    <Download size={15} />
                    <span className="hidden sm:inline">{t("panelOutputDownload")}</span>
                    <span className="sr-only sm:hidden">{t("panelOutputDownload")}</span>
                    <ChevronDown size={13} className={`smooth-transition ${downloadOpen ? "rotate-180" : ""}`} />
                  </button>
                  {downloadOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 bottom-full mb-2 w-60 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-elevated p-1.5 z-30 animate-fade-in"
                    >
                      <MenuItem
                        onClick={handleDownloadTxt}
                        title={t("panelDownloadTxt")}
                        hint=".txt"
                      />
                      <MenuItem
                        onClick={handleDownloadDocx}
                        title={t("panelDownloadDocx")}
                        hint={isDocx ? fileName : ".docx"}
                        disabled={!isDocx}
                      />
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleShareTelegram}
                  aria-label={t("shareTelegram")}
                  title={t("shareTelegram")}
                  className="btn-ghost h-10 sm:h-9 w-10 sm:w-9 text-sm"
                >
                  <Send size={15} />
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`${fileName ? "btn-secondary" : "btn-primary"} h-10 sm:h-9 px-4 text-sm min-w-[7.5rem]`}
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? t("panelOutputCopied") : t("panelOutputCopy")}</span>
                </button>
              </div>
            </PaneFooter>
          </div>
        </div>

        {/* Drag-and-drop overlay */}
        {dragging && (
          <div className="absolute inset-2 z-20 rounded-2xl border-2 border-dashed border-primary-500 bg-white/95 dark:bg-slate-900/95 flex flex-col items-center justify-center gap-2 pointer-events-none animate-fade-in">
            <FileUp size={28} className="text-primary-600 dark:text-primary-400" />
            <p className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">{t("panelDropHere")}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{t("panelDropHint")}</p>
          </div>
        )}
      </section>

      {/* Trust + shortcuts line */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-1 text-xs text-slate-500 dark:text-slate-400">
        <p className="inline-flex items-center gap-1.5">
          <Lock size={13} className="text-slate-600 dark:text-slate-300" />
          <span>{t("trustLocal")}</span>
        </p>
        <p className="hidden md:inline-flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <kbd className="kbd">Ctrl</kbd>
            <kbd className="kbd">Enter</kbd>
            <span className="ml-0.5">{t("shortcutCopy")}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className="kbd">Ctrl</kbd>
            <kbd className="kbd">K</kbd>
            <span className="ml-0.5">{t("shortcutClear")}</span>
          </span>
        </p>
      </div>

      {/* Phones: keep Copy reachable while the result's own button is off screen. */}
      {copyBarVisible && (
        <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-md px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] animate-fade-in">
          <div className="flex items-center gap-3">
            <p className="flex-1 min-w-0 text-sm text-slate-700 dark:text-slate-300 truncate" aria-hidden>
              {output}
            </p>
            <button type="button" onClick={handleCopy} className="btn-primary h-11 px-4 text-sm flex-shrink-0">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? t("panelOutputCopied") : t("panelOutputCopy")}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Small building blocks ────────────────────────────────────────── */

function PaneHeader({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`h-[52px] flex items-center justify-between gap-2 px-2 sm:px-3 border-b border-slate-200 dark:border-slate-800 min-w-0 ${className}`}
    >
      {children}
    </div>
  );
}

function PaneFooter({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 px-2 sm:px-3 py-1.5 min-h-[52px] border-t border-slate-100 dark:border-slate-800/70 min-w-0">
      {children}
    </div>
  );
}

function ScriptTabs({
  label,
  value,
  onSelect,
  getLabel,
  tag,
}: {
  label: string;
  value: Script;
  onSelect: (s: Script) => void;
  getLabel: (s: Script) => string;
  tag?: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex items-stretch h-full overflow-x-auto scrollbar-none min-w-0">
      {SCRIPTS.map((s) => {
        const active = value === s;
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onSelect(s)}
            className={`relative flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 sm:px-3 text-sm font-semibold whitespace-nowrap smooth-transition ${
              active
                ? "text-slate-900 dark:text-slate-50"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
            }`}
          >
            {getLabel(s)}
            {active && tag && (
              <span className="text-[10px] font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-300">
                {tag}
              </span>
            )}
            <span
              aria-hidden
              className={`absolute left-2 right-2 sm:left-3 sm:right-3 -bottom-px h-[2px] rounded-full smooth-transition ${
                active ? "bg-primary-600 dark:bg-primary-400" : "bg-transparent"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}

function SwapButton({ onClick, label, className = "" }: { onClick: () => void; label: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`items-center justify-center rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-subtle hover:border-slate-300 hover:text-primary-700 dark:hover:text-primary-300 active:scale-95 smooth-transition ${className}`}
    >
      <ArrowLeftRight size={16} />
    </button>
  );
}

function MenuItem({
  onClick,
  title,
  hint,
  disabled,
}: {
  onClick: () => void;
  title: string;
  hint: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      disabled={disabled}
      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left text-sm text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-45 disabled:hover:bg-transparent smooth-transition"
    >
      <span className="font-medium">{title}</span>
      <span className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[6rem]">{hint}</span>
    </button>
  );
}
