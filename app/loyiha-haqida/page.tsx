import type { Metadata } from "next";
import Link from "next/link";
import { CONTAINER, PageBand, WITH_ASIDE } from "@/components/home/PageBand";
import { SiteShell } from "@/components/home/SiteShell";
import { AUTHOR_PERSON_LD } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { AUTHOR_LINKEDIN, AUTHOR_NAME, AUTHOR_TELEGRAM, SITE_URL } from "@/lib/site";

const PATH = "/loyiha-haqida";
const DESCRIPTION =
  "Kirillotin.uz — oʻzbekcha matn, Word va Excel fayllarni kirill, lotin va yangi lotin alifbosiga oʻgiradigan bepul sayt. Uni kim yaratgani va qanday ishlashi.";

export const metadata: Metadata = buildPageMetadata({
  title: "Loyiha haqida",
  description: DESCRIPTION,
  path: PATH,
  alternateLocales: [],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}${PATH}#webpage`,
      url: `${SITE_URL}${PATH}`,
      name: "Kirillotin.uz loyihasi haqida",
      description: DESCRIPTION,
      inLanguage: "uz",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#org` },
      author: AUTHOR_PERSON_LD,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}${PATH}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Bosh sahifa", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Loyiha haqida", item: `${SITE_URL}${PATH}` },
      ],
    },
  ],
};

export default function LoyihaHaqidaPage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main" className="flex-1 w-full min-w-0">
        <PageBand title="Loyiha haqida" />
        <div className={`${CONTAINER} mt-10`}>
          <div className={WITH_ASIDE}>
          <div className="prose prose-slate sm:prose-lg dark:prose-invert max-w-3xl prose-headings:font-semibold prose-a:text-primary-700 dark:prose-a:text-primary-300">
            <h2>Kirillotin.uz nima?</h2>
            <p>
              Men{" "}
              <a href={AUTHOR_LINKEDIN} target="_blank" rel="noopener noreferrer author">
                {AUTHOR_NAME}
              </a>
              , bu saytni oʻzim yasaganman. Kirilldagi matnni lotinga, lotindagisini kirillga oʻgirib beradi.{" "}
              <Link href="/yangi-lotin-alifbosi">Yangi lotinga</Link> (Ö, Ğ, Ş, Ç) ham oʻgiradi. Saytni 2026-yilda ochdim,
              hammasi tekin.
            </p>
            <h2>Nima qilsa boʻladi?</h2>
            <ul>
              <li>Matnni yozsangiz, shu zahoti oʻgiriladi. Kirillmi yoki lotinmi, sayt oʻzi ajratadi.</li>
              <li>
                <Link href="/word-kiril-lotin">Word</Link>, <Link href="/excel-kiril-lotin">Excel</Link> va PowerPoint fayl tashlasangiz ham boʻladi. Jadval va rasmlar
                joyida qoladi.
              </li>
              <li>
                <Link href="/ism-familiya-lotincha">Ism-familiyangizni</Link> lotincha yozib beradi,{" "}
                <Link href="/matn-tekshirish">matndagi</Link> adashib ketgan harflarni topadi.
              </li>
            </ul>
            <h2>Matningiz oʻzingizda qoladi</h2>
            <p>
              Yozganingizni men ham koʻrmayman. Matn va fayl hech qayerga yuborilmaydi, telefon yoki kompyuteringizning oʻzida
              oʻgiriladi. Batafsil: <Link href="/maxfiylik">Maxfiylik</Link>.
            </p>
            <h2>Xato chiqsa, yozing</h2>
            <p>
              Sayt har bir soʻzni ham toʻgʻri oʻgiravermaydi. Xato koʻrsangiz yoki taklifingiz boʻlsa, Telegramda yozing,
              tuzataman:{" "}
              <a href={AUTHOR_TELEGRAM} target="_blank" rel="noopener noreferrer">
                @Shohruz_Isroilov
              </a>
              .
            </p>
          </div>
          <aside className="card p-5 sm:p-6">
            <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-600 text-xl font-semibold text-white">
              SI
            </span>
            <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-slate-50">{AUTHOR_NAME}</h2>
            <p className="mt-1 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Saytni oʻzim yasaganman, oʻzim yuritaman. Savol boʻlsa, yozing.
            </p>
            <a href={AUTHOR_TELEGRAM} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 h-11 px-4 text-[15px]">
              Telegramda yozish
            </a>
          </aside>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
