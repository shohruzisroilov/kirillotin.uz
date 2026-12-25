"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Download, Loader2, Upload, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { useToast } from "@/components/ToastContext";
import { SCRIPTS, useScriptLabel } from "@/components/home/ScriptTabs";
import { track } from "@/lib/analytics";
import { type Script, convertText, detectDirection } from "@/lib/converter";
import type { DoneKind } from "@/lib/donate";
import { EXPLAINED_FILES, FILE_KINDS, type FileKind, convertFile, fileKind, isValidFileSize, readFileText } from "@/lib/files";
import { downloadBlob } from "@/lib/utils";

interface ChosenFile {
  file: File;
  kind: FileKind;
  /** Used to detect the script. Never shown. */
  text: string;
}

interface ReadyFile {
  blob: Blob;
  name: string;
  kind: FileKind;
  from: Script;
  to: Script;
}

interface FileConverterProps {
  onSuccess?: (kind: DoneKind) => void;
  /** What is chosen for the text. The file's own script is still found by itself. */
  direction: { from: Script; to: Script };
  /** A file dropped anywhere on the converter. */
  dropped: File | null;
  /** A file is being held over the converter. */
  dragging: boolean;
  /** The Word and Excel pages name their own kind of file. The others are still accepted. */
  only?: "docx" | "xlsx";
}

/** These messages say what to do next, so they stay long enough to read. */
const ERROR_MS = 9000;

/** Lets the browser draw the spinner before a big file keeps it busy. */
const nextPaint = () => new Promise<void>((resolve) => setTimeout(resolve, 50));

const fileSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** Choose a file, convert it, download it. */
export function FileConverter({ onSuccess, direction, dropped, dragging, only }: FileConverterProps) {
  const { addToast } = useToast();
  const { t } = useLanguage();
  const scriptLabel = useScriptLabel();
  const [busy, setBusy] = useState(false);
  const [chosen, setChosen] = useState<ChosenFile | null>(null);
  const [converted, setConverted] = useState<ReadyFile | null>(null);
  /** The alphabet chosen for this file, when it differs from the text's. */
  const [wanted, setWanted] = useState<Script | null>(null);
  const pickerRef = useRef<HTMLInputElement>(null);
  const working = useRef(false);

  const { from: startFrom, to: startTo } = direction;
  const found = useMemo(
    () => detectDirection(chosen?.text ?? "", startFrom, startTo),
    [chosen, startFrom, startTo]
  );
  const from = found.from;
  const to = wanted && wanted !== from ? wanted : found.to;
  /* Another direction chosen after converting: the file has to be converted again. */
  const ready = converted && converted.from === from && converted.to === to ? converted : null;

  /** One job at a time, with the spinner drawn before a big file keeps the browser busy. */
  const run = useCallback(
    async (job: () => Promise<unknown>) => {
      if (working.current) return;
      working.current = true;
      setBusy(true);
      await nextPaint();
      try {
        await job();
      } catch {
        addToast(t("toastFileLoadError"), "error", ERROR_MS);
      } finally {
        working.current = false;
        setBusy(false);
      }
    },
    [addToast, t]
  );

  const load = useCallback(
    (file: File) => {
      const kind = fileKind(file);
      if (!kind) {
        const ending = file.name.toLowerCase().match(/\.[^.]+$/)?.[0] ?? "";
        const known = EXPLAINED_FILES.includes(ending);
        const reason = ending === ".pdf" ? "uploaderErrPdf" : known ? "uploaderErrOld" : "uploaderErrFormat";
        return addToast(t(reason), "error", ERROR_MS);
      }
      if (!isValidFileSize(file)) return addToast(t("uploaderErrSize"), "error", ERROR_MS);
      void run(async () => {
        let text: string;
        try {
          text = await readFileText(file, kind);
        } catch {
          return addToast(t("uploaderErrRead"), "error", ERROR_MS);
        }
        if (!text.trim()) return addToast(t("uploaderErrEmpty"), "error", ERROR_MS);
        track("file_upload", { format: kind });
        setConverted(null);
        setWanted(null);
        setChosen({ file, kind, text });
      });
    },
    [addToast, t, run]
  );

  const lastDropped = useRef<File | null>(null);
  useEffect(() => {
    if (!dropped || dropped === lastDropped.current) return;
    lastDropped.current = dropped;
    load(dropped);
  }, [dropped, load]);

  const reset = () => {
    setChosen(null);
    setConverted(null);
  };

  const convert = () =>
    chosen &&
    void run(async () => {
      const { file, kind } = chosen;
      const blob = await convertFile(file, kind, (s) => convertText(s, from, to));
      const name = `${file.name.replace(/\.[^/.]+$/, "")}_converted.${kind}`;
      setConverted({ blob, name, kind, from, to });
    });

  /** Saves the file and goes back to the start. The message can save it once more. */
  const download = () => {
    if (!ready) return;
    const save = () => downloadBlob(ready.blob, ready.name);
    save();
    track("download_result", { format: ready.kind, from, to });
    addToast(t("fileSaved"), "success", { duration: 6000, action: { label: t("fileAgain"), onClick: save } });
    reset();
    onSuccess?.("download");
  };

  const picker = (
    <input
      ref={pickerRef}
      type="file"
      accept={[...FILE_KINDS.map((kind) => `.${kind}`), ...EXPLAINED_FILES].join(",")}
      className="hidden"
      onChange={(e) => {
        const file = e.target.files?.[0];
        // Empty the field, so the same file can be chosen again.
        e.target.value = "";
        if (file) load(file);
      }}
    />
  );

  const title = t(only === "docx" ? "fileTitleWord" : only === "xlsx" ? "fileTitleExcel" : "fileTitle");

  if (!chosen) {
    return (
      <section
        aria-label={title}
        aria-busy={busy}
        className={`relative rounded-2xl bg-white dark:bg-slate-900 ${only ? "border border-slate-200 dark:border-slate-800 p-3 sm:p-4" : ""}`}
      >
        {picker}
        <div
          className={`group relative flex flex-col items-center justify-center px-4 text-center rounded-xl border-2 border-dashed smooth-transition ${
            only ? "py-12 sm:py-16" : "py-8 min-[1180px]:py-10"
          } ${
            dragging
              ? "border-primary-600 dark:border-primary-400 bg-primary-50 dark:bg-slate-800"
              : "border-primary-300 dark:border-primary-700 hover:border-primary-600 dark:hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-slate-800"
          }`}
        >
          <Sheets only={only} busy={busy} />
          <h2 className={`mt-5 leading-tight font-semibold text-slate-900 dark:text-slate-50 text-balance ${only ? "text-2xl sm:text-[1.75rem]" : "text-xl"}`}>
            {dragging ? t("panelDropHere") : title}
          </h2>
          {/* The button's own area is stretched over the whole block, so a press anywhere in it opens the file window. */}
          <button
            type="button"
            onClick={() => !busy && pickerRef.current?.click()}
            aria-disabled={busy}
            aria-describedby="file-hint"
            className="btn-primary !static !transform-none mt-4 h-12 sm:h-11 px-6 text-base after:absolute after:inset-0 after:rounded-xl after:content-[''] after:cursor-pointer"
          >
            <Upload size={18} />
            {t("panelUploadFile")}
          </button>
          {/* Nothing can be dragged on a phone. */}
          <p className="mt-2.5 text-[15px] text-slate-700 dark:text-slate-300 text-balance [@media(pointer:coarse)]:hidden">{t("fileDragHint")}</p>
          <p id="file-hint" className="mt-5 text-[15px] leading-snug text-slate-600 dark:text-slate-400 text-balance">
            {t(only === "docx" ? "fileHintWord" : only === "xlsx" ? "fileHintExcel" : "panelDropHint")}
            <span className="block mt-1">{t("filePrivate")}</span>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label={title}
      aria-busy={busy}
      className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 ${only ? "p-5 sm:p-10" : "p-4"}`}
    >
      {picker}
      <div className={`flex flex-col gap-5 ${only ? "mx-auto max-w-lg" : ""}`}>
        <div className="flex items-center gap-3">
          <Sheet letter={SHEET_LETTER[chosen.kind]} className="w-9 h-11 text-lg bg-primary-600 text-white" />
          <div className="flex-1 min-w-0">
            <h2 title={chosen.file.name} className="truncate text-base font-semibold text-slate-900 dark:text-slate-50">
              {chosen.file.name}
            </h2>
            <p className="text-[15px] text-slate-600 dark:text-slate-400">{fileSize(chosen.file.size)}</p>
          </div>
          <button
            type="button"
            onClick={() => !busy && reset()}
            aria-disabled={busy}
            title={t("fileRemove")}
            aria-label={t("fileRemove")}
            className="btn-ghost w-11 h-11 sm:w-10 sm:h-10 flex-shrink-0"
          >
            <X size={19} />
          </button>
        </div>

        {/* The file's own alphabet is found by itself, so only the wanted one is asked. */}
        <div role="group" aria-label={t("scriptToLabel").replace(/:$/, "")}>
          <p className="flex items-center gap-2 text-base text-slate-700 dark:text-slate-300">
            {scriptLabel(from)}
            <ArrowRight size={17} aria-hidden className="text-primary-600 dark:text-primary-300" />
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {SCRIPTS.filter((s) => s !== from).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={s === to}
                onClick={() => !busy && setWanted(s)}
                className={`btn h-11 px-2 text-base border-2 ${
                  s === to
                    ? "border-primary-600 bg-primary-50 text-primary-700 dark:border-primary-400 dark:bg-slate-800 dark:text-primary-200"
                    : "border-slate-200 text-slate-700 hover:border-primary-300 dark:border-slate-700 dark:text-slate-300 dark:hover:border-primary-600"
                }`}
              >
                {scriptLabel(s)}
              </button>
            ))}
          </div>
        </div>

        <p role="status" className={ready ? "flex items-center gap-2 text-base font-medium text-slate-900 dark:text-slate-50" : "sr-only"}>
          {ready && (
            <>
              <Check size={18} strokeWidth={3} aria-hidden className="flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
              {t("fileReady")}
            </>
          )}
        </p>

        {ready ? (
          <div className="flex flex-col gap-2">
            <button key="download" type="button" autoFocus onClick={download} className="btn-primary w-full h-12 px-4 text-base">
              <Download size={18} />
              {t("panelOutputDownload")}
            </button>
            <button type="button" onClick={() => pickerRef.current?.click()} className="btn-ghost w-full h-11 px-4 text-[15px]">
              {t("fileOther")}
            </button>
          </div>
        ) : (
          /* Not "disabled" while busy, so keyboard focus stays on it. */
          <button
            key="convert"
            type="button"
            autoFocus
            onClick={() => !busy && convert()}
            aria-disabled={busy}
            className="btn-primary w-full h-12 px-4 text-base"
          >
            {busy && <Loader2 size={18} className="animate-spin" />}
            {t(busy ? "fileConverting" : "fileConvert")}
          </button>
        )}
      </div>
    </section>
  );
}

/* ── The files it takes, drawn as sheets ──────────────────────────── */

const SHEET_LETTER: Record<FileKind, string> = { docx: "W", xlsx: "X", pptx: "P", txt: "T" };

function Sheet({ letter, className }: { letter: React.ReactNode; className: string }) {
  return (
    <span
      aria-hidden
      translate="no"
      className={`flex flex-shrink-0 items-center justify-center rounded-md font-bold [clip-path:polygon(0_0,70%_0,100%_24%,100%_100%,0_100%)] ${className}`}
    >
      {letter}
    </span>
  );
}

function Sheets({ only, busy }: { only?: "docx" | "xlsx"; busy: boolean }) {
  const spinner = <Loader2 size={26} className="animate-spin" />;
  if (only) return <Sheet letter={busy ? spinner : SHEET_LETTER[only]} className="w-[4.5rem] h-[5.5rem] text-4xl bg-primary-600 text-white" />;
  const side = "w-11 h-14 text-xl bg-primary-200 text-primary-800 dark:bg-primary-900 dark:text-primary-200 smooth-transition";
  return (
    <span aria-hidden className="flex items-end">
      <Sheet letter="X" className={`${side} -rotate-[8deg] -mr-2 group-hover:-rotate-[14deg]`} />
      <Sheet letter={busy ? spinner : "W"} className="relative z-10 w-[3.25rem] h-16 text-2xl bg-primary-600 text-white" />
      <Sheet letter="P" className={`${side} rotate-[8deg] -ml-2 group-hover:rotate-[14deg]`} />
    </span>
  );
}
