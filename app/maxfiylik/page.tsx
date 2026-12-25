import type { Metadata } from "next";
import { CONTAINER, PageBand } from "@/components/home/PageBand";
import { SiteShell } from "@/components/home/SiteShell";
import { buildPageMetadata } from "@/lib/seo";
import { AUTHOR_TELEGRAM } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Maxfiylik",
  description:
    "Kirillotin.uz matn va fayllaringiz bilan nima qiladi, telefon yoki kompyuteringizda nimani saqlaydi va qanday statistika yigʻadi.",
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
          <p>Hammasi telefon yoki kompyuteringizning oʻzida oʻgiriladi. Yozganingizni sayt egasi ham koʻrmaydi.</p>
          <p>
            «Yuborish» tugmasini bossangiz, matn havolaning ichiga yoziladi. Havola kimda boʻlsa, matnni oʻsha oʻqiy oladi.
          </p>
          <h2>Telefon yoki kompyuteringizda nima saqlanadi</h2>
          <p>
            Yozgan matningiz va siz tanlagan til, alifbo, rang saqlanadi. Shuning uchun sahifani yopib ochsangiz ham matn joyida turadi. Uni X
            tugmasi bilan oʻchirasiz. Kompyuterdan boshqalar ham foydalansa, ishingiz tugagach matnni oʻchirib qoʻying.
          </p>
          <h2>Telegram bot</h2>
          <p>
            @kirillotinuz_bot ga yuborgan matn va fayllaringiz Telegram orqali saytga keladi va shu yerda oʻgiriladi. Sayt ularni saqlamaydi,
            lekin ular Telegramdagi suhbatingizda qoladi. Maxfiy hujjatlarni botda emas, saytning oʻzida oʻgiring.
          </p>
          <h2>Google Analytics</h2>
          <p>
            Saytga necha kishi kirgani Google Analytics orqali sanaladi. Unda qaysi sahifa ochilgani, qaysi tugma bosilgani, qaysi
            davlatdan va telefondanmi yoki kompyuterdanmi kirilgani koʻrinadi. Google buning uchun cookie fayllaridan foydalanadi. Matningizning oʻzi u
            yerga yuborilmaydi, faqat qaysi alifbodan qaysisiga oʻgirilgani va nechta belgi borligi yuboriladi.
          </p>
          <h2>Savolingiz boʻlsa</h2>
          <p>
            Telegram orqali murojaat qiling: <a href={AUTHOR_TELEGRAM} target="_blank" rel="noopener noreferrer">@Shohruz_Isroilov</a>.
          </p>
          <p>Oxirgi yangilanish: 2026-yil 25-dekabr.</p>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
