"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/LanguageContext";
import { HOME_PATHS, HOME_PATH_BY_LOCALE } from "@/lib/routes";

/** Links from other pages (blog, 404) lead to the home page in the reader's language. */
export function useHomeAnchors() {
  const pathname = usePathname() ?? "/";
  const { locale } = useLanguage();
  const isHome = HOME_PATHS.has(pathname);
  const homeHref = isHome ? pathname : HOME_PATH_BY_LOCALE[locale];
  return { isHome, homeHref, pathname };
}
