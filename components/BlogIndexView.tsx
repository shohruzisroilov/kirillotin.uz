"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import type { Post } from "@/lib/posts";
import { convertText, type Script } from "@/lib/converter";
import { useEarlyText } from "@/components/useEarlyText";
import { useLanguage } from "@/components/LanguageContext";
import { postText as inScript, targetScriptFromLocale } from "@/lib/blogTransliteration";
import { formatPostDate } from "@/lib/formatDate";
import { CONTAINER, PageBand } from "@/components/home/PageBand";
import { SiteShell } from "@/components/home/SiteShell";
import { ScriptSwitch } from "@/components/blog/ScriptSwitch";

export type PostMetadata = Omit<Post, "content">;

interface BlogIndexViewProps {
  posts: PostMetadata[];
}

/** By what the reader came for. */
const GROUPS = [
  { id: "spelling", title: "blogGroupSpelling" },
  { id: "new", title: "blogGroupNew" },
  { id: "files", title: "blogGroupFiles" },
] as const;

type ShownPost = PostMetadata & { displayTitle: string; displayDescription: string; displayDate: string };

function PostList({ posts, heading: Heading, className = "" }: { posts: ShownPost[]; heading: "h2" | "h3"; className?: string }) {
  return (
    <ul className={`divide-y divide-slate-200 dark:divide-slate-800 ${className}`}>
      {posts.map((post) => (
        <li key={post.slug} className="group relative py-5">
          <Heading className="text-xl leading-snug font-semibold text-slate-900 dark:text-slate-50">
            <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-primary-700 dark:group-hover:text-primary-300 smooth-transition">
              {post.displayTitle}
            </Link>
          </Heading>
          <p className="mt-1.5 text-base leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">{post.displayDescription}</p>
          <time dateTime={post.date} className="mt-2 block text-[15px] text-slate-500 dark:text-slate-400 tabular">
            {post.displayDate}
          </time>
        </li>
      ))}
    </ul>
  );
}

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
  useEarlyText(searchRef, setQuery);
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

  return (
    <main id="main" className="flex-1 w-full min-w-0">
      <PageBand title={t("blogTitle")} lead={t("blogSubtitle")} />
      <div className={CONTAINER}>

      {/* Toolbar */}
      <div className="sm:sticky sm:top-[4.75rem] z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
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
              className="input-base w-full h-12 pl-11 pr-11 text-base [&::-webkit-search-cancel-button]:hidden"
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

      {q ? (
        filtered.length > 0 ? (
          <PostList posts={filtered} heading="h2" className="mt-4 max-w-4xl" />
        ) : (
          <div className="py-20 text-center">
            <p className="text-2xl font-semibold text-slate-900 dark:text-slate-50">{t("blogNoResults")}</p>
            <button type="button" onClick={() => setQuery("")} className="btn-secondary h-11 sm:h-10 px-4 text-[15px] mt-6">
              {t("blogClearSearch")}
            </button>
          </div>
        )
      ) : (
        <div className="mt-8 sm:mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-3">
          {GROUPS.map(({ id, title }) => (
            <section key={id} aria-labelledby={`posts-${id}`} className="min-w-0">
              <h2 id={`posts-${id}`} className="h-section border-b-2 border-primary-600 dark:border-primary-400 pb-3">
                {t(title)}
              </h2>
              <PostList posts={shown.filter((post) => post.group === id)} heading="h3" />
            </section>
          ))}
        </div>
      )}
      </div>
    </main>
  );
}
