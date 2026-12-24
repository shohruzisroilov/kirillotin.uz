"use client";

import { useCallback, useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { FileConverter } from "@/components/home/FileConverter";
import { TextConverter } from "@/components/home/TextConverter";
import type { Script } from "@/lib/converter";

interface ConverterProps {
  /** Called after a successful copy or download (used for the gentle donate prompt). */
  onSuccess?: () => void;
  /** Fixed starting direction for a landing page (e.g. /lotindan-kirilga). */
  preset?: { from: Script; to: Script };
  /** The Word page is about files: on narrow screens the file block comes first there. */
  fileFirst?: boolean;
}

/**
 * Text and files are two separate jobs, side by side: text is typed, read and
 * copied; a file goes in and comes back as a file. Neither touches the other.
 */
export function Converter({ onSuccess, preset, fileFirst = false }: ConverterProps) {
  const { t } = useLanguage();
  const [dropped, setDropped] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const dragDepth = useRef(0);
  const [direction, setDirection] = useState<{ from: Script; to: Script }>(preset ?? { from: "cyrillic", to: "latin-old" });
  const onDirection = useCallback((from: Script, to: Script) => setDirection({ from, to }), []);

  const hasFiles = (e: React.DragEvent) => e.dataTransfer.types.includes("Files");
  const onDragEnter = (e: React.DragEvent) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    dragDepth.current += 1;
    setDragging(true);
  };
  const onDragLeave = () => {
    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (dragDepth.current === 0) setDragging(false);
  };
  const onDrop = (e: React.DragEvent) => {
    dragDepth.current = 0;
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    e.preventDefault();
    setDropped(file);
  };

  return (
    <div
      id="converter"
      className="scroll-mt-16 sm:scroll-mt-[4.75rem] grid grid-cols-1 border-b border-slate-200 dark:border-slate-800 min-[1180px]:grid-cols-[minmax(0,1fr)_22rem] min-[1180px]:grid-rows-[auto_1fr]"
      onDragEnter={onDragEnter}
      onDragOver={(e) => hasFiles(e) && e.preventDefault()}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <TextConverter onSuccess={onSuccess} preset={preset} onDirection={onDirection} autoFocus={!fileFirst} />
      {/* A file can be dropped anywhere on the converter; it always lands here. */}
      <div
        className={`p-4 border-t border-slate-200 dark:border-slate-800 min-[1180px]:border-0 min-[1180px]:px-5 min-[1180px]:pt-1 min-[1180px]:col-start-2 min-[1180px]:row-start-2 ${fileFirst ? "order-first min-[1180px]:order-none" : ""}`}
      >
        <div className="relative">
          <FileConverter onSuccess={onSuccess} direction={direction} dropped={dropped} />
          {dragging && (
            <div className="absolute inset-0 z-20 rounded-2xl border-[3px] border-dashed border-primary-600 dark:border-primary-400 bg-white dark:bg-slate-900 flex flex-col items-center justify-center gap-2 px-4 text-center pointer-events-none animate-fade-in">
              <UploadCloud size={48} strokeWidth={1.75} className="text-primary-600 dark:text-primary-400" />
              <p className="text-2xl font-semibold text-slate-900 dark:text-slate-50">{t("panelDropHere")}</p>
              <p className="text-base text-slate-600 dark:text-slate-400">{t("panelDropHint")}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
