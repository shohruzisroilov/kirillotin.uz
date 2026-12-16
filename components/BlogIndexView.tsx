"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import type { Post } from "@/lib/posts";
import { convertText, type Script } from "@/lib/converter";
import { useLanguage } from "@/components/LanguageContext";
import { targetScriptFromLocale } from "@/lib/blogTransliteration";
import { formatPostDate } from "@/lib/formatDate";
import { SiteShell } from "@/components/home/SiteShell";
import { ScriptSwitch } from "@/components/blog/ScriptSwitch";

export type PostMetadata = Omit<Post, "content">;

interface BlogIndexViewProps {
  posts: PostMetadata[];
}

const inScript = (text: string, script: Script) =>
  script === "cyrillic" ? text : convertText(text, "cyrillic", script);

export function BlogIndexView({ posts }: BlogIndexViewProps) {
  return (
    <SiteShell>
      <BlogIndexContent posts={posts} />
    </SiteShell>
  );
}

function BlogIndexContent({ posts }: BlogIndexViewProps) {
  const { locale, t } = useLanguage();
  const [manualScript, setManualScript] = useState<Script | null>(null);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const script: Script = manualScript ?? targetScriptFromLocale(locale);

  /* "/" focuses search, as on most reference sites. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.key !== "/" || el.closest("input, textarea, [contenteditable]")) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const shown = useMemo(
    () =>
      posts.map((p) => ({
        ...p,
        displayTitle: inScript(p.title, script),
        displayDescription: inScript(p.description, script),
        displayDate: formatPostDate(p.date, locale, script),
      })),
    [posts, script, locale]
  );

  const q = query.toLowerCase().trim();
  const filtered = useMemo(() => {
    if (!q) return shown;
    // Match Latin queries against the Cyrillic source as well.
    const qCyr = convertText(q, "latin-old", "cyrillic").toLowerCase();
    return shown.filter(
      (p) =>
        p.displayTitle.toLowerCase().includes(q) ||
        p.displayDescription.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(qCyr) ||
        p.description.toLowerCase().includes(qCyr) ||
        p.keywords.some((k) => k.toLowerCase().includes(q) || k.toLowerCase().includes(qCyr))
    );
  }, [shown, q]);

  const [featured, ...rest] = filtered;
  const showFeatured = !q && featured;
  const list = showFeatured ? rest : filtered;
  const other: Script = script === "cyrillic" ? "latin-old" : "cyrillic";

  return (
    <main id="main" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 min-w-0">
      {/* Masthead */}
      <header className="pt-10 sm:pt-16 pb-8 sm:pb-10">
        <p className="eyebrow">{t("blogEyebrow")}</p>
        <div className="mt-3 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h1 className="h-display text-[2.3rem] sm:text-6xl leading-[1.04] max-w-3xl">{t("blogTitle")}</h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl">
              {t("blogSubtitle")}
            </p>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 tabular lg:text-right">
            {t("blogPostsCount").replace("{n}", String(posts.length))}
          </p>
        </div>
      </header>

      {/* Toolbar */}
      <div className="sticky top-14 sm:top-16 z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md border-y border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <label className="relative flex-1 sm:max-w-md">
            <span className="sr-only">{t("blogSearchPlaceholder")}</span>
            <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" aria-hidden />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && setQuery("")}
              placeholder={t("blogSearchPlaceholder")}
              className="input-base w-full h-11 pl-10 pr-11 text-[15px] [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  searchRef.current?.focus();
                }}
                aria-label={t("blogClearSearch")}
                className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
              >
                <X size={16} />
              </button>
            ) : (
              <kbd className="kbd hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2">/</kbd>
            )}
          </label>
          <ScriptSwitch value={script} onChange={setManualScript} className="self-start sm:self-auto max-w-full overflow-x-auto scrollbar-none" />
        </div>
      </div>

      {/* Featured (latest) post */}
      {showFeatured && (
        <article className="group relative grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] py-10 sm:py-14 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-700 dark:text-primary-300">
              {t("blogLatest")}
            </p>
            <h2 className="mt-3 font-display text-[1.9rem] sm:text-[2.6rem] leading-[1.1] font-semibold tracking-[-0.015em] text-slate-900 dark:text-slate-50">
              <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0 group-hover:text-primary-800 dark:group-hover:text-primary-200 smooth-transition">
                {featured.displayTitle}
              </Link>
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl">
              {featured.displayDescription}
            </p>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500 dark:text-slate-400 tabular">
              <time dateTime={featured.date}>{featured.displayDate}</time>
              <span aria-hidden>·</span>
              <span>
                {featured.readingMinutes} {t("blogReadTime")}
              </span>
              <span className="inline-flex items-center gap-1 ml-auto font-semibold text-primary-700 dark:text-primary-300">
                {t("blogReadMore")}
                <ArrowRight size={15} className="smooth-transition group-hover:translate-x-0.5" />
              </span>
            </p>
          </div>

          {/* The same headline in the other alphabet: what this site is for. */}
          <div aria-hidden className="hidden lg:flex flex-col justify-between rounded-[20px] border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/60 p-7">
            <p className="eyebrow">{t("specimenCaption")}</p>
            <p className="mt-6 font-display italic text-[1.7rem] leading-snug text-slate-500 dark:text-slate-400">
              {inScript(featured.title, other)}
            </p>
          </div>
        </article>
      )}

      {/* All posts */}
      {list.length > 0 ? (
        <ol className="divide-y divide-slate-200 dark:divide-slate-800 border-b border-slate-200 dark:border-slate-800" aria-label={t("blogAllPosts")}>
          {list.map((post) => (
            <li key={post.slug} className="group relative grid gap-2 sm:gap-8 sm:grid-cols-[10.5rem_minmax(0,1fr)_auto] py-6 sm:py-7">
              <p className="text-sm text-slate-500 dark:text-slate-400 tabular sm:pt-1.5">
                <time dateTime={post.date}>{post.displayDate}</time>
              </p>
              <div className="min-w-0">
                <h2 className="font-display text-xl sm:text-[1.45rem] leading-snug font-semibold text-slate-900 dark:text-slate-50">
                  <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-primary-800 dark:group-hover:text-primary-200 smooth-transition">
                    {post.displayTitle}
                  </Link>
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2 max-w-prose">
                  {post.displayDescription}
                </p>
              </div>
              <p className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 tabular sm:pt-1.5 whitespace-nowrap">
                <span>
                  {post.readingMinutes} {t("blogReadTime")}
                </span>
                <ArrowUpRight
                  size={18}
                  aria-hidden
                  className="hidden sm:block text-slate-400 group-hover:text-primary-700 dark:group-hover:text-primary-300 smooth-transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </p>
            </li>
          ))}
        </ol>
      ) : (
        !showFeatured && (
          <div className="py-20 text-center">
            <p className="font-display text-2xl text-slate-900 dark:text-slate-50">{t("blogNoResults")}</p>
            <button type="button" onClick={() => setQuery("")} className="btn-secondary h-11 px-4 text-sm mt-6">
              {t("blogClearSearch")}
            </button>
          </div>
        )
      )}
    </main>
  );
}
