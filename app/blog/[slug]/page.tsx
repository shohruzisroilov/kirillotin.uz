import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost, posts } from "@/lib/posts";
import { convertText, type Script } from "@/lib/converter";
import { transliterateReactNodes } from "@/lib/blogTransliteration";
import { BlogPostView } from "@/components/BlogPostView";
import { buildPageMetadata } from "@/lib/seo";
import { AUTHOR_PERSON_LD } from "@/lib/schema";
import { LOGO_URL, SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  // The page says "kirill"; people search for "kiril", so the search result keeps that spelling.
  const forSearch = (text: string) => convertText(text.replace(/ирилл/g, "ирил"), "cyrillic", "latin-old");
  const latinTitle = forSearch(post.title);
  const latinDesc = forSearch(post.description);
  // Keep the brand suffix only while the whole title fits Google's ~60 chars;
  // otherwise show the article title alone (never the brand twice).
  const brandedTitle = `${latinTitle} | ${SITE_NAME}`;
  const pageTitle = brandedTitle.length <= 60 ? brandedTitle : latinTitle;

  const latinKeywords = post.keywords.map((k) =>
    convertText(k, "cyrillic", "latin-old")
  );
  const allKeywords = Array.from(new Set([...post.keywords, ...latinKeywords]));

  return buildPageMetadata({
    title: pageTitle,
    description: latinDesc,
    path: `/blog/${post.slug}`,
    useAbsoluteTitle: true,
    keywords: allKeywords,
    ogType: "article",
    publishedTime: post.date,
    image: `/blog/${post.slug}/opengraph-image`,
    imageAlt: latinTitle,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const latinTitle = convertText(post.title, "cyrillic", "latin-old");
  const latinDesc = convertText(post.description, "cyrillic", "latin-old");

  // Post bodies are written in Cyrillic with plain JSX (no hooks), so they are
  // rendered here and transliterated on the server for every script. A server
  // component passed to a client component as children arrives pre-rendered
  // and cannot be walked there, which left the script switcher changing only
  // the title.
  const body = post.content();
  const bodies: Record<Script, ReactNode> = {
    cyrillic: body,
    "latin-old": transliterateReactNodes(body, "latin-old"),
    "latin-new": transliterateReactNodes(body, "latin-new"),
  };
  const postMetadata = {
    slug: post.slug,
    group: post.group,
    tool: post.tool,
    title: post.title,
    description: post.description,
    date: post.date,
    updated: post.updated,
    readingMinutes: post.readingMinutes,
    keywords: post.keywords,
  };

  // Show 6 related posts for strong internal linking across the blog cluster
  const currentIdx = posts.findIndex((p) => p.slug === slug);
  const rotated = [...posts.slice(currentIdx + 1), ...posts.slice(0, currentIdx)];
  const related = rotated
    .filter((p) => p.slug !== slug)
    .slice(0, 6)
    .map((p) => ({
      slug: p.slug,
      group: p.group,
      tool: p.tool,
      title: p.title,
      description: p.description,
      date: p.date,
      readingMinutes: p.readingMinutes,
      keywords: p.keywords,
    }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: latinTitle,
    alternativeHeadline: post.title,
    description: latinDesc,
    image: `${SITE_URL}/blog/${post.slug}/opengraph-image`,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    keywords: post.keywords.join(", "),
    author: AUTHOR_PERSON_LD,
    editor: AUTHOR_PERSON_LD,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    inLanguage: "uz",
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Bosh sahifa", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Maqolalar", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: latinTitle, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <BlogPostView post={postMetadata} related={related} bodies={bodies} />
    </>
  );
}
