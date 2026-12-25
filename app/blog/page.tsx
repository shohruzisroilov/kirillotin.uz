import type { Metadata } from "next";
import { posts } from "@/lib/posts";
import { BlogIndexView } from "@/components/BlogIndexView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Kirill va lotinda toʻgʻri yozish: maqolalar | Kirillotin.uz",
  description:
    "Kirill va lotin yozuvi qoidalari, yangi alifbo, tutuq belgisi, oʻzbek klaviaturasi hamda Word va PDF fayllarni oʻgirish haqida maqolalar.",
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
