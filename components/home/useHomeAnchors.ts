"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/LanguageContext";
import { HOME_PATHS, HOME_PATH_BY_LOCALE } from "@/lib/routes";

/**
 * Section links (#faq, #how-it-works …) only exist on the converter pages.
 * Elsewhere (blog, tools, 404) they must point back to the home page in the
 * reader's language.
 */
export function useHomeAnchors() {
  const pathname = usePathname() ?? "/";
  const { locale } = useLanguage();
  const isHome = HOME_PATHS.has(pathname);
  const homeHref = isHome ? pathname : HOME_PATH_BY_LOCALE[locale];
  const anchor = (hash: string) => (isHome ? hash : `${homeHref}${hash}`);
  return { isHome, homeHref, anchor, pathname };
}
