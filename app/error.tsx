"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { LogoMark } from "@/components/Logo";
import { useLanguage } from "@/components/LanguageContext";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useLanguage();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <LogoMark className="mx-auto h-16 w-16 text-primary-600 dark:text-primary-400" />
        <h1 className="mt-4 h-display text-4xl sm:text-5xl">{t("errorTitle")}</h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">{t("errorText")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {/* After an update the old page asks for files that are gone: only a reload helps. */}
          <button
            type="button"
            onClick={() => (error.name === "ChunkLoadError" ? window.location.reload() : reset())}
            className="btn-primary h-11 px-4 text-[15px]"
          >
            <RotateCcw size={16} /> {t("errorRetry")}
          </button>
          <Link href="/" className="btn-secondary h-11 px-4 text-[15px]">
            {t("navHome")}
          </Link>
        </div>
      </div>
    </main>
  );
}
