"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { postText } from "@/lib/blogTransliteration";
import type { Script } from "@/lib/converter";
import { formatPostDate } from "@/lib/formatDate";
import type { PostGroup, PostMeta } from "@/lib/postMeta";
import { AUTHOR_NAME } from "@/lib/site";
import type { TranslationDict } from "@/lib/translations";

/** The three subjects, by what the reader came for. */
export const POST_GROUPS: { id: PostGroup; title: keyof TranslationDict }[] = [
  { id: "spelling", title: "blogGroupSpelling" },
  { id: "new", title: "blogGroupNew" },
  { id: "files", title: "blogGroupFiles" },
];

const groupTitle = (id: PostGroup) => POST_GROUPS.find((group) => group.id === id)!.title;

/** What the article is about and how long it takes to read. */
export function PostTopic({ post, onBlue = false }: { post: Pick<PostMeta, "group" | "readingMinutes">; onBlue?: boolean }) {
  const { t } = useLanguage();
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px]">
      <span
        className={`rounded-lg px-2.5 py-1 font-medium ${
          onBlue ? "bg-white text-primary-700" : "bg-primary-100 text-primary-700 dark:bg-slate-800 dark:text-primary-200"
        }`}
      >
        {t(groupTitle(post.group))}
      </span>
      <span className={`inline-flex items-center gap-1.5 ${onBlue ? "text-white/90" : "text-slate-600 dark:text-slate-400"}`}>
        <Clock size={15} aria-hidden />
        {t("blogReadingTime").replace("{n}", String(post.readingMinutes))}
      </span>
    </p>
  );
}

/** One article in a list, the same on every page. The whole card opens it. */
export function PostCard({ post, script, heading: Heading = "h3" }: { post: PostMeta; script: Script; heading?: "h2" | "h3" }) {
  const { locale, t } = useLanguage();
  return (
    <article className="card group relative flex min-w-0 flex-col p-5 sm:p-6 hover:border-primary-400 dark:hover:border-primary-500 smooth-transition">
      <PostTopic post={post} />
      <Heading className="mt-4 text-xl leading-snug font-semibold text-slate-900 dark:text-slate-50 group-hover:text-primary-700 dark:group-hover:text-primary-300 smooth-transition">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
          {postText(post.title, script)}
        </Link>
      </Heading>
      <p className="mt-2.5 mb-5 text-base leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">{postText(post.description, script)}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-slate-200 dark:border-slate-800 pt-4">
        <p className="text-[15px] leading-snug text-slate-600 dark:text-slate-400">
          <span className="block font-medium text-slate-900 dark:text-slate-100">{AUTHOR_NAME}</span>
          <time dateTime={post.date}>
            {formatPostDate(post.date, locale, script)}
          </time>
        </p>
        {/* The title is the link, stretched over the card; a second one would only be read out twice. */}
        <span aria-hidden className="btn-secondary h-11 sm:h-10 px-4 text-[15px]">
          {t("blogRead")}
          <ArrowRight size={16} />
        </span>
      </div>
    </article>
  );
}
