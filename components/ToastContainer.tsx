"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { useToast } from "./ToastContext";
import type { Toast } from "./ToastContext";

export function ToastContainer() {
  const { toasts, removeToast } = useToast();
  const [visible, setVisible] = useState<Toast[]>([]);
  const exitingRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    setVisible((prev) => {
      const incomingIds = new Set(toasts.map((t) => t.id));
      const merged = [...toasts];
      prev.forEach((p) => {
        if (!incomingIds.has(p.id)) {
          exitingRef.current.add(p.id);
          merged.push(p);
        }
      });
      return merged;
    });
  }, [toasts]);

  return (
    <div aria-live="polite" className="toast-stack fixed inset-x-4 bottom-4 sm:bottom-5 sm:inset-x-auto sm:right-5 sm:w-full sm:max-w-sm min-[1180px]:max-w-[19.5rem] z-50 flex flex-col gap-2 pointer-events-none">
      {visible.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          isExiting={exitingRef.current.has(toast.id)}
          onClosed={() => {
            exitingRef.current.delete(toast.id);
            setVisible((prev) => prev.filter((t) => t.id !== toast.id));
            removeToast(toast.id);
          }}
        />
      ))}
    </div>
  );
}

function ToastItem({
  toast,
  isExiting,
  onClosed,
}: {
  toast: Toast;
  isExiting: boolean;
  onClosed: () => void;
}) {
  const { t } = useLanguage();
  const [state, setState] = useState<"open" | "closed">(isExiting ? "closed" : "open");

  useEffect(() => {
    if (isExiting) setState("closed");
  }, [isExiting]);

  const stripe =
    toast.type === "success"
      ? "border-l-emerald-500"
      : toast.type === "error"
      ? "border-l-red-500"
      : "border-l-primary-600";

  return (
    <div
      data-state={state}
      onTransitionEnd={(e) => {
        if (state === "closed" && e.propertyName === "opacity") onClosed();
      }}
      className={`toast pointer-events-auto flex items-start gap-3 px-4 py-3.5 rounded-2xl text-base font-medium bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 border border-slate-200 dark:border-slate-700 border-l-[5px] ${stripe}`}
    >
      {/* The button goes under the message when the two do not fit side by side. */}
      <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
        <span className="min-w-0 leading-snug">{toast.message}</span>
        {toast.action && (
          <button
            onClick={() => {
              toast.action?.onClick();
              setState("closed");
            }}
            className="-mx-1 px-1 py-0.5 text-left text-base font-medium text-primary-700 dark:text-primary-400 underline-offset-2 hover:underline rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {toast.action.label}
          </button>
        )}
      </div>
      <button
        onClick={() => setState("closed")}
        className="flex-shrink-0 -my-2.5 -mr-2.5 w-11 h-11 flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 active:scale-90 transition-transform duration-150"
        aria-label={t("modalClose")}
      >
        <X size={18} />
      </button>
    </div>
  );
}
