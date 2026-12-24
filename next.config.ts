import type { NextConfig } from "next";

const CSP_DIRECTIVES = [
  "default-src 'self'",
  // Next's dev server (React Refresh) needs eval; production keeps it blocked.
  `script-src 'self' 'unsafe-inline'${
    process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""
  } https://www.googletagmanager.com https://www.google-analytics.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // OG images read these at request time (lib/og.tsx).
  outputFileTracingIncludes: {
    "/opengraph-image": ["./assets/fonts/*.ttf", "./assets/logo-white.png"],
    "/blog/[slug]/opengraph-image": ["./assets/fonts/*.ttf", "./assets/logo-white.png"],
  },
  // Articles nobody opened from Google; each address leads to the closest page.
  async redirects() {
    return Object.entries({
      "word-kiril-lotin-otkazish": "/word-kiril-lotin",
      "docx-faylni-konvertatsiya-qilish": "/word-kiril-lotin",
      "excel-kiril-lotin": "/excel-kiril-lotin",
      "kiril-lotin-tarix-farqi": "/blog/kiril-lotin-nima-farqi",
      "apostrof-qachon-ishlatiladi": "/blog/uzbek-alifbosi-qoidalari",
      "x-va-h-farqi": "/blog/uzbek-alifbosi-qoidalari",
      "lotin-kiril-imlo-xatolari-royxati": "/matn-tekshirish",
      "kirildan-lotinga-va-lotindan-kirilga-togri-ogirish": "/kirildan-lotinga",
      "seo-google-kiril-yoki-lotin": "/blog",
      "suniy-intellekt-va-ozbek-tili": "/blog",
      "transliteratsiya-nima": "/blog",
    }).map(([slug, destination]) => ({ source: `/blog/${slug}`, destination, permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: CSP_DIRECTIVES,
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
