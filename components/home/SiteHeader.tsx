"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Heart, Menu, Moon, Sun, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/components/LanguageContext";
import type { Locale } from "@/lib/translations";
import { WIDE_CONTAINER } from "@/components/home/PageBand";
import { useHomeAnchors } from "@/components/home/useHomeAnchors";
import { HOME_PATH_BY_LOCALE } from "@/lib/routes";

const LANGUAGES: { code: Locale; short: string; label: string }[] = [
  { code: "uz-lat", short: "Oʻz", label: "Oʻzbekcha" },
  { code: "uz-cyr", short: "Ўз", label: "Ўзбекча" },
  { code: "ru", short: "Ру", label: "Русский" },
  { code: "en", short: "En", label: "English" },
];

interface SiteHeaderProps {
  onDonate: () => void;
  /** Match the full-width converter on the home page. */
  wide?: boolean;
}

export function SiteHeader({ onDonate, wide = false }: SiteHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useLanguage();
  const router = useRouter();
  const { isHome, homeHref, pathname } = useHomeAnchors();
  const [mounted, setMounted] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!langRef.current?.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLangOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const selectLanguage = (code: Locale) => {
    setLocale(code);
    setLangOpen(false);
    // Only the converter has per-language URLs; other pages just re-render.
    if (!isHome) return;
    const target = HOME_PATH_BY_LOCALE[code];
    if (pathname !== target) router.push(target);
  };

  const links: { href: string; label: string; active: boolean }[] = [
    { href: "/blog", label: t("navBlog"), active: pathname.startsWith("/blog") },
    { href: "/loyiha-haqida", label: t("footerAbout"), active: pathname === "/loyiha-haqida" },
    { href: "/savol-javoblar", label: t("navFaq"), active: pathname === "/savol-javoblar" },
  ];

  const current = LANGUAGES.find((l) => l.code === locale) ?? LANGUAGES[0];

  return (
    <header ref={headerRef} className="on-blue sticky top-0 z-40 w-full bg-primary-600 text-white">
      <div className={`${wide ? WIDE_CONTAINER : "max-w-6xl mx-auto px-4 sm:px-6"} h-16 sm:h-[4.75rem] flex items-center justify-between gap-3`}>
        <Link
          href={homeHref}
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex rounded-lg min-w-0 py-1.5"
          aria-label="KirilLotin.uz"
        >
          <Logo />
        </Link>

        <nav aria-label="Asosiy menyu" className="hidden lg:flex items-center gap-1 ml-auto text-base font-medium">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.active ? "page" : undefined}
              className={`px-3 py-2 rounded-xl whitespace-nowrap text-white/90 hover:text-white hover:bg-white/15 smooth-transition ${l.active ? "bg-primary-800" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
          <button
            type="button"
            onClick={onDonate}
            className="btn-on-blue hidden sm:inline-flex h-11 sm:h-9 px-3 text-[15px]"
          >
            <Heart size={15} fill="currentColor" />
            {t("navDonate")}
          </button>

          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={`Til / Language: ${mounted ? current.short : "Oʻz"}`}
              className="btn-on-blue h-11 sm:h-9 px-2.5 text-[15px]"
            >
              <span>{mounted ? current.short : "Oʻz"}</span>
              <ChevronDown size={15} className={`smooth-transition ${langOpen ? "rotate-180" : ""}`} />
            </button>
            {langOpen && (
              <ul
                role="listbox"
                aria-label="Til / Language"
                className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1.5 z-50 animate-fade-in"
              >
                {LANGUAGES.map((l) => (
                  <li key={l.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={locale === l.code}
                      onClick={() => selectLanguage(l.code)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-3 rounded-xl text-base text-left focus-visible:!outline-primary-600 smooth-transition ${
                        locale === l.code
                          ? "font-medium text-slate-900 dark:text-slate-50 bg-slate-100 dark:bg-slate-800"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      {l.label}
                      {locale === l.code && <Check size={15} className="text-primary-600 dark:text-primary-400" />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              toggleTheme({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 });
            }}
            aria-label={mounted && theme === "dark" ? t("themeToggleLight") : t("themeToggleDark")}
            title={mounted && theme === "dark" ? t("themeToggleLight") : t("themeToggleDark")}
            className="btn-on-blue w-11 h-11 sm:w-9 sm:h-9"
          >
            <span key={mounted ? theme : "ssr"} className="theme-icon inline-flex">
              {mounted && theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Menyu"
            className="lg:hidden btn-on-blue w-11 h-11 sm:w-9 sm:h-9"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobil menyu" className="lg:hidden max-h-[calc(100dvh_-_4.75rem)] overflow-y-auto border-t border-white/20 px-4 py-2 animate-fade-in">
          <ul className="max-w-6xl mx-auto text-lg font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setMenuOpen(false)} className="flex items-center h-[3.25rem]">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onDonate();
                }}
                className="w-full flex items-center gap-2 h-[3.25rem] text-left"
              >
                <Heart size={16} fill="currentColor" />
                {t("navDonate")}
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
