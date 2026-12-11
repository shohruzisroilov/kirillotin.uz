import type { Metadata } from "next";
import {
  AUTHOR_NAME,
  AUTHOR_URL,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_TWITTER_HANDLE,
  SITE_URL,
} from "@/lib/site";

export interface PageMetadataOptions {
  /** Concise page title (keep <= 60 chars total including any suffix). */
  title: string;
  /**
   * Search snippet description. The meta description keeps up to 160 chars
   * (what Google shows); OG and X copies are clamped to 124 chars.
   */
  description: string;
  /** Path relative to SITE_URL, e.g. "/" or "/blog/my-post". */
  path: string;
  keywords?: string[];
  locale?: string;
  alternateLocales?: string[];
  languages?: Record<string, string>;
  ogType?: "website" | "article";
  publishedTime?: string;
  image?: string;
  imageAlt?: string;
  useAbsoluteTitle?: boolean;
}

function clampText(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}…`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  locale = "uz_UZ",
  alternateLocales = ["en_US", "ru_RU"],
  languages,
  ogType = "website",
  publishedTime,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  useAbsoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const fullUrl = `${SITE_URL}${normalizedPath}` || SITE_URL;
  const safeSocialTitle = clampText(title, 60);
  const metaDesc = clampText(description, 160);
  const safeDesc = clampText(description, 124);
  const resolvedAlt = imageAlt || safeSocialTitle;

  return {
    title: useAbsoluteTitle ? { absolute: title } : title,
    description: metaDesc,
    keywords,
    authors: [{ name: AUTHOR_NAME, url: AUTHOR_URL }],
    alternates: {
      canonical: fullUrl,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title: safeSocialTitle,
      description: safeDesc,
      type: ogType,
      locale,
      alternateLocale: alternateLocales,
      url: fullUrl,
      siteName: `${SITE_NAME} — ${SITE_BRAND_SHORT}`,
      ...(publishedTime ? { publishedTime, authors: [AUTHOR_NAME] } : {}),
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: resolvedAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: SITE_TWITTER_HANDLE,
      creator: SITE_TWITTER_HANDLE,
      title: safeSocialTitle,
      description: clampText(description, 124),
      images: [image],
    },
  };
}

const SITE_BRAND_SHORT = "Kiril Lotin Konvertor";
