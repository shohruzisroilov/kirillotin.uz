"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import type { Post } from "@/lib/posts";
import { convertText, type Script } from "@/lib/converter";
import { useEarlyText } from "@/components/useEarlyText";
import { useLanguage } from "@/components/LanguageContext";
import { postText as inScript, targetScriptFromLocale } from "@/lib/blogTransliteration";
import type { PostGroup } from "@/lib/postMeta";
import { CONTAINER, PageBand } from "@/components/home/PageBand";
import { SiteShell } from "@/components/home/SiteShell";
import { POST_GROUPS, PostCard } from "@/components/blog/PostCard";
import { ScriptSwitch } from "@/components/blog/ScriptSwitch";

export type PostMetadata = Omit<Post, "content">;

interface BlogIndexViewProps {
  posts: PostMetadata[];
}

/** How many cards are added at a time: whole rows with both two and three in a row. */
const STEP = 6;

/** How many steps are open, kept in the address: `/blog?sahifa=2` shows the first twelve. */
const stepsFromAddress = () => Math.max(1, Math.floor(Number(new URLSearchParams(window.location.search).get("sahifa"))) || 1);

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
  const [group, setGroup] = useState<PostGroup | null>(null);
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

  const q = query.toLowerCase().trim();
  const shown = useMemo(() => {
    const inGroup = group ? posts.filter((p) => p.group === group) : posts;
    if (!q) return inGroup;
    // Match Latin queries against the Cyrillic source as well.
    const qCyr = convertText(q, "latin-old", "cyrillic").toLowerCase();
    return inGroup.filter(
      (p) =>
        [p.title, p.description].some((text) => inScript(text, script).toLowerCase().includes(q) || text.toLowerCase().includes(qCyr)) ||
        p.keywords.some((k) => k.toLowerCase().includes(q) || k.toLowerCase().includes(qCyr))
    );
  }, [posts, group, q, script]);

  /*
   * Another search or subject starts from its first cards, and clearing it leads
   * back to as many as were open before. Only the full list is kept in the address.
   */
  const list = `${group ?? ""}|${q}`;
  const fullList = list === "|";
  const [fullSteps, setFullSteps] = useState(1);
  const [found, setFound] = useState({ list: "", steps: 1 });
  const steps = fullList ? fullSteps : found.list === list ? found.steps : 1;
  const visible = shown.slice(0, steps * STEP);
  const listRef = useRef<HTMLDivElement>(null);
  const firstNew = useRef<number | null>(null);

  /* Read before the first paint, so coming back from an article finds the same cards in the same place. */
  useLayoutEffect(() => setFullSteps(stepsFromAddress()), []);

  const showMore = () => {
    firstNew.current = visible.length;
    if (fullList) {
      setFullSteps(steps + 1);
      window.history.replaceState(null, "", `/blog?sahifa=${steps + 1}`);
    } else {
      setFound({ list, steps: steps + 1 });
    }
  };

  /* The keyboard goes on from the first new card: the button may be gone by now. */
  useEffect(() => {
    if (firstNew.current === null) return;
    listRef.current?.children[firstNew.current]?.querySelector("a")?.focus({ preventScroll: true });
    firstNew.current = null;
  }, [visible.length]);

  const showAll = () => {
    setQuery("");
    setGroup(null);
  };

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

      <div role="group" aria-label={t("blogTitle")} className="mt-6 sm:mt-8 flex flex-wrap gap-2">
        {[{ id: null, title: "blogGroupAll" as const }, ...POST_GROUPS].map(({ id, title }) => (
          <button
            key={title}
            type="button"
            aria-pressed={group === id}
            onClick={() => setGroup(id)}
            className={`h-11 sm:h-10 px-4 text-[15px] ${group === id ? "btn-primary" : "btn-secondary"}`}
          >
            {t(title)}
          </button>
        ))}
      </div>

      {shown.length > 0 ? (
        <>
          <div ref={listRef} className="mt-5 sm:mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {visible.map((post) => (
              <PostCard key={post.slug} post={post} script={script} heading="h2" />
            ))}
          </div>
          {visible.length < shown.length && (
            <div className="mt-8 sm:mt-10 flex justify-center">
              <button type="button" onClick={showMore} className="btn-primary h-12 px-6 text-base">
                {t("blogMore")}
                <ChevronDown size={18} aria-hidden />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="py-20 text-center">
          <p className="text-2xl font-semibold text-slate-900 dark:text-slate-50">{t("blogNoResults")}</p>
          <button type="button" onClick={showAll} className="btn-secondary h-11 sm:h-10 px-4 text-[15px] mt-6">
            {t("blogClearSearch")}
          </button>
        </div>
      )}
      </div>
    </main>
  );
}
