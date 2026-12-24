"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/components/LanguageContext";
import { AUTHOR_TELEGRAM } from "@/lib/site";

const linkCls =
  "inline-block py-2 text-white/90 hover:text-white underline-offset-4 hover:underline smooth-transition";

export function SiteFooter({ onDonate }: { onDonate: () => void }) {
  const { t } = useLanguage();

  return (
    <footer className="on-blue mt-20 sm:mt-28 bg-primary-600 text-white text-base">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <Link href="/" aria-label="KirilLotin.uz" className="self-start lg:self-auto rounded-lg">
            <Logo />
          </Link>
          <ul className="grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap sm:gap-x-7">
            <li><Link href="/blog" className={linkCls}>{t("navBlog")}</Link></li>
            <li><Link href="/loyiha-haqida" className={linkCls}>{t("footerAbout")}</Link></li>
            <li><Link href="/savol-javoblar" className={linkCls}>{t("navFaq")}</Link></li>
            {/* The only link to the tool pages from most of the site: keep it for search engines too. */}
            <li><Link href="/vositalar" className={linkCls}>{t("navTools")}</Link></li>
            <li><Link href="/maxfiylik" className={linkCls}>{t("footerPrivacy")}</Link></li>
            <li><a href={AUTHOR_TELEGRAM} target="_blank" rel="noopener noreferrer" className={linkCls}>Telegram</a></li>
            <li><button type="button" onClick={onDonate} className={`${linkCls} text-left`}>{t("navDonate")}</button></li>
          </ul>
        </div>

        <div className="mt-6 pt-4 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-x-6 text-[15px]">
          <p className="py-2 text-white/90">
            © {new Date().getFullYear()} KirilLotin.uz. {t("footerRights")}
          </p>
          <p className="flex flex-wrap gap-x-4">
            <Link href="/" className={linkCls}>Oʻzbekcha</Link>
            <Link href="/uz-cyrl" className={linkCls}>Ўзбекча</Link>
            <Link href="/ru" className={linkCls}>Русский</Link>
            <Link href="/en" className={linkCls}>English</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
