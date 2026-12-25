// The apex domain (kirillotin.uz) redirects to www on Vercel. Canonical,
// sitemap and hreflang URLs must point at the host that answers 200, so keep www.
export const SITE_URL = "https://www.kirillotin.uz";

export const SITE_NAME = "Kirillotin.uz";
export const SITE_BRAND = "Kiril Lotin Konvertor";
export const SITE_TWITTER_HANDLE = "@kirillotin_uz";
export const AUTHOR_NAME = "Shohruz Isroilov";
export const AUTHOR_HANDLE = "Shohruzdev";
export const AUTHOR_LINKEDIN = "https://www.linkedin.com/in/shohruzisroilov/";
export const AUTHOR_TELEGRAM = "https://t.me/Shohruz_Isroilov";
/** Converts texts and files inside Telegram (lib/telegramBot.ts). */
export const TELEGRAM_BOT = "https://t.me/kirillotinuz_bot";
export const AUTHOR_GITHUB = "https://github.com/shohruzisroilov";
export const AUTHOR_URL = AUTHOR_LINKEDIN;
export const DEFAULT_OG_IMAGE = "/opengraph-image";

// Public ID, visible in the page source anyway. Empty outside production
// builds so `npm run dev` never sends visits to the live analytics.
const IS_PRODUCTION = process.env.NODE_ENV === "production";
export const GA_MEASUREMENT_ID = IS_PRODUCTION ? "G-H86QF6QEG5" : "";

export const LOGO_URL = `${SITE_URL}/icons/icon-192.png`;
