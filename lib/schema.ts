import {
  AUTHOR_GITHUB,
  AUTHOR_LINKEDIN,
  AUTHOR_NAME,
  AUTHOR_TELEGRAM,
  AUTHOR_URL,
  DEFAULT_OG_IMAGE,
  LOGO_URL,
  SITE_BRAND,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

export const AUTHOR_PERSON_LD = {
  "@type": "Person",
  name: AUTHOR_NAME,
  url: AUTHOR_URL,
  jobTitle: "Software Engineer & Founder",
  sameAs: [AUTHOR_LINKEDIN, AUTHOR_GITHUB, AUTHOR_TELEGRAM],
};

export function getSitewideJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#org`,
        name: SITE_NAME,
        alternateName: [SITE_BRAND, "Кирил Лотин Конвертор"],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: LOGO_URL,
          width: 192,
          height: 192,
        },
        founder: AUTHOR_PERSON_LD,
        sameAs: [
          "https://github.com/shohruzisroilov/kirillotin.uz",
          AUTHOR_LINKEDIN,
          AUTHOR_TELEGRAM,
        ],
        knowsAbout: [
          "Uzbek Cyrillic alphabet",
          "Uzbek Latin alphabet",
          "Uzbek transliteration",
          "DOCX document script conversion",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_BRAND,
        alternateName: ["Kirillotin.uz", "Кирил Лотин Конвертор"],
        description:
          "O'zbek tilidagi matn va .docx/.txt fayllarni Kiril va Lotin yozuvlari o'rtasida bepul onlayn konvertatsiya qilish platformasi.",
        inLanguage: ["uz", "en", "ru"],
        publisher: {
          "@id": `${SITE_URL}/#org`,
        },
      },
    ],
  };
}

export interface ConverterSchemaInput {
  url: string;
  name: string;
  description: string;
  inLanguage: string;
  howToName: string;
  steps: { name: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export function getConverterPageJsonLd({
  url,
  name,
  description,
  inLanguage,
  howToName,
  steps,
  faqs,
}: ConverterSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#webapp`,
        name,
        alternateName: ["Kiril Lotin Konvertor", "Lotin Kiril Converter", "kirillotin.uz"],
        url,
        description,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript and HTML5.",
        inLanguage,
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "UZS",
        },
        featureList: [
          "Uzbek Cyrillic to Traditional Latin (1995) conversion",
          "Uzbek Cyrillic to New Latin (2021) conversion",
          "Uzbek Latin to Cyrillic conversion",
          "Automatic script detection",
          "Client-side .txt and .docx file conversion with formatting preserved",
          "100% browser-only offline PWA processing",
        ],
        publisher: {
          "@id": `${SITE_URL}/#org`,
        },
        author: AUTHOR_PERSON_LD,
        image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
      },
      {
        "@type": "HowTo",
        "@id": `${url}#howto`,
        name: howToName,
        description,
        totalTime: "PT10S",
        step: steps.map((s, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: s.name,
          text: s.text,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}
