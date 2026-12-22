"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight, Link2, Share2 } from "lucide-react";
import type { Post } from "@/lib/posts";
import { convertText, type Script } from "@/lib/converter";
import { useLanguage } from "@/components/LanguageContext";
import { useToast } from "@/components/ToastContext";
import { targetScriptFromLocale } from "@/lib/blogTransliteration";
import { formatPostDate } from "@/lib/formatDate";
import { copyToClipboard } from "@/lib/utils";
import { AUTHOR_GITHUB, AUTHOR_LINKEDIN, AUTHOR_NAME, AUTHOR_TELEGRAM } from "@/lib/site";
import { SiteShell } from "@/components/home/SiteShell";
import { useHomeAnchors } from "@/components/home/useHomeAnchors";
import { ScriptSwitch } from "@/components/blog/ScriptSwitch";
import { QuickConvert } from "@/components/blog/QuickConvert";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TocList, useArticleHeadings } from "@/components/blog/TableOfContents";

export type PostMetadata = Omit<Post, "content">;

interface BlogPostViewProps {
  post: PostMetadata;
  related: PostMetadata[];
  /** The post body pre-rendered in each script. */
  bodies: Record<Script, React.ReactNode>;
}

const ARTICLE_ID = "article-body";
const EDITORIAL_NOTE_CYR =
  "Таҳририят изоҳи: ушбу мақола AI ёрдамида тайёрланган ва муаллиф — Шоҳруз Исроилов томонидан ўзбек тили имло қоидалари ҳамда амалий аниқлик бўйича текширилган.";

const inScript = (text: string, script: Script) =>
  script === "cyrillic" ? text : convertText(text, "cyrillic", script);

export function BlogPostView(props: BlogPostViewProps) {
  return (
    <SiteShell>
      <BlogPostContent {...props} />
    </SiteShell>
  );
}

function BlogPostContent({ post, related, bodies }: BlogPostViewProps) {
  const { locale, t } = useLanguage();
  const { addToast } = useToast();
  const { homeHref } = useHomeAnchors();
  const [manualScript, setManualScript] = useState<Script | null>(null);
  const [copied, setCopied] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const script: Script = manualScript ?? targetScriptFromLocale(locale);
  const { items: toc, activeId } = useArticleHeadings(ARTICLE_ID, [script]);

  const title = inScript(post.title, script);
  const description = inScript(post.description, script);
  const date = formatPostDate(post.date, locale, script);
  const uz = locale === "uz-lat" || locale === "uz-cyr";
  const cyr = script === "cyrillic";

  const share = async () => {
    const url = window.location.href.split("#")[0];
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* cancelled: fall through to copying the link */
      }
    }
    if (await copyToClipboard(url)) {
      setCopied(true);
      addToast(t("blogLinkCopied"), "success", 1600);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const bio =
    locale === "en"
      ? "Software engineer and founder of Kirillotin.uz."
      : locale === "ru"
      ? "Инженер-программист и создатель Kirillotin.uz."
      : cyr
      ? "Дастурий таъминот муҳандиси ва Kirillotin.uz асосчиси."
      : "Dasturiy taʼminot muhandisi va Kirillotin.uz asoschisi.";
  const note =
    locale === "en"
      ? "Editorial note: this guide was prepared with AI assistance and reviewed by Shohruz Isroilov for Uzbek orthography and practical accuracy."
      : locale === "ru"
      ? "Примечание редакции: материал подготовлен с помощью ИИ и проверен автором, Шохрузом Исроиловым, на соответствие правилам узбекской орфографии."
      : inScript(EDITORIAL_NOTE_CYR, script);

  return (
    <>
      <ReadingProgress targetId={ARTICLE_ID} />

      <main id="main" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 min-w-0">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pt-6 sm:pt-10">
          <ol className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 min-w-0">
            <li>
              <Link href={homeHref} className="hover:text-slate-900 dark:hover:text-slate-100 smooth-transition">
                {t("navHome")}
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight size={14} />
            </li>
            <li>
              <Link href="/blog" className="hover:text-slate-900 dark:hover:text-slate-100 smooth-transition">
                {t("navBlog")}
              </Link>
            </li>
            <li aria-hidden className="hidden md:block">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="hidden md:block truncate max-w-[28rem] text-slate-500 dark:text-slate-400">
              {title}
            </li>
          </ol>
        </nav>

        {/* Article header */}
        <header className="mt-8 sm:mt-12 max-w-3xl">
          <p className="flex flex-wrap gap-x-2.5 text-sm text-slate-500 dark:text-slate-400 tabular">
            <time dateTime={post.date}>{date}</time>
            <span aria-hidden>·</span>
            <span>
              {post.readingMinutes} {t("blogReadTime")}
            </span>
            {post.updated && (
              <>
                <span aria-hidden>·</span>
                <span>
                  {t("blogUpdated")}{" "}
                  <time dateTime={post.updated}>{formatPostDate(post.updated, locale, script)}</time>
                </span>
              </>
            )}
          </p>
          <h1 className="mt-4 h-display text-[2.1rem] sm:text-5xl lg:text-[3.35rem] leading-[1.07]">{title}</h1>
          <p className="mt-5 text-lg sm:text-xl leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
        </header>

        {/* Byline + reading controls */}
        <div className="mt-8 sm:mt-10 py-4 border-y border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <a href={AUTHOR_LINKEDIN} target="_blank" rel="noopener noreferrer author" className="group flex items-center gap-3 min-w-0">
            <span aria-hidden className="w-10 h-10 rounded-full bg-slate-900 dark:bg-slate-100 text-slate-50 dark:text-slate-900 font-display font-semibold text-sm flex items-center justify-center flex-shrink-0">
              SI
            </span>
            <span className="min-w-0 text-sm font-semibold text-slate-900 dark:text-slate-50 group-hover:underline underline-offset-4">{AUTHOR_NAME}</span>
          </a>
          <div className="flex items-center gap-2 max-w-full">
            <ScriptSwitch value={script} onChange={setManualScript} className="max-w-full overflow-x-auto scrollbar-none" />
            <button type="button" onClick={share} className="btn-secondary h-11 w-11 sm:w-auto sm:px-3.5 text-sm flex-shrink-0" aria-label={t("blogShare")}>
              {copied ? <Check size={16} /> : <Share2 size={16} />}
              <span className="hidden sm:inline">{copied ? t("blogLinkCopied") : t("blogShare")}</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_15.5rem] xl:gap-20">
          <div className="min-w-0">
            {/* Contents on small screens */}
            {toc.length > 2 && (
              <div className="lg:hidden mb-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => setTocOpen((o) => !o)}
                  aria-expanded={tocOpen}
                  aria-controls="toc-mobile"
                  className="w-full flex items-center justify-between h-12 px-4 text-sm font-semibold text-slate-900 dark:text-slate-50"
                >
                  {t("blogToc")}
                  <ChevronRight size={16} className={`smooth-transition ${tocOpen ? "rotate-90" : ""}`} />
                </button>
                {tocOpen && (
                  <div id="toc-mobile" className="px-4 pb-4">
                    <TocList items={toc} activeId={activeId} onNavigate={() => setTocOpen(false)} />
                  </div>
                )}
              </div>
            )}

            <article
              id={ARTICLE_ID}
              lang={uz ? (cyr ? "uz-Cyrl" : "uz-Latn") : undefined}
              className="max-w-prose prose prose-slate dark:prose-invert prose-lg text-[17px] sm:text-[18px]
                prose-headings:font-display prose-headings:font-semibold prose-headings:tracking-[-0.01em] prose-headings:text-slate-900 dark:prose-headings:text-slate-50
                prose-h2:text-[1.6rem] sm:prose-h2:text-[1.85rem] prose-h2:leading-tight prose-h2:mt-14 prose-h2:mb-4
                prose-h3:text-[1.25rem] prose-h3:mt-9 prose-h3:mb-3
                prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-p:leading-[1.75]
                prose-li:text-slate-700 dark:prose-li:text-slate-300 prose-li:my-1.5 prose-li:marker:text-slate-400
                prose-strong:text-slate-900 dark:prose-strong:text-slate-50
                prose-a:text-primary-700 dark:prose-a:text-primary-300 prose-a:underline-offset-4 prose-a:decoration-primary-300 dark:prose-a:decoration-primary-700 hover:prose-a:decoration-current
                prose-code:font-mono prose-code:text-[0.88em] prose-code:font-medium prose-code:text-slate-900 dark:prose-code:text-slate-100 prose-code:bg-slate-200/60 dark:prose-code:bg-slate-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none
                prose-blockquote:border-l-primary-600 prose-blockquote:font-display prose-blockquote:not-italic prose-blockquote:text-slate-800 dark:prose-blockquote:text-slate-200
                prose-table:text-[15px] prose-th:text-left prose-th:font-semibold prose-th:text-slate-900 dark:prose-th:text-slate-50 prose-thead:border-slate-300 dark:prose-thead:border-slate-700 prose-tr:border-slate-200 dark:prose-tr:border-slate-800
                prose-hr:border-slate-200 dark:prose-hr:border-slate-800"
            >
              {bodies[script]}
            </article>

            {/* Author & editorial transparency (E-E-A-T) */}
            <footer className="max-w-prose mt-14 pt-8 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <span aria-hidden className="w-12 h-12 rounded-full bg-slate-900 dark:bg-slate-100 text-slate-50 dark:text-slate-900 font-display font-semibold flex items-center justify-center flex-shrink-0">
                    SI
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-slate-50">{AUTHOR_NAME}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{bio}</p>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
                  {[
                    ["LinkedIn", AUTHOR_LINKEDIN],
                    ["Telegram", AUTHOR_TELEGRAM],
                    ["GitHub", AUTHOR_GITHUB],
                  ].map(([name, href]) => (
                    <li key={name}>
                      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50 underline-offset-4 hover:underline">
                        {name}
                        <ArrowUpRight size={13} aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-6 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">{note}</p>
            </footer>
          </div>

          {/* Sticky side rail on desktop */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-8">
              {toc.length > 0 && (
                <nav aria-label={t("blogToc")}>
                  <p className="eyebrow mb-3">{t("blogToc")}</p>
                  <TocList items={toc} activeId={activeId} />
                </nav>
              )}
              <div className="space-y-2">
                <button type="button" onClick={share} className="btn-ghost h-10 px-3 text-sm w-full justify-start">
                  {copied ? <Check size={15} /> : <Link2 size={15} />}
                  {copied ? t("blogLinkCopied") : t("blogShare")}
                </button>
                <Link href={`${homeHref}#converter`} className="btn-ghost h-10 px-3 text-sm w-full justify-start">
                  <ArrowUpRight size={15} />
                  {t("blogCtaButton")}
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Try it right here */}
        <div className="mt-16 sm:mt-20">
          <QuickConvert />
        </div>

        {/* Related posts */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-20 sm:mt-24">
            <div className="flex items-end justify-between gap-4">
              <h2 id="related-heading" className="h-section text-2xl sm:text-3xl">
                {t("blogRelatedTitle")}
              </h2>
              <Link href="/blog" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-primary-700 dark:text-primary-300 hover:underline underline-offset-4">
                {t("blogAllPosts")} <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-x-8">
              {related.map((rel) => (
                <article key={rel.slug} className="group relative border-t border-slate-300 dark:border-slate-700 py-6">
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular">
                    {formatPostDate(rel.date, locale, script)} · {rel.readingMinutes} {t("blogReadTime")}
                  </p>
                  <h3 className="mt-2 font-display text-xl leading-snug font-semibold text-slate-900 dark:text-slate-50">
                    <Link href={`/blog/${rel.slug}`} className="after:absolute after:inset-0 group-hover:text-primary-800 dark:group-hover:text-primary-200 smooth-transition">
                      {inScript(rel.title, script)}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">{inScript(rel.description, script)}</p>
                </article>
              ))}
            </div>
            <Link href="/blog" className="sm:hidden btn-secondary h-11 px-4 text-sm mt-4">
              {t("blogAllPosts")} <ArrowUpRight size={15} />
            </Link>
          </section>
        )}
      </main>
    </>
  );
}
