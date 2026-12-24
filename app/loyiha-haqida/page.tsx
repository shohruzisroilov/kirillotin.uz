import type { Metadata } from "next";
import Link from "next/link";
import { CONTAINER, PageBand } from "@/components/home/PageBand";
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
          <div className="prose prose-slate sm:prose-lg dark:prose-invert max-w-3xl prose-headings:font-semibold prose-a:text-primary-700 dark:prose-a:text-primary-300">
            <h2>Kirillotin.uz nima?</h2>
            <p>
              Kirillotin.uz — oʻzbekcha matnni kirilldan lotinga va lotindan kirillga oʻgiradigan bepul sayt. Matnni{" "}
              <Link href="/yangi-lotin-alifbosi">yangi lotin alifbosiga</Link> (Ö, Ğ, Ş, Ç) ham oʻgiradi. Sayt 2026-yilda
              ochilgan.
            </p>
            <h2>Nimalar qila oladi?</h2>
            <ul>
              <li>Matnni yozishingiz bilan oʻgiradi, qaysi harflarda yozilganini oʻzi topadi.</li>
              <li>
                <Link href="/word-kiril-lotin">Word</Link>, <Link href="/excel-kiril-lotin">Excel</Link> va PowerPoint faylni oʻgiradi, jadval va rasmlar joyida qoladi. Oddiy matn
                (TXT) faylini ham oʻgiradi.
              </li>
              <li>
                <Link href="/ism-familiya-lotincha">Ism-familiyani</Link> lotincha yozib beradi,{" "}
                <Link href="/matn-tekshirish">matndagi</Link> adashib yozilgan harflarni topadi.
              </li>
            </ul>
            <h2>Matningiz oʻzingizda qoladi</h2>
            <p>
              Matn va fayllaringiz hech qayerga yuborilmaydi, hammasi telefon yoki kompyuteringizning oʻzida oʻgiriladi.
              Batafsil: <Link href="/maxfiylik">Maxfiylik</Link>.
            </p>
            <h2>Saytni kim yaratgan?</h2>
            <p>
              Saytni{" "}
              <a href={AUTHOR_LINKEDIN} target="_blank" rel="noopener noreferrer author">
                {AUTHOR_NAME}
              </a>{" "}
              yaratgan va yuritadi. Xato topsangiz yoki taklifingiz boʻlsa, Telegramda yozing:{" "}
              <a href={AUTHOR_TELEGRAM} target="_blank" rel="noopener noreferrer">
                @Shohruz_Isroilov
              </a>
              .
            </p>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
