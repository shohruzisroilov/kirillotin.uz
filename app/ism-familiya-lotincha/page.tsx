import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { NameTool } from "@/components/tools/NameTool";
import { ToolPageLayout, type ToolFaq } from "@/components/tools/ToolPageLayout";
import { getToolPageJsonLd } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/ism-familiya-lotincha";
const TITLE = "Ism-familiyani lotincha yozish — kirill va lotinda | Kirillotin.uz";
const DESCRIPTION =
  "Ism, familiya va otasining ismini lotin va kirill yozuvida toʻgʻri yozing: rasmiy shakl, katta harfda va email uchun belgisiz variant. Bepul, brauzerda.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  useAbsoluteTitle: true,
  alternateLocales: [],
  keywords: [
    "ism familiya lotincha",
    "ismni lotincha yozish",
    "familiya lotinda",
    "исм фамилия лотинча",
    "фамилия на латинице узбекский",
  ],
});

const FAQS: ToolFaq[] = [
  {
    q: "Ўринбоев lotinda qanday yoziladi?",
    a: "Oʻrinboyev. Ў — Oʻ boʻladi, unlidan keyingi Е esa Ye: -боев → -boyev. Konvertor bu qoidani avtomatik qoʻllaydi.",
  },
  {
    q: "Pasportdagi yozilish ham shunday boʻladimi?",
    a: "Shart emas. Pasport va xalqaro hujjatlarda ism koʻpincha belgilarsiz yoki boshqa qoida bilan yoziladi va uni hujjatni bergan idora belgilaydi. Hujjatdagi yozilishni oʻzgartirmang — bu vosita yangi matn yozish uchun.",
  },
  {
    q: "«Belgisiz» shakl nima uchun kerak?",
    a: "Email manzil, login va baʼzi onlayn anketalar ʻ va ʼ belgisini qabul qilmaydi. Shunday joylar uchun Oʻ — O, Gʻ — G qilib yozilgan variant beriladi.",
  },
];

export default function IsmFamiliyaPage() {
  return (
    <>
      <JsonLd
        data={getToolPageJsonLd({
          path: PATH,
          name: "Ism-familiyani lotincha yozish",
          description: DESCRIPTION,
          breadcrumb: "Ism-familiya lotincha",
          faqs: FAQS,
        })}
      />
      <ToolPageLayout
        slug="ism-familiya-lotincha"
        breadcrumb="Ism-familiya lotincha"
        title="Ism-familiyani lotincha yozish"
        lead="Ismni kirill yoki lotinda yozing — rasmiy lotin shakli, katta harfdagi varianti, belgisiz varianti va kirillchasi birdaniga chiqadi."
        leadCyrillic="Исм-фамилияни лотинча ва кирилча ёзиш."
        tool={<NameTool />}
        faqs={FAQS}
        article={
          <>
            <h2>Ismlarda koʻp uchraydigan xatolar</h2>
            <ul>
              <li>
                <strong>-ев / -ева</strong> qoʻshimchasi unlidan keyin <strong>-yev / -yeva</strong> (Алиев →
                Aliyev), undoshdan keyin <strong>-ev / -eva</strong> boʻladi (Тошева → Tosheva).
              </li>
              <li>
                <strong>Ғ va Ў</strong> belgisiz yozilmaydi: Ғайрат → Gʻayrat, «Gayrat» — faqat email uchun.
              </li>
              <li>
                <strong>Х va Ҳ</strong> farqlanadi: Хуршид → Xurshid, Ҳасан → Hasan. Batafsil:{" "}
                <Link href="/blog/x-va-h-farqi">X va H farqi</Link>.
              </li>
            </ul>
            <p>
              Butun matnni oʻgirish uchun <Link href="/kirildan-lotinga">kirildan lotinga</Link> sahifasidan
              foydalaning.
            </p>
          </>
        }
      />
    </>
  );
}
