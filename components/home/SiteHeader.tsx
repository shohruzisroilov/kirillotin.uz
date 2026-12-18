"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Heart, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/components/LanguageContext";
import type { Locale } from "@/lib/translations";
import { useHomeAnchors } from "@/components/home/useHomeAnchors";
import { HOME_PATH_BY_LOCALE } from "@/lib/routes";

/** Width of the converter row on the home page (header aligns to it). */
export const WIDE_CONTAINER = "max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8";

const LANGUAGES: { code: Locale; short: string; label: string }[] = [
  { code: "uz-lat", short: "Oʻz", label: "Oʻzbekcha (lotin)" },
  { code: "uz-cyr", short: "Ўз", label: "Ўзбекча (кирилл)" },
  { code: "ru", short: "Ру", label: "Русский" },
  { code: "en", short: "En", label: "English" },
];

interface SiteHeaderProps {
  onContact: () => void;
  onDonate: () => void;
  /** Match the full-width converter on the home page. */
  wide?: boolean;
}

export function SiteHeader({ onContact, onDonate, wide = false }: SiteHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useLanguage();
  const router = useRouter();
  const { isHome, anchor, pathname } = useHomeAnchors();
  const [mounted, setMounted] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const selectLanguage = (code: Locale) => {
    setLocale(code);
    setLangOpen(false);
    // Only the converter has per-language URLs; other pages just re-render.
    if (!isHome) return;
    const target = HOME_PATH_BY_LOCALE[code];
    if (pathname !== target) router.push(target);
  };

  const links: { href: string; label: string; internal?: boolean; active?: boolean; wideOnly?: boolean }[] = [
    { href: anchor("#how-it-works"), label: t("navHowItWorks"), internal: !isHome },
    { href: anchor("#harflar"), label: t("navAbout"), internal: !isHome, wideOnly: true },
    { href: anchor("#faq"), label: t("navFaq"), internal: !isHome },
    { href: "/vositalar", label: t("navTools"), internal: true, active: pathname.startsWith("/vositalar") },
    { href: "/blog", label: t("navBlog"), internal: true, active: pathname.startsWith("/blog") },
  ];

  const current = LANGUAGES.find((l) => l.code === locale) ?? LANGUAGES[0];

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b smooth-transition ${
        scrolled || menuOpen
          ? "border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md"
          : "border-transparent bg-slate-50 dark:bg-slate-950"
      }`}
    >
      <div className={`${wide ? WIDE_CONTAINER : "max-w-6xl mx-auto px-4 sm:px-6"} h-14 sm:h-16 flex items-center justify-between gap-3`}>
        <Link
          href="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center gap-2.5 rounded-lg min-w-0"
        >
          <Image src="/logo.png" alt="" width={32} height={32} priority className="w-8 h-8 object-contain flex-shrink-0" />
          <span className="font-display text-[19px] sm:text-xl font-semibold tracking-[-0.01em] text-slate-900 dark:text-slate-50 whitespace-nowrap">
            kirillotin<span className="hidden min-[380px]:inline text-slate-500 dark:text-slate-400">.uz</span>
          </span>
        </Link>

        <nav aria-label="Asosiy menyu" className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {links.map((l) =>
            l.internal ? (
              <Link
                key={l.href}
                href={l.href}
                aria-current={l.active ? "page" : undefined}
                className={`px-2.5 xl:px-3 py-2 rounded-lg whitespace-nowrap smooth-transition ${l.wideOnly ? "hidden xl:inline-block " : ""}${
                  l.active
                    ? "text-slate-900 dark:text-slate-50 bg-slate-100 dark:bg-slate-900"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-50 dark:hover:bg-slate-900"
                }`}
              >
                {l.label}
              </Link>
            ) : (
              <a key={l.href} href={l.href} className={`${l.wideOnly ? "hidden xl:inline-block " : ""}px-2.5 xl:px-3 py-2 rounded-lg whitespace-nowrap text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-50 dark:hover:bg-slate-900 smooth-transition`}>
                {l.label}
              </a>
            )
          )}
          <button type="button" onClick={onContact} className="px-2.5 xl:px-3 py-2 rounded-lg whitespace-nowrap text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-50 dark:hover:bg-slate-900 smooth-transition">
            {t("navContact")}
          </button>
        </nav>

        <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
          <button
            type="button"
            onClick={onDonate}
            className="hidden min-[360px]:inline-flex btn-ghost h-10 px-2.5 sm:px-3 text-sm"
            aria-label={t("navDonate")}
          >
            <Heart size={15} className="text-rose-600 dark:text-rose-400" />
            <span className="hidden sm:inline">{t("navDonate")}</span>
          </button>

          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label="Til / Language"
              className="btn-ghost h-10 px-2.5 text-sm"
            >
              <span className="font-semibold">{mounted ? current.short : "Oʻz"}</span>
              <ChevronDown size={13} className={`smooth-transition ${langOpen ? "rotate-180" : ""}`} />
            </button>
            {langOpen && (
              <ul
                role="listbox"
                aria-label="Til / Language"
                className="absolute right-0 mt-2 w-52 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-elevated p-1.5 z-50 animate-fade-in"
              >
                {LANGUAGES.map((l) => (
                  <li key={l.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={locale === l.code}
                      onClick={() => selectLanguage(l.code)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm text-left smooth-transition ${
                        locale === l.code
                          ? "font-semibold text-slate-900 dark:text-slate-50 bg-slate-100 dark:bg-slate-800"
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
            className="btn-ghost w-10 h-10"
          >
            <span key={mounted ? theme : "ssr"} className="theme-icon inline-flex">
              {mounted && theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Menyu"
            className="lg:hidden btn-ghost w-10 h-10"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobil menyu"
          className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-3 animate-fade-in"
        >
          <ul className="max-w-6xl mx-auto divide-y divide-slate-200 dark:divide-slate-800">
            {links.map((l) => (
              <li key={l.href}>
                {l.internal ? (
                  <Link href={l.href} onClick={() => setMenuOpen(false)} className="flex items-center h-12 font-display text-lg text-slate-900 dark:text-slate-50">
                    {l.label}
                  </Link>
                ) : (
                  <a href={l.href} onClick={() => setMenuOpen(false)} className="flex items-center h-12 font-display text-lg text-slate-900 dark:text-slate-50">
                    {l.label}
                  </a>
                )}
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onContact();
                }}
                className="w-full flex items-center h-12 font-display text-lg text-slate-900 dark:text-slate-50 text-left"
              >
                {t("navContact")}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onDonate();
                }}
                className="w-full flex items-center gap-2 h-12 font-display text-lg text-slate-900 dark:text-slate-50 text-left"
              >
                <Heart size={16} className="text-rose-600 dark:text-rose-400" />
                {t("navDonate")}
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
