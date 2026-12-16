"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Heart, Lightbulb, Send, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { useToast } from "@/components/ToastContext";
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
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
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
      <div className="absolute inset-0 bg-slate-950/45 animate-fade-in" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full sm:max-w-md bg-white dark:bg-slate-900 rounded-t-[24px] sm:rounded-[24px] border border-slate-200 dark:border-slate-800 shadow-elevated animate-fade-in ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

export function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const items = [
    { icon: Send, title: t("modalContactItServices"), desc: t("modalContactItDesc") },
    { icon: Lightbulb, title: t("modalContactSuggest"), desc: t("modalContactSuggestDesc") },
  ];
  return (
    <Dialog open={open} onClose={onClose} labelledBy="contact-title">
      <div className="flex items-center justify-between px-6 pt-5 pb-3">
        <h2 id="contact-title" className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
          {t("modalContactTitle")}
        </h2>
        <button type="button" onClick={onClose} aria-label={t("modalClose")} className="btn-ghost w-10 h-10 -mr-2">
          <X size={18} />
        </button>
      </div>
      <div className="px-4 pb-5 space-y-1">
        {items.map(({ icon: Icon, title, desc }) => (
          <a
            key={title}
            href="https://t.me/Shohruz_Isroilov"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 smooth-transition group"
          >
            <span className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-white dark:group-hover:bg-slate-900 text-slate-700 dark:text-slate-200 flex items-center justify-center flex-shrink-0 smooth-transition">
              <Icon size={17} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-slate-900 dark:text-slate-50">{title}</span>
              <span className="block text-sm text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">{desc}</span>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary-700 dark:text-primary-300 mt-1.5">
                @Shohruz_Isroilov <ArrowUpRight size={14} />
              </span>
            </span>
          </a>
        ))}
      </div>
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
    }
  };

  return (
    <Dialog open={open} onClose={onClose} labelledBy="donate-title" className="p-6 sm:p-7">
      <button type="button" onClick={onClose} aria-label={t("modalClose")} className="btn-ghost w-10 h-10 absolute top-3 right-3">
        <X size={18} />
      </button>
      <Heart size={22} className="text-rose-600 dark:text-rose-400" />
      <h2 id="donate-title" className="mt-3 font-display text-2xl font-semibold text-slate-900 dark:text-slate-50">
        {t("modalDonateTitle")}
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{t("modalDonateDesc")}</p>

      <button
        type="button"
        onClick={copy}
        className="mt-5 w-full text-left rounded-2xl p-5 bg-slate-900 dark:bg-slate-950 text-slate-100 border border-slate-800 hover:border-slate-600 smooth-transition active:scale-[0.99]"
      >
        <span className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-[0.14em] text-slate-400">{t("modalDonateCardLabel")}</span>
          <span className="text-xs font-bold tracking-[0.2em] text-amber-300">HUMO</span>
        </span>
        <span className="mt-3 flex items-center justify-between gap-3">
          <span className="font-mono text-xl sm:text-[22px] tracking-[0.12em] text-slate-50">9860 1901 1079 9466</span>
          {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} className="text-slate-400" />}
        </span>
        <span className="mt-4 pt-3 border-t border-white/10 flex items-end justify-between">
          <span>
            <span className="block text-[10px] uppercase tracking-[0.14em] text-slate-400">{t("modalDonateCardHolderLabel")}</span>
            <span className="block text-sm font-semibold tracking-wide uppercase">Shohruz Isroilov</span>
          </span>
          <span className={`text-xs ${copied ? "text-emerald-400" : "text-slate-400"}`}>
            {copied ? t("modalDonateCopied") : t("modalDonateCopy")}
          </span>
        </span>
      </button>

      <button type="button" onClick={copy} className="btn-primary w-full h-12 mt-4 text-[15px]">
        {copied ? <Check size={17} /> : <Copy size={17} />}
        {copied ? t("modalDonateCopied") : t("modalDonateButton")}
      </button>
    </Dialog>
  );
}
