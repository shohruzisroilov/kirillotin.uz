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
        <PageBand title="Maxfiylik" lead="Matn va fayllaringizni men ham koʻrmayman." />
        <div className={`${CONTAINER} mt-10`}>
          <div className="prose prose-slate sm:prose-lg dark:prose-invert max-w-3xl prose-headings:font-semibold prose-a:text-primary-700 dark:prose-a:text-primary-300">
          <h2>Matn va fayllar</h2>
          <p>
            Matn ham, fayl ham hech qayerga yuborilmaydi. Hammasi telefon yoki kompyuteringizning oʻzida oʻgiriladi, shuning uchun
            men ham koʻra olmayman.
          </p>
          <p>
            «Yuborish» tugmasini bossangiz, matn havolaning ichiga joylanadi. U menda saqlanmaydi, lekin havola kimga borsa, oʻsha
            odam matnni oʻqiy oladi.
          </p>
          <h2>Telefon yoki kompyuteringizda nima qoladi</h2>
          <p>
            Yozgan matningiz oʻzingizda turadi, sahifani yopib ochsangiz ham yoʻqolmaydi. Oʻchirish uchun X tugmasini bosing.
            Tanlagan til, harflar va rang ham eslab qolinadi. Kompyuter birovniki boʻlsa, ketishdan oldin matnni oʻchirib
            qoʻying.
          </p>
          <h2>Nimani sanayman</h2>
          <p>
            Saytga necha kishi kirganini bilish uchun Google Analytics ishlataman. Unda qaysi sahifa ochilgani, qaysi tugma
            bosilgani, telefonmi yoki kompyutermi va qaysi davlatdan kirilgani koʻrinadi. Buning uchun Google cookie degan
            kichik fayllardan foydalanadi. Matningizning oʻzi u yerga tushmaydi, faqat qaysi harflardan qaysisiga oʻgirilgani
            va belgilar soni tushadi.
          </p>
          <h2>Savol boʻlsa</h2>
          <p>
            Telegramda yozing, oʻzim javob beraman: <a href={AUTHOR_TELEGRAM} target="_blank" rel="noopener noreferrer">@Shohruz_Isroilov</a>.
          </p>
          <p>Oxirgi yangilanish: 2026-yil 25-dekabr.</p>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
