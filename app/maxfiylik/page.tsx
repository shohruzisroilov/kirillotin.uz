import type { Metadata } from "next";
import { CONTAINER, PageBand } from "@/components/home/PageBand";
import { SiteShell } from "@/components/home/SiteShell";
import { buildPageMetadata } from "@/lib/seo";
import { AUTHOR_TELEGRAM } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Maxfiylik",
  description:
    "Kirillotin.uz matn va fayllaringiz bilan nima qiladi, brauzeringizda nimani saqlaydi va qanday statistika yigʻadi.",
  path: "/maxfiylik",
  alternateLocales: [],
});

export default function MaxfiylikPage() {
  return (
    <SiteShell>
      <main id="main" className="flex-1 w-full min-w-0">
        <PageBand title="Maxfiylik" lead="Matn va fayllaringiz hech qayerga yuborilmaydi." />
        <div className={`${CONTAINER} mt-10`}>
          <div className="prose prose-slate sm:prose-lg dark:prose-invert max-w-3xl prose-headings:font-semibold prose-a:text-primary-700 dark:prose-a:text-primary-300">
          <h2>Matn va fayllar</h2>
          <p>
            Matn va fayllaringiz telefon yoki kompyuteringizning oʻzida oʻgiriladi va hech qayerga yuborilmaydi. Shu sababli ularni
            men ham koʻra olmayman.
          </p>
          <p>
            «Yuborish» tugmasi bosilganda matn havolaning ichiga joylanadi. U saytda saqlanmaydi, lekin havolani olgan har bir
            kishi matnni oʻqiy oladi.
          </p>
          <h2>Telefon yoki kompyuteringizda saqlanadigan maʼlumotlar</h2>
          <p>
            Yozgan matningiz faqat oʻz qurilmangizda saqlanadi va sahifani yopib ochganda ham yoʻqolmaydi. Uni X tugmasi bilan
            oʻchirish mumkin. Tanlangan til, alifbo va rang ham eslab qolinadi. Umumiy kompyuterdan foydalansangiz, ish tugagach
            matnni oʻchirishingizni soʻrayman.
          </p>
          <h2>Tashriflar statistikasi</h2>
          <p>
            Saytga tashriflar soni Google Analytics orqali hisoblanadi. Unda ochilgan sahifa, bosilgan tugma, qurilma turi va
            davlat koʻrinadi. Buning uchun Google cookie deb ataladigan kichik fayllardan foydalanadi. Matningizning oʻzi
            statistikaga yuborilmaydi, faqat qaysi alifbodan qaysi alifboga oʻgirilgani va belgilar soni yuboriladi.
          </p>
          <h2>Murojaat uchun</h2>
          <p>
            Maxfiylik boʻyicha savollaringiz boʻlsa, Telegram orqali murojaat qiling: <a href={AUTHOR_TELEGRAM} target="_blank" rel="noopener noreferrer">@Shohruz_Isroilov</a>.
          </p>
          <p>Oxirgi yangilanish: 2026-yil 25-dekabr.</p>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
