"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Download, FileText, Loader2, UploadCloud, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { useToast } from "@/components/ToastContext";
import { useScriptLabel } from "@/components/home/DirectionPicker";
import { track } from "@/lib/analytics";
import { type Script, convertText, detectDirection } from "@/lib/converter";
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
  onSuccess?: () => void;
  /** What is chosen for the text. The file's own script is still found by itself. */
  direction: { from: Script; to: Script };
  /** A file dropped anywhere on the converter. */
  dropped: File | null;
}

/** These messages say what to do next, so they stay long enough to read. */
const ERROR_MS = 9000;

/** Lets the browser draw the spinner before a big file keeps it busy. */
const nextPaint = () => new Promise<void>((resolve) => setTimeout(resolve, 50));

const fileSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** Choose a file, convert it, download it. */
export function FileConverter({ onSuccess, direction, dropped }: FileConverterProps) {
  const { addToast } = useToast();
  const { t } = useLanguage();
  const scriptLabel = useScriptLabel();
  const [busy, setBusy] = useState(false);
  const [chosen, setChosen] = useState<ChosenFile | null>(null);
  const [converted, setConverted] = useState<ReadyFile | null>(null);
  const pickerRef = useRef<HTMLInputElement>(null);
  const working = useRef(false);

  const { from: startFrom, to: startTo } = direction;
  const { from, to } = useMemo(
    () => detectDirection(chosen?.text ?? "", startFrom, startTo),
    [chosen, startFrom, startTo]
  );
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
    onSuccess?.();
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

  if (!chosen) {
    return (
      <section
        aria-label={t("fileTitle")}
        aria-busy={busy}
        className="relative flex flex-col items-center justify-center px-4 py-10 min-[1180px]:py-14 text-center rounded-2xl border-2 border-dashed border-primary-400 dark:border-primary-600 bg-white dark:bg-slate-900 hover:border-primary-600 dark:hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-slate-800 smooth-transition"
      >
        {picker}
        <span aria-hidden className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-600 text-white">
          {busy ? <Loader2 size={30} className="animate-spin" /> : <UploadCloud size={32} strokeWidth={2} />}
        </span>
        <h2 className="mt-4 text-xl leading-tight font-semibold text-slate-900 dark:text-slate-50 text-balance">
          {t("fileTitle")}
        </h2>
        {/* Nothing can be dragged on a phone, so it says only to tap there. */}
        <p className="mt-2 text-base text-slate-700 dark:text-slate-300 text-balance">
          <span className="[@media(pointer:coarse)]:hidden">{t("fileDragHint")}</span>
          <span className="hidden [@media(pointer:coarse)]:inline">{t("fileTapHint")}</span>
        </p>
        <p id="file-hint" className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {t("panelDropHint")}
        </p>
        {/* Covers the whole block, so it opens the file window wherever it is pressed. */}
        <button
          type="button"
          onClick={() => !busy && pickerRef.current?.click()}
          aria-disabled={busy}
          aria-label={t("panelUploadFile")}
          aria-describedby="file-hint"
          className="absolute inset-0 w-full rounded-2xl cursor-pointer"
        />
      </section>
    );
  }

  return (
    <section
      aria-label={t("fileTitle")}
      aria-busy={busy}
      className="flex flex-col gap-4 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
    >
      {picker}
      <h2 className="text-xl leading-tight font-semibold text-slate-900 dark:text-slate-50">{t("fileTitle")}</h2>

      <div className="flex items-center gap-3 p-3 rounded-xl bg-primary-50 dark:bg-slate-800">
        <FileText size={24} aria-hidden className="flex-shrink-0 text-primary-600 dark:text-primary-300" />
        <div className="flex-1 min-w-0">
          <p title={chosen.file.name} className="truncate text-base font-medium text-slate-900 dark:text-slate-50">
            {chosen.file.name}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">{fileSize(chosen.file.size)}</p>
        </div>
        <button
          type="button"
          onClick={() => !busy && reset()}
          aria-disabled={busy}
          title={t("fileRemove")}
          aria-label={t("fileRemove")}
          className="btn-ghost w-11 h-11 sm:w-9 sm:h-9 flex-shrink-0"
        >
          <X size={19} />
        </button>
      </div>

      <p className="flex flex-wrap items-center gap-2 text-base font-medium text-slate-900 dark:text-slate-50">
        {scriptLabel(from)}
        <ArrowRight size={17} aria-hidden className="text-primary-600 dark:text-primary-300" />
        {scriptLabel(to)}
      </p>

      <p role="status" className={ready ? "flex items-center gap-2 text-base text-slate-700 dark:text-slate-300" : "sr-only"}>
        {ready && (
          <>
            <Check size={18} strokeWidth={3} aria-hidden className="flex-shrink-0 text-primary-600 dark:text-primary-300" />
            {t("fileReady")}
          </>
        )}
      </p>

      {ready ? (
        <div className="flex flex-col gap-2">
          <button key="download" type="button" autoFocus onClick={download} className="btn-primary w-full h-11 px-4 text-[15px]">
            <Download size={17} />
            {t("panelOutputDownload")}
          </button>
          <button type="button" onClick={() => pickerRef.current?.click()} className="btn-ghost w-full h-11 sm:h-10 px-4 text-[15px]">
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
          className="btn-primary w-full h-11 px-4 text-[15px]"
        >
          {busy && <Loader2 size={18} className="animate-spin" />}
          {t(busy ? "fileConverting" : "fileConvert")}
        </button>
      )}
    </section>
  );
}
