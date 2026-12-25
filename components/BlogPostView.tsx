"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronRight, Share2 } from "lucide-react";
import type { Post } from "@/lib/posts";
import type { Script } from "@/lib/converter";
import { useLanguage } from "@/components/LanguageContext";
import { useToast } from "@/components/ToastContext";
import { postText as inScript, targetScriptFromLocale } from "@/lib/blogTransliteration";
import { formatPostDate } from "@/lib/formatDate";
import { copyToClipboard } from "@/lib/utils";
import { AUTHOR_LINKEDIN, AUTHOR_NAME } from "@/lib/site";
import { CONTAINER, PageBand, WITH_ASIDE } from "@/components/home/PageBand";
import { SiteShell } from "@/components/home/SiteShell";
import { useHomeAnchors } from "@/components/home/useHomeAnchors";
import { ScriptSwitch } from "@/components/blog/ScriptSwitch";
import { QuickConvert } from "@/components/blog/QuickConvert";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { ArticleContents } from "@/components/blog/ArticleContents";
import { ToolCard } from "@/components/tools/ToolLinks";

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
  const script: Script = manualScript ?? targetScriptFromLocale(locale);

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
      } catch (error) {
        // Closing the share window is a choice, not a failure.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    if (await copyToClipboard(url)) {
      setCopied(true);
      addToast(t("blogLinkCopied"), "success", 1600);
      setTimeout(() => setCopied(false), 2000);
    } else {
      addToast(t("toastCopyError"), "error");
    }
  };

  const note =
    locale === "en"
      ? "Editorial note: this guide was prepared with AI assistance and reviewed by Shohruz Isroilov for Uzbek orthography and practical accuracy."
      : locale === "ru"
      ? "Примечание редакции: материал подготовлен с помощью ИИ и проверен автором, Шохрузом Исроиловым, на соответствие правилам узбекской орфографии."
      : inScript(EDITORIAL_NOTE_CYR, script);

  return (
    <>
      <ReadingProgress targetId={ARTICLE_ID} />

      <main id="main" className="flex-1 w-full min-w-0">
        <PageBand
          title={title}
          lead={description}
          top={
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex items-center gap-1.5 text-base text-white/90 min-w-0">
            <li>
              <Link href={homeHref} className="underline-offset-4 hover:underline">
                {t("navHome")}
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight size={14} />
            </li>
            <li>
              <Link href="/blog" className="underline-offset-4 hover:underline">
                {t("navBlog")}
              </Link>
            </li>
          </ol>
        </nav>
          }
        />
        <div className={CONTAINER}>

          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-base text-slate-600 dark:text-slate-400 tabular">
            <time dateTime={post.date}>{date}</time>
            {post.updated && (
              <>
                <span>
                  {t("blogUpdated")}{" "}
                  <time dateTime={post.updated}>{formatPostDate(post.updated, locale, script)}</time>
                </span>
              </>
            )}
          </p>

        {/* Byline + reading controls */}
        <div className="mt-4 pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <a href={AUTHOR_LINKEDIN} target="_blank" rel="noopener noreferrer author" className="group flex items-center gap-3 min-w-0">
            <span aria-hidden className="w-10 h-10 rounded-full bg-primary-600 text-white font-semibold text-sm flex items-center justify-center flex-shrink-0">
              SI
            </span>
            <span className="min-w-0 text-base font-medium text-slate-900 dark:text-slate-50 group-hover:underline underline-offset-4">{AUTHOR_NAME}</span>
          </a>
          <div className="flex items-center gap-2 max-w-full">
            <ScriptSwitch value={script} onChange={setManualScript} className="max-w-full overflow-x-auto scrollbar-none" />
            <button type="button" onClick={share} className="btn-secondary h-11 w-11 sm:h-10 sm:w-auto sm:px-4 text-[15px] flex-shrink-0" aria-label={t("blogShare")}>
              {copied ? <Check size={16} /> : <Share2 size={16} />}
              <span className="hidden sm:inline">{copied ? t("blogLinkCopied") : t("blogShare")}</span>
            </button>
          </div>
        </div>

        <div className={`mt-6 lg:mt-10 ${WITH_ASIDE} max-lg:gap-8`}>
          {/* First on a phone: whoever wants the thing done need not read to the end. */}
          <aside className="min-w-0 space-y-8 lg:order-last lg:sticky lg:top-28">
            <ToolCard slug={post.tool} />
            <ArticleContents articleId={ARTICLE_ID} script={script} />
          </aside>
          <div className="min-w-0">
            <article
              id={ARTICLE_ID}
              lang={uz ? (cyr ? "uz-Cyrl" : "uz-Latn") : undefined}
              className="max-w-prose prose prose-slate dark:prose-invert prose-lg text-[17px] sm:text-[18px]
                prose-headings:font-bold prose-headings:tracking-[-0.02em] prose-headings:text-slate-900 dark:prose-headings:text-slate-50
                prose-h2:text-[1.6rem] sm:prose-h2:text-[1.85rem] prose-h2:leading-tight prose-h2:mt-14 prose-h2:mb-4
                prose-h3:text-[1.25rem] prose-h3:mt-9 prose-h3:mb-3
                prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-p:leading-[1.75]
                prose-li:text-slate-700 dark:prose-li:text-slate-300 prose-li:my-1.5 prose-li:marker:text-slate-400
                prose-strong:text-slate-900 dark:prose-strong:text-slate-50
                prose-a:text-primary-700 dark:prose-a:text-primary-300 prose-a:underline-offset-4 prose-a:decoration-primary-300 dark:prose-a:decoration-primary-700 hover:prose-a:decoration-current
                prose-code:font-mono prose-code:text-[0.88em] prose-code:font-medium prose-code:text-slate-900 dark:prose-code:text-slate-100 prose-code:bg-slate-200/60 dark:prose-code:bg-slate-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none
                prose-blockquote:border-l-primary-600 prose-blockquote:font-medium prose-blockquote:not-italic prose-blockquote:text-slate-800 dark:prose-blockquote:text-slate-200
                prose-table:text-[15px] prose-th:text-left prose-th:font-medium prose-th:text-slate-900 dark:prose-th:text-slate-50 prose-thead:border-slate-300 dark:prose-thead:border-slate-700 prose-tr:border-slate-200 dark:prose-tr:border-slate-800
                prose-hr:border-slate-200 dark:prose-hr:border-slate-800"
            >
              {bodies[script]}
            </article>

            {/* How the article was made; the author is named at the top. */}
            <footer className="max-w-prose mt-14 pt-8 border-t border-slate-200 dark:border-slate-800">
              <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{note}</p>
            </footer>
          </div>
        </div>

        {/* Try it right here */}
        <div className="mt-16 sm:mt-20">
          <QuickConvert />
        </div>

        {/* Related posts */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-16 sm:mt-20">
            <div className="flex items-center justify-between gap-4">
              <h2 id="related-heading" className="h-section">
                {t("blogRelatedTitle")}
              </h2>
              <Link href="/blog" className="btn-secondary h-11 sm:h-10 px-4 text-[15px] flex-shrink-0">
                {t("blogAllPosts")}
              </Link>
            </div>
            <div className="mt-5 sm:mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.slice(0, 3).map((rel) => (
                <article key={rel.slug} className="card group relative p-5 sm:p-6 hover:border-primary-400 dark:hover:border-primary-500 smooth-transition">
                  <h3 className="text-xl leading-snug font-semibold text-slate-900 dark:text-slate-50">
                    <Link href={`/blog/${rel.slug}`} className="after:absolute after:inset-0 after:rounded-2xl group-hover:text-primary-700 dark:group-hover:text-primary-300 smooth-transition">
                      {inScript(rel.title, script)}
                    </Link>
                  </h3>
                </article>
              ))}
            </div>
          </section>
        )}
        </div>
      </main>
    </>
  );
}
