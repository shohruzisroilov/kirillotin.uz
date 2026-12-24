"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { HTML_LANG } from "@/lib/routes";
import { Locale, TranslationDict, translations } from "@/lib/translations";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: keyof TranslationDict) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function resolveRouteLocale(pathname: string | null): Locale | null {
  if (!pathname) return null;
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/ru" || pathname.startsWith("/ru/")) return "ru";
  if (pathname === "/uz-cyrl" || pathname.startsWith("/uz-cyrl/")) return "uz-cyr";
  return null;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const routeLocale = resolveRouteLocale(pathname);

  const [locale, setLocaleState] = useState<Locale>(routeLocale ?? "uz-lat");

  useEffect(() => {
    if (routeLocale) {
      setLocaleState(routeLocale);
      return;
    }
    const savedLocale = localStorage.getItem("converter-locale") as Locale | null;
    if (
      savedLocale &&
      (savedLocale === "uz-cyr" ||
        savedLocale === "uz-lat" ||
        savedLocale === "ru" ||
        savedLocale === "en")
    ) {
      setLocaleState(savedLocale);
    }
    // Nothing chosen: a visitor who came to /ru keeps reading in Russian on the other pages.
  }, [routeLocale]);

  useEffect(() => {
    document.documentElement.lang = routeLocale ? HTML_LANG[routeLocale] : "uz";
  }, [routeLocale]);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("converter-locale", newLocale);
  };

  const t = (key: keyof TranslationDict): string => {
    return translations[locale][key] || translations["uz-lat"][key] || "";
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
