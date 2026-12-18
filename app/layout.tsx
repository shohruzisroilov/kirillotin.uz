import type { Metadata, Viewport } from "next";
import { Onest, Source_Serif_4 } from "next/font/google";
import Script from "next/script";
import { ToastProvider } from "@/components/ToastContext";
import { ToastContainer } from "@/components/ToastContainer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageContext";
import { PWAHandler } from "@/components/PWAHandler";
import { getSitewideJsonLd } from "@/lib/schema";
import {
  AUTHOR_HANDLE,
  AUTHOR_URL,
  DEFAULT_OG_IMAGE,
  SITE_BRAND,
  SITE_NAME,
  SITE_TWITTER_HANDLE,
  SITE_URL,
} from "@/lib/site";
import "../globals.css";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";

// UI and body text: Onest, a sans drawn Cyrillic-first (Ў, Қ, Ғ, Ҳ, ʻ render natively).
const sans = Onest({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  display: "swap",
  variable: "--font-sans",
});

// Headlines and type specimens: Source Serif 4, a book face with optical
// sizes that, unlike Literata, also draws Ҳ ҳ (checked for every Uzbek letter).
const display = Source_Serif_4({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  display: "swap",
  variable: "--font-display",
  axes: ["opsz"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f1" },
    { media: "(prefers-color-scheme: dark)", color: "#131311" },
  ],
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
    <html lang="uz" className={`${sans.variable} ${display.variable} overflow-x-clip`} suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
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
        {GTM_ID && (
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `}
          </Script>
        )}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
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
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              className="hidden"
              title="Google Tag Manager"
            />
          </noscript>
        )}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-600 focus:text-white focus:rounded-lg focus:shadow-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
        >
          Asosiy mazmunga oʻtish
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
