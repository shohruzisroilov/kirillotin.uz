import type { Metadata, Viewport } from "next";
import { Inter, Onest } from "next/font/google";
import Script from "next/script";
import { ToastProvider } from "@/components/ToastContext";
import { ToastContainer } from "@/components/ToastContainer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageContext";
import { PWAHandler } from "@/components/PWAHandler";
import { getSitewideJsonLd } from "@/lib/schema";
import { TAKE_SHARED_TEXT_SCRIPT } from "@/lib/shareLink";
import {
  AUTHOR_HANDLE,
  AUTHOR_URL,
  DEFAULT_OG_IMAGE,
  GA_MEASUREMENT_ID,
  SITE_BRAND,
  SITE_NAME,
  SITE_TWITTER_HANDLE,
  SITE_URL,
} from "@/lib/site";
import "../globals.css";

// Inter draws every Uzbek letter evenly (Ў, Қ, Ғ, Ҳ, Ğ, Ş, ʻ) and is easy to read.
const sans = Inter({
  subsets: ["latin", "cyrillic", "cyrillic-ext"], // preloaded; latin-ext (ğ, ş) loads when a page uses it
  display: "swap",
  variable: "--font-sans",
});

// Only for the name in the logo.
const wordmark = Onest({
  subsets: ["latin"],
  weight: "800",
  display: "swap",
  variable: "--font-wordmark",
});

export const viewport: Viewport = {
  themeColor: "#0c49f2",
  width: "device-width",
  initialScale: 1,
};

const DEFAULT_TITLE = "Kiril Lotin Konvertor — Lotin Kiril Onlayn | Kirillotin.uz";
const DEFAULT_DESCRIPTION =
  "Kiril lotin konvertor: kirildan lotinga va lotindan kirilga bepul o'girish. Matn, .txt va .docx fayllarni tez aylantiring.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Kirillotin.uz",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_BRAND,
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    "kiril lotin",
    "lotin kiril",
    "kiril lotin konvertor",
    "kirildan lotinga",
    "lotindan kirilga",
    "o'zbek kiril lotin",
    "uzbek cyrillic latin",
    "uzbek transliteration",
    "cyrillic to latin uzbek",
    "latin to cyrillic uzbek",
    "docx kiril lotin",
    "kirillotin",
    "кирил лотин",
    "лотин кирил",
    "кирил лотин конвертор",
    "транслитерация",
  ],
  authors: [{ name: AUTHOR_HANDLE, url: AUTHOR_URL }],
  creator: AUTHOR_HANDLE,
  publisher: SITE_NAME,
  category: "utilities",
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    type: "website",
    locale: "uz_UZ",
    alternateLocale: ["en_US", "ru_RU"],
    url: SITE_URL,
    siteName: `${SITE_NAME} — ${SITE_BRAND}`,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_BRAND} — ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE_TWITTER_HANDLE,
    creator: SITE_TWITTER_HANDLE,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    yandex: "e208caae4409ea30",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sitewideJsonLd = getSitewideJsonLd();

  return (
    <html lang="uz" className={`${sans.variable} ${wordmark.variable} overflow-x-clip`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TAKE_SHARED_TEXT_SCRIPT }} />
        <link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Kiril Lotin" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="msvalidate.01" content="A88DB37AEDF322618E3FE5453413C5A1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(sitewideJsonLd) }}
        />
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="lazyOnload"
            />
            {/* Before the file above: keeps events in a queue until it loads. */}
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
      </head>
      <body className="font-sans bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 antialiased min-h-screen w-full max-w-full overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-primary-700 focus:rounded-lg focus:shadow-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
        >
          Asosiy qismga oʻtish
        </a>
        <ThemeProvider>
          <LanguageProvider>
            <ToastProvider>
              {children}
              <PWAHandler />
              <ToastContainer />
            </ToastProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
