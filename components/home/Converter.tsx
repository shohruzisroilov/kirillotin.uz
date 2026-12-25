"use client";

import { useCallback, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { FileConverter } from "@/components/home/FileConverter";
import { TextConverter } from "@/components/home/TextConverter";
import type { Script } from "@/lib/converter";

interface ConverterProps {
  /** Called after a successful copy or download (used for the gentle donate prompt). */
  onSuccess?: () => void;
  /** Fixed starting direction for a landing page (e.g. /lotindan-kirilga). */
  preset?: { from: Script; to: Script };
  /** The Word and Excel pages are about files: the file block is the page's main thing there. */
  fileFirst?: "docx" | "xlsx";
}

/**
 * Text and files are two separate jobs: text is typed, read and copied; a file
 * goes in and comes back as a file. Neither touches the other.
 */
export function Converter({ onSuccess, preset, fileFirst }: ConverterProps) {
  const { t } = useLanguage();
  const [dropped, setDropped] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const dragDepth = useRef(0);
  const [direction, setDirection] = useState<{ from: Script; to: Script }>(preset ?? { from: "cyrillic", to: "latin-old" });
  const onDirection = useCallback((from: Script, to: Script) => setDirection({ from, to }), []);

  const hasFiles = (e: React.DragEvent) => e.dataTransfer.types.includes("Files");
  /* A file can be dropped anywhere on the converter; it always lands in the file block. */
  const dropZone = {
    onDragEnter: (e: React.DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      dragDepth.current += 1;
      setDragging(true);
    },
    onDragOver: (e: React.DragEvent) => {
      if (hasFiles(e)) e.preventDefault();
    },
    onDragLeave: () => {
      dragDepth.current = Math.max(0, dragDepth.current - 1);
      if (dragDepth.current === 0) setDragging(false);
    },
    onDrop: (e: React.DragEvent) => {
      dragDepth.current = 0;
      setDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (!file) return;
      e.preventDefault();
      setDropped(file);
    },
  };

  const text = (
    <TextConverter onSuccess={onSuccess} preset={preset} onDirection={onDirection} autoFocus={!fileFirst} compact={!!fileFirst} />
  );
  const file = (
    <FileConverter onSuccess={onSuccess} direction={direction} dropped={dropped} dragging={dragging} only={fileFirst} />
  );

  if (fileFirst) {
    return (
      <div id="converter" className="scroll-mt-20" {...dropZone}>
        {file}
        <h2 className="h-section mt-14 sm:mt-16 mb-5">{t("textTitle")}</h2>
        <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">{text}</div>
      </div>
    );
  }

  return (
    <div className="border-b border-slate-200 dark:border-slate-800">
      <div
        id="converter"
        className="scroll-mt-16 sm:scroll-mt-[4.75rem] mx-auto max-w-[90rem] grid grid-cols-1 min-[1180px]:grid-cols-[minmax(0,1fr)_20rem] min-[1440px]:border-l border-slate-200 dark:border-slate-800"
        {...dropZone}
      >
        {text}
        <div className="min-w-0 p-4 sm:p-6 min-[1180px]:py-5 min-[1180px]:pl-5 border-t min-[1180px]:border-t-0 min-[1180px]:border-l border-slate-200 dark:border-slate-800">
          {file}
        </div>
      </div>
    </div>
  );
}
