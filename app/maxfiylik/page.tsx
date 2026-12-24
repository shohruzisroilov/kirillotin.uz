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
        <PageBand title="Maxfiylik" lead="Matn va fayllaringiz bilan nima boʻladi." />
        <div className={`${CONTAINER} mt-10`}>
          <div className="prose prose-slate sm:prose-lg dark:prose-invert max-w-3xl prose-headings:font-semibold prose-a:text-primary-700 dark:prose-a:text-primary-300">
          <h2>Matn va fayllar</h2>
          <p>
            Matningiz va fayllaringiz hech qayerga yuborilmaydi. Ular telefon yoki kompyuteringizning oʻzida oʻgiriladi.
          </p>
          <p>
            «Yuborish» tugmasi matnni havolaning ichiga joylaydi. U bizda saqlanmaydi, lekin havolani olgan har bir odam
            matnni oʻqiy oladi.
          </p>
          <h2>Telefon yoki kompyuteringizda nima qoladi</h2>
          <p>
            Yozgan matningiz oʻzingizda saqlanib turadi, sahifani yopib ochsangiz ham yoʻqolmaydi. X tugmasi uni
            oʻchiradi. Tanlagan til, harflar va rang ham eslab qolinadi. Kompyuter umumiy boʻlsa, ishingiz tugagach matnni
            oʻchirib keting.
          </p>
          <h2>Nimani sanaymiz</h2>
          <p>
            Saytga necha kishi kirganini Google Analytics orqali sanaymiz: qaysi sahifa ochilgani,
            telefonmi yoki kompyutermi, qaysi davlatdan va qaysi tugma bosilgani. Buning uchun Google cookie degan kichik
            fayllardan foydalanadi. Matningizning oʻzi u yerga tushmaydi, faqat qaysi harflardan qaysisiga oʻgirilgani va
            belgilar soni tushadi.
          </p>
          <h2>Chrome kengaytmasi</h2>
          <p>
            Kengaytma ham matnni kompyuteringizning oʻzida oʻgiradi. U hech qanday maʼlumot yigʻmaydi va hech qayerga
            yubormaydi. Faqat oxirgi tanlagan yozuvingiz brauzeringizda eslab qolinadi.
          </p>
          <h2>Savol boʻlsa</h2>
          <p>
            Telegramda yozing: <a href={AUTHOR_TELEGRAM} target="_blank" rel="noopener noreferrer">@Shohruz_Isroilov</a>.
          </p>
          <p>Oxirgi yangilanish: 2026-yil 25-dekabr.</p>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
