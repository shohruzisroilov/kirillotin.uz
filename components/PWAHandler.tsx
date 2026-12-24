"use client";

import { useEffect, useState } from "react";
import { WifiOff, X } from "lucide-react";
import { LogoMark } from "./Logo";
import { useLanguage } from "./LanguageContext";
import { useToast } from "./ToastContext";
import { DONE_EVENT } from "./home/useDonatePrompt";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

/** Clears what an earlier visit left behind on the local site. */
async function removeServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const registration = await navigator.serviceWorker.getRegistration();
  if (registration?.active?.scriptURL.endsWith("/sw.js")) await registration.unregister();
  for (const name of await caches.keys()) if (name.startsWith("kirillotin-")) await caches.delete(name);
}

/**
 * The code that opens Word files loads only when a file is chosen. Loading it
 * once in the background lets the worker keep it for when there is no internet.
 */
async function keepWordFilesOffline() {
  if (!navigator.serviceWorker.controller) {
    await new Promise((resolve) => navigator.serviceWorker.addEventListener("controllerchange", resolve, { once: true }));
  }
  await import("jszip");
}

export function PWAHandler() {
  const { t } = useLanguage();
  const { addToast } = useToast();
  const [isOffline, setIsOffline] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);

  useEffect(() => {
    // 1. Initial network status check
    if (typeof window !== "undefined") {
      setIsOffline(!navigator.onLine);
    }

    // 2. Service Worker registration
    if (process.env.NODE_ENV !== "production") {
      // File names never change in development, so the cache would keep showing old code.
      void removeServiceWorker();
    } else if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then(keepWordFilesOffline)
        .catch((error) => {
          console.warn("ServiceWorker registration failed:", error);
        });
    }

    // 3. Online/Offline Event Listeners
    const handleOnline = () => {
      setIsOffline(false);
      addToast(t("onlineToast"), "success", 4000);
    };

    const handleOffline = () => {
      setIsOffline(true);
      addToast(t("offlineToast"), "info", 5000);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // 4. PWA Installation Prompt Listener
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    // Suggested only after the visitor has got a result, never on arrival.
    const handleDone = () => {
      if (!sessionStorage.getItem("pwa-install-dismissed")) setShowInstallBanner(true);
    };
    window.addEventListener(DONE_EVENT, handleDone);

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener(DONE_EVENT, handleDone);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, [addToast, t]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    setShowInstallBanner(false);
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      addToast(t("pwaInstalled"), "success");
    }
    setDeferredPrompt(null);
  };

  const handleDismissBanner = () => {
    setShowInstallBanner(false);
    sessionStorage.setItem("pwa-install-dismissed", "true");
  };

  return (
    <>
      {/* Offline Status Badge */}
      {isOffline && (
        <div className="fixed bottom-4 left-4 z-30 flex items-center gap-2 px-4 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full text-sm font-medium">
          <WifiOff className="w-4 h-4" />
          <span>{t("pwaBadgeOffline")}</span>
        </div>
      )}

      {/* PWA Installation Banner */}
      {showInstallBanner && deferredPrompt && (
        <div className="install-banner fixed inset-x-3 bottom-3 sm:right-auto sm:left-5 sm:bottom-5 sm:w-[26rem] z-30 flex items-center gap-3 p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700">
          <span aria-hidden className="w-10 h-10 rounded-xl bg-primary-600 text-white hidden min-[360px]:flex items-center justify-center flex-shrink-0">
            <LogoMark className="w-9 h-9" />
          </span>
          <p className="min-w-0 flex-1 text-[15px] font-medium leading-snug text-slate-900 dark:text-slate-50">{t("pwaInstallTitle")}</p>
          <button type="button" onClick={handleInstallClick} className="btn-primary h-11 sm:h-10 px-4 text-[15px] flex-shrink-0">
            {t("pwaInstallBtn")}
          </button>
          <button
            type="button"
            onClick={handleDismissBanner}
            className="btn-ghost w-11 h-11 sm:w-9 sm:h-9 -ml-1 -mr-1 flex-shrink-0"
            aria-label={t("pwaInstallDismiss")}
          >
            <X size={17} />
          </button>
        </div>
      )}
    </>
  );
}
