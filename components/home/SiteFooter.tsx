"use client";

import Image from "next/image";
import Link from "next/link";
import { Lock } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { useHomeAnchors } from "@/components/home/useHomeAnchors";
import { toolText } from "@/components/tools/ToolLinks";
import { TOOLS } from "@/lib/tools";

export function SiteFooter({ onDonate }: { onDonate: () => void }) {
  const { t, locale } = useLanguage();
  const { anchor } = useHomeAnchors();
  const year = new Date().getFullYear();
  const linkCls =
    "inline-block py-1.5 md:py-0.5 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50 underline-offset-4 hover:underline smooth-transition";

  return (
    <footer className="mt-24 border-t border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div className="space-y-4 max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image src="/logo.png" alt="" width={28} height={28} className="w-7 h-7 object-contain" />
              <span className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                kirillotin<span className="text-slate-500 dark:text-slate-400">.uz</span>
              </span>
            </Link>
            <p className="leading-relaxed text-slate-600 dark:text-slate-400">{t("footerDesc")}</p>
            <p className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
              <Lock size={14} /> {t("footerPrivacyNote")}
            </p>
          </div>

          <FooterCol title={t("footerNavTitle")}>
            <li><Link href={anchor("#how-it-works")} className={linkCls}>{t("navHowItWorks")}</Link></li>
            <li><Link href={anchor("#features")} className={linkCls}>{t("navFeatures")}</Link></li>
            <li><Link href={anchor("#harflar")} className={linkCls}>{t("navAbout")}</Link></li>
            <li><Link href={anchor("#faq")} className={linkCls}>{t("navFaq")}</Link></li>
            <li><Link href="/blog" className={linkCls}>{t("navBlog")}</Link></li>
          </FooterCol>

          <FooterCol title={t("footerScriptsTitle")}>
            <li><Link href="/blog/uzbek-alifbosi-qoidalari" className={linkCls}>Oʻzbek lotin alifbosi</Link></li>
            <li><Link href="/blog/word-kiril-lotin-otkazish" className={linkCls}>Word (.docx) konvertor</Link></li>
            <li><Link href="/blog/apostrof-qachon-ishlatiladi" className={linkCls}>Apostrof qoidalari</Link></li>
            <li><Link href="/blog/x-va-h-farqi" className={linkCls}>X va H farqi</Link></li>
            <li><Link href="/blog/yangi-lotin-alifbosi-islohoti" className={linkCls}>{t("scriptLatinNew")} (2021)</Link></li>
          </FooterCol>

          <FooterCol title={t("navTools")}>
            {TOOLS.map((tool) => (
              <li key={tool.slug}>
                <Link href={`/${tool.slug}`} className={linkCls}>
                  {toolText(tool, "name", locale)}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title={t("footerContactTitle")}>
            <li><a href="https://t.me/Shohruz_Isroilov" target="_blank" rel="noopener noreferrer" className={linkCls}>Telegram</a></li>
            <li><a href="https://www.linkedin.com/in/shohruzisroilov/" target="_blank" rel="noopener noreferrer" className={linkCls}>LinkedIn</a></li>
            <li><button type="button" onClick={onDonate} className={`${linkCls} text-left`}>{t("navDonate")}</button></li>
            <li className="pt-2 flex flex-wrap gap-x-4">
              <Link href="/" className={linkCls}>Oʻzbekcha</Link>
              <Link href="/uz-cyrl" className={linkCls}>Ўзбекча</Link>
              <Link href="/ru" className={linkCls}>Русский</Link>
              <Link href="/en" className={linkCls}>English</Link>
            </li>
          </FooterCol>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {year} kirillotin.uz. {t("footerAllRights")}
          </p>
          <p>
            <a href="https://www.linkedin.com/in/shohruzisroilov/" target="_blank" rel="noopener noreferrer" className={linkCls}>
              Shohruz Isroilov
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow mb-4">{title}</h2>
      <ul className="space-y-1 md:space-y-2">{children}</ul>
    </div>
  );
}
