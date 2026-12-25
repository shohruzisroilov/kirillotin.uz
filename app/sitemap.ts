import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { HOME_LANGUAGES } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";
import { TOOLS } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  // Change these when the text of the pages changes: a date that is always "now" tells search engines nothing.
  const pagesChanged = new Date("2026-12-25");
  const newestPost = new Date(Math.max(...posts.map((post) => Date.parse(post.updated ?? post.date))));

  const homePages: MetadataRoute.Sitemap = [
    { url: SITE_URL, priority: 1.0 },
    { url: `${SITE_URL}/uz-cyrl`, priority: 0.9 },
    { url: `${SITE_URL}/en`, priority: 0.9 },
    { url: `${SITE_URL}/ru`, priority: 0.9 },
  ].map((p) => ({
    ...p,
    lastModified: pagesChanged,
    changeFrequency: "weekly" as const,
    alternates: { languages: HOME_LANGUAGES },
  }));

  const hubPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/vositalar`, lastModified: pagesChanged, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/blog`, lastModified: newestPost, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/loyiha-haqida`, lastModified: pagesChanged, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/savol-javoblar`, lastModified: pagesChanged, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/minnatdorchilik`, lastModified: pagesChanged, changeFrequency: "monthly", priority: 0.2 },
    { url: `${SITE_URL}/maxfiylik`, lastModified: pagesChanged, changeFrequency: "yearly", priority: 0.2 },
  ];

  const toolPages: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${SITE_URL}/${tool.slug}`,
    lastModified: pagesChanged,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...homePages, ...hubPages, ...toolPages, ...postPages];
}
