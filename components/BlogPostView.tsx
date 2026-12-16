"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Sparkles, ArrowRight, Share2, Check, User, ExternalLink } from "lucide-react";
import type { Post } from "@/lib/posts";
import { Script } from "@/lib/converter";
import { useLanguage } from "@/components/LanguageContext";
import { targetScriptFromLocale } from "@/lib/blogTransliteration";
import { convertText } from "@/lib/converter";
import { AUTHOR_GITHUB, AUTHOR_LINKEDIN, AUTHOR_NAME, AUTHOR_TELEGRAM } from "@/lib/site";

export type PostMetadata = Omit<Post, "content">;

interface BlogPostViewProps {
  post: PostMetadata;
  related: PostMetadata[];
  /** The post body pre-rendered in each script. */
  bodies: Record<Script, React.ReactNode>;
}

export function BlogPostView({ post, related, bodies }: BlogPostViewProps) {
  const { locale, t } = useLanguage();
  const defaultScript = targetScriptFromLocale(locale);
  const [manualScript, setManualScript] = useState<Script | null>(null);
  const [copied, setCopied] = useState(false);

  // Active script: user manual selection has priority, otherwise site locale
  const activeScript: Script = manualScript ?? defaultScript;

  // Transliterate post metadata
  const currentTitle =
    activeScript === "cyrillic"
      ? post.title
      : convertText(post.title, "cyrillic", activeScript);

  const currentDesc =
    activeScript === "cyrillic"
      ? post.description
      : convertText(post.description, "cyrillic", activeScript);

  // Transliterate JSX content
  const renderedContent = bodies[activeScript];

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
        
        {/* Navigation Breadcrumb */}
        <nav className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 mb-6 sm:mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
            >
              <ArrowLeft size={13} />
              <span>{t("blogBackToHome")}</span>
            </Link>
            <span className="text-slate-300 dark:text-slate-700">/</span>
            <Link
              href="/blog"
              className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
            >
              {t("navBlog")}
            </Link>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold transition-colors"
            title="Havoladan nusxa olish"
          >
            {copied ? <Check size={12} className="text-emerald-500" /> : <Share2 size={12} />}
            <span>{copied ? "Nusxalandi" : "Ulashish"}</span>
          </button>
        </nav>

        {/* Article Container */}
        <article className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-card">
          
          {/* Header */}
          <header className="border-b border-slate-100 dark:border-slate-800 pb-6 mb-8">
            
            {/* Script Switcher Bar (Interactive) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 p-2 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5 px-2">
                <Sparkles size={14} className="text-primary-500" />
                <span>{t("blogScriptToggle")}</span>
              </span>

              <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto scrollbar-none">
                <button
                  type="button"
                  onClick={() => setManualScript("latin-old")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    activeScript === "latin-old"
                      ? "bg-primary-600 text-white shadow-subtle"
                      : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black ${
                    activeScript === "latin-old" ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                  }`}>
                    Oʻ
                  </span>
                  <span>{t("scriptLatinOld")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setManualScript("cyrillic")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    activeScript === "cyrillic"
                      ? "bg-primary-600 text-white shadow-subtle"
                      : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black ${
                    activeScript === "cyrillic" ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                  }`}>
                    К
                  </span>
                  <span>{t("scriptCyrillic")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setManualScript("latin-new")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    activeScript === "latin-new"
                      ? "bg-primary-600 text-white shadow-subtle"
                      : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black ${
                    activeScript === "latin-new" ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                  }`}>
                    A
                  </span>
                  <span>{t("scriptLatinNew")}</span>
                </button>
              </div>
            </div>

            {/* Meta (Date, Reading Time & Author) */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-3 font-medium">
              <a
                href={AUTHOR_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                <User size={13} className="text-primary-500" />
                <span>{AUTHOR_NAME}</span>
              </a>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar size={13} />
                <time dateTime={post.date}>{post.date}</time>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock size={13} />
                <span>{post.readingMinutes} {t("blogReadTime")}</span>
              </span>
            </div>

            {/* Title */}
            <h1 className="h-display text-[1.9rem] sm:text-4xl md:text-[2.75rem] leading-[1.1] mb-4">
              {currentTitle}
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              {currentDesc}
            </p>
          </header>

          {/* Body Content */}
          <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-display prose-headings:font-semibold prose-headings:text-slate-900 dark:prose-headings:text-slate-50 prose-h2:text-xl prose-h2:sm:text-2xl prose-h2:mt-8 prose-h2:mb-3 prose-h3:text-lg prose-h3:mt-6 prose-h3:mb-2 prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-p:leading-relaxed prose-li:text-slate-700 dark:prose-li:text-slate-300 prose-strong:text-slate-900 dark:prose-strong:text-white prose-a:text-primary-600 dark:prose-a:text-primary-400 hover:prose-a:underline prose-code:text-primary-700 dark:prose-code:text-primary-300 prose-code:bg-primary-50 dark:prose-code:bg-primary-950/40 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-lg prose-code:font-mono prose-code:before:content-none prose-code:after:content-none">
            {renderedContent}
          </div>

          {/* Author & Editorial Transparency (E-E-A-T) */}
          <footer className="mt-10 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-primary-600 text-white font-black text-sm flex items-center justify-center flex-shrink-0 shadow-subtle">
                  SI
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={AUTHOR_LINKEDIN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      {AUTHOR_NAME}
                    </a>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-primary-50 dark:bg-primary-950/50 text-primary-700 dark:text-primary-300 border border-primary-200/80 dark:border-primary-800/60">
                      {locale === "en"
                        ? "Author & Creator"
                        : locale === "ru"
                        ? "Автор и разработчик"
                        : activeScript === "cyrillic"
                        ? "Муаллиф ва дастурчи"
                        : "Muallif va dasturchi"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {locale === "en"
                      ? "Software engineer and founder of Kirillotin.uz."
                      : locale === "ru"
                      ? "Инженер-программист и создатель платформы Kirillotin.uz."
                      : activeScript === "cyrillic"
                      ? "Дастурий таъминот муҳандиси ва Kirillotin.uz асосчиси."
                      : "Dasturiy ta'minot muhandisi va Kirillotin.uz asoschisi."}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={AUTHOR_LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink size={12} />
                </a>
                <a
                  href={AUTHOR_TELEGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <span>Telegram</span>
                  <ExternalLink size={12} />
                </a>
                <a
                  href={AUTHOR_GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex items-start gap-2 px-1">
              <Sparkles size={14} className="text-primary-500 flex-shrink-0 mt-0.5" />
              <span>
                {locale === "en"
                  ? "Editorial note: This guide was prepared with AI assistance and reviewed by Shohruz Isroilov for Uzbek orthography and practical accuracy."
                  : locale === "ru"
                  ? "Примечание редакции: материал подготовлен с помощью ИИ и проверен автором Шохрузом Исроиловым на точность правил узбекской орфографии."
                  : activeScript === "cyrillic"
                  ? "Таҳририят изоҳи: ушбу мақола AI ёрдамида тайёрланган ва муаллиф — Шоҳруз Исроилов томонидан ўзбек тили имло қоидалари ҳамда амалий аниқлик бўйича текширилган."
                  : convertText(
                      "Таҳририят изоҳи: ушбу мақола AI ёрдамида тайёрланган ва муаллиф — Шоҳруз Исроилов томонидан ўзбек тили имло қоидалари ҳамда амалий аниқлик бўйича текширилган.",
                      "cyrillic",
                      activeScript
                    )}
              </span>
            </p>
          </footer>

        </article>

        {/* CTA Box */}
        <div className="mt-8 p-6 sm:p-8 rounded-3xl border border-primary-200 dark:border-primary-900/60 bg-gradient-to-br from-primary-50/60 to-sky-50/40 dark:from-primary-950/30 dark:to-slate-900/40 text-center shadow-card">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-50 mb-2">
            {t("blogCtaTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-5 max-w-md mx-auto">
            {t("blogCtaSubtitle")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-primary-600 hover:bg-primary-700 active:scale-95 text-white text-sm font-bold shadow-subtle transition-all"
            >
              <span>{t("blogCtaButton")}</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/en"
              className="inline-flex items-center justify-center px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-primary-400 transition-colors"
            >
              English Converter
            </Link>
            <Link
              href="/ru"
              className="inline-flex items-center justify-center px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-primary-400 transition-colors"
            >
              Русский конвертер
            </Link>
          </div>
        </div>

        {/* Related Posts */}
        {related.length > 0 && (
          <section className="mt-12 sm:mt-16">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-50 mb-6">
              {t("blogRelatedTitle")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((rel) => {
                const relTitle =
                  activeScript === "cyrillic"
                    ? rel.title
                    : convertText(rel.title, "cyrillic", activeScript);
                const relDesc =
                  activeScript === "cyrillic"
                    ? rel.description
                    : convertText(rel.description, "cyrillic", activeScript);

                return (
                  <article
                    key={rel.slug}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 dark:text-slate-500 mb-2 font-medium">
                        <Clock size={12} />
                        <span>{rel.readingMinutes} {t("blogReadTime")}</span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2 mb-2">
                        <Link href={`/blog/${rel.slug}`}>{relTitle}</Link>
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mb-3">
                        {relDesc}
                      </p>
                    </div>

                    <Link
                      href={`/blog/${rel.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400 group-hover:translate-x-1 transition-transform"
                    >
                      <span>{t("blogReadMore")}</span>
                      <ArrowRight size={12} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
