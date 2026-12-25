"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Copy, Heart, X } from "lucide-react";
import { DonateCard } from "@/components/home/DonateCard";
import { useLanguage } from "@/components/LanguageContext";
import { useToast } from "@/components/ToastContext";
import { track } from "@/lib/analytics";
import type { DonateSource } from "@/lib/donate";
import { donors } from "@/lib/donors";
import { copyToClipboard } from "@/lib/utils";

function Dialog({
  open,
  onClose,
  labelledBy,
  children,
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: React.ReactNode;
  className?: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLElement>("button, a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      // Tab stays inside the dialog.
      const items = [...(panelRef.current?.querySelectorAll<HTMLElement>("button, a, input") ?? [])];
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement !== edge && panelRef.current?.contains(document.activeElement)) return;
      e.preventDefault();
      (e.shiftKey ? items[items.length - 1] : items[0])?.focus();
    };
    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      prev?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-slate-950/60 animate-fade-in" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full sm:max-w-md max-h-full overflow-y-auto bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl dark:border dark:border-slate-700 animate-fade-in ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

/** A link that opens the site with this text already in it. */
export function ShareModal({
  open,
  onClose,
  link,
  text,
}: {
  open: boolean;
  onClose: () => void;
  /** Null when the text is too long for a link: then the text itself is copied. */
  link: string | null;
  text: string;
}) {
  const { t } = useLanguage();
  const { addToast } = useToast();
  const [copied, setCopied] = useState(false);
  useEffect(() => setCopied(false), [open]);

  const copy = async () => {
    if (await copyToClipboard(link ?? text)) {
      setCopied(true);
      track("share_result", { kind: link ? "link" : "text" });
    } else {
      addToast(t("toastCopyError"), "error");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} labelledBy="share-title" className="p-6 sm:p-7">
      <h2 id="share-title" className="pr-10 text-2xl font-semibold text-slate-900 dark:text-slate-50">
        {t("shareTitle")}
      </h2>
      <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        {t(link ? "shareDesc" : "shareTooLong")}
      </p>
      {link && (
        <input
          readOnly
          value={link}
          aria-label={t("shareLinkLabel")}
          onFocus={(e) => e.target.select()}
          className="mt-4 block w-full h-11 px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-base text-slate-800 dark:text-slate-200 text-ellipsis"
        />
      )}
      <button type="button" onClick={copy} className="btn-primary w-full h-11 mt-3 text-base">
        {copied ? <Check size={17} /> : <Copy size={17} />}
        <span aria-live="polite">{copied ? t("panelOutputCopied") : t(link ? "shareCopyLink" : "panelOutputCopy")}</span>
      </button>
      <button type="button" onClick={onClose} aria-label={t("modalClose")} className="btn-ghost w-11 h-11 sm:w-9 sm:h-9 absolute top-4 right-4">
        <X size={18} />
      </button>
    </Dialog>
  );
}

/** Open while it has a source: the button that opened it. */
export function DonateModal({ source, onClose }: { source: DonateSource | null; onClose: () => void }) {
  const { t } = useLanguage();

  return (
    <Dialog open={!!source} onClose={onClose} labelledBy="donate-title" className="p-6 sm:p-7">
      <button type="button" onClick={onClose} aria-label={t("modalClose")} className="btn-ghost w-11 h-11 sm:w-9 sm:h-9 absolute top-3 right-3">
        <X size={18} />
      </button>
      <Heart size={24} fill="currentColor" className="text-primary-600 dark:text-primary-400" />
      <h2 id="donate-title" className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-50">
        {t("modalDonateTitle")}
      </h2>
      <p className="mt-2 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">{t("modalDonateDesc")}</p>

      {source && <DonateCard source={source} />}

      <p className="mt-4 text-base leading-snug text-slate-600 dark:text-slate-300 break-words">
        {donors.length > 0 && (
          <>
            {t("donorsTitle")}: {donors.slice(0, 3).map((donor) => donor.name).join(", ")}.{" "}
          </>
        )}
        <Link href="/minnatdorchilik" onClick={onClose} className="inline-block py-1 font-medium text-primary-700 dark:text-primary-300 underline-offset-4 hover:underline">
          {t(donors.length > 0 ? "donorsAll" : "donorsInvite")}
        </Link>
      </p>
    </Dialog>
  );
}
