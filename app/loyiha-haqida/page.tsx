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
              Kirillotin.uz — oʻzbekcha matn va fayllarni kirilldan lotinga hamda lotindan kirillga oʻgiradigan bepul sayt.{" "}
              <Link href="/yangi-lotin-alifbosi">Yangi lotin alifbosi</Link> (Ö, Ğ, Ş, Ç) ham bor. Saytni men,{" "}
              <a href={AUTHOR_LINKEDIN} target="_blank" rel="noopener noreferrer author">
                {AUTHOR_NAME}
              </a>
              , 2026-yilda yaratdim.
            </p>
            <h2>Sayt imkoniyatlari</h2>
            <ul>
              <li>Matn yozilishi bilan oʻgiriladi, qaysi alifboda yozilgani avtomatik aniqlanadi.</li>
              <li>
                <Link href="/word-kiril-lotin">Word</Link>, <Link href="/excel-kiril-lotin">Excel</Link> va PowerPoint fayllar jadval va rasmlari
                bilan oʻgiriladi.
              </li>
              <li>
                <Link href="/ism-familiya-lotincha">Ism-familiyaning</Link> lotincha yozilishini koʻrish va{" "}
                <Link href="/matn-tekshirish">matndagi</Link> aralash harflarni tuzatish mumkin.
              </li>
            </ul>
            <h2>Matn va fayllaringiz xavfsizligi</h2>
            <p>
              Matn va fayllaringiz hech qayerga yuborilmaydi, telefon yoki kompyuteringizning oʻzida oʻgiriladi. Ularni men ham
              koʻra olmayman. Batafsil: <Link href="/maxfiylik">Maxfiylik</Link>.
            </p>
            <h2>Murojaat uchun</h2>
            <p>
              Baʼzi soʻzlar xato oʻgirilishi mumkin. Sayt boʻyicha kamchilik yoki takliflaringiz boʻlsa, Telegram orqali murojaat
              qiling:{" "}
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
              Sayt muallifi. Sayt boʻyicha kamchilik yoki takliflaringiz boʻlsa, Telegram orqali murojaat qiling.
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
