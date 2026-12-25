import type { Metadata } from "next";
import { posts } from "@/lib/posts";
import { BlogIndexView } from "@/components/BlogIndexView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "O'zbek tili va Kiril Lotin qoidalari blogi | Kirillotin.uz",
  description:
    "Kiril va lotin yozuvi qoidalari, apostrof, X va H farqi hamda Word (.docx) hujjatlarni o'girish bo'yicha qo'llanmalar.",
  path: "/blog",
  useAbsoluteTitle: true,
  keywords: [
    "kiril lotin blog",
    "o'zbek tili qoidalari",
    "lotin alifbosi maqolalar",
    "кирил лотин блог",
    "ўзбек тили қоидалари",
    "word kiril lotin",
  ],
});

export default function BlogIndexPage() {
  const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
  const serializablePosts = sorted.map((p) => ({
    slug: p.slug,
    group: p.group,
    tool: p.tool,
    title: p.title,
    description: p.description,
    date: p.date,
    readingMinutes: p.readingMinutes,
    keywords: p.keywords,
  }));

  return <BlogIndexView posts={serializablePosts} />;
}
