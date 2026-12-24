"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Heart, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { useToast } from "@/components/ToastContext";
import { track } from "@/lib/analytics";
import { copyToClipboard } from "@/lib/utils";

const CARD_NUMBER = "9860190110799466";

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
        className={`relative w-full sm:max-w-md bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl dark:border dark:border-slate-700 animate-fade-in ${className}`}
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

export function DonateModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const { addToast } = useToast();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (await copyToClipboard(CARD_NUMBER)) {
      setCopied(true);
      addToast(t("modalDonateCopiedToast"), "success", 1800);
      setTimeout(() => setCopied(false), 2200);
    } else {
      addToast(t("toastCopyError"), "error");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} labelledBy="donate-title" className="p-6 sm:p-7">
      <button type="button" onClick={onClose} aria-label={t("modalClose")} className="btn-ghost w-11 h-11 sm:w-9 sm:h-9 absolute top-3 right-3">
        <X size={18} />
      </button>
      <Heart size={24} fill="currentColor" className="text-primary-600 dark:text-primary-400" />
      <h2 id="donate-title" className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-50">
        {t("modalDonateTitle")}
      </h2>
      <p className="mt-2 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">{t("modalDonateDesc")}</p>

      <button
        type="button"
        onClick={copy}
        className="mt-5 w-full text-left rounded-2xl p-5 on-blue bg-primary-600 text-white smooth-transition active:scale-[0.99]"
      >
        <span className="flex items-center justify-between">
          <span className="text-sm text-white/90">{t("modalDonateCardLabel")}</span>
          <span className="text-sm font-bold tracking-[0.08em]">HUMO</span>
        </span>
        <span className="mt-3 flex items-center justify-between gap-3">
          <span className="text-[clamp(1rem,5.7vw,1.35rem)] sm:text-2xl font-semibold tracking-[0.04em] tabular whitespace-nowrap">9860 1901 1079 9466</span>
          <span className="hidden sm:inline flex-shrink-0">{copied ? <Check size={17} /> : <Copy size={17} />}</span>
        </span>
        <span className="mt-4 pt-3 border-t border-white/25 flex items-end justify-between">
          <span>
            <span className="block text-sm text-white/90">{t("modalDonateCardHolderLabel")}</span>
            <span className="block text-base font-medium">Shohruz Isroilov</span>
          </span>
          <span className="text-sm text-white/90">
            {copied ? t("modalDonateCopied") : t("modalDonateCopy")}
          </span>
        </span>
      </button>

      <button type="button" onClick={copy} className="btn-primary w-full h-11 mt-4 text-base">
        {copied ? <Check size={17} /> : <Copy size={17} />}
        {copied ? t("modalDonateCopied") : t("modalDonateButton")}
      </button>
    </Dialog>
  );
}
