const CANONICAL_ORIGIN = "https://www.kirillotin.uz";

// The apex domain (kirillotin.uz) redirects to www on Vercel. Canonical,
// sitemap and hreflang URLs must point at the host that answers 200, so an
// apex value in NEXT_PUBLIC_SITE_URL is normalised to www here.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || CANONICAL_ORIGIN)
  .replace(/\/+$/, "")
  .replace(/^https?:\/\/kirillotin\.uz$/i, CANONICAL_ORIGIN);

export const SITE_NAME = "Kirillotin.uz";
export const SITE_BRAND = "Kiril Lotin Konvertor";
export const SITE_TWITTER_HANDLE = "@kirillotin_uz";
export const AUTHOR_NAME = "Shohruz Isroilov";
export const AUTHOR_HANDLE = "Shohruzdev";
export const AUTHOR_LINKEDIN = "https://www.linkedin.com/in/shohruzisroilov/";
export const AUTHOR_TELEGRAM = "https://t.me/Shohruz_Isroilov";
export const AUTHOR_GITHUB = "https://github.com/shohruzisroilov";
export const AUTHOR_URL = AUTHOR_LINKEDIN;
export const DEFAULT_OG_IMAGE = "/opengraph-image";
export const LOGO_URL = `${SITE_URL}/icons/icon-192.png`;
