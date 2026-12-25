import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ConverterTool } from "@/components/tools/ConverterTool";
import { ToolPageLayout, type ToolFaq } from "@/components/tools/ToolPageLayout";
import { getToolPageJsonLd } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/word-kiril-lotin";
const TITLE = "Word faylni kirildan lotinga oʻgirish (.docx) — bepul";
const DESCRIPTION =
  "Word (.docx) hujjatni kirildan lotinga yoki lotindan kirilga oʻgiring: shrift, rang, jadval va sahifa tuzilishi saqlanadi. Fayl serverga yuklanmaydi.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  useAbsoluteTitle: true,
  alternateLocales: [],
  keywords: [
    "word kiril lotin",
    "kiril lotin fayl",
    "krill to lotin word",
    "кирил лотин файл",
    "кирилл лотин перевод word",
    "docx kiril lotin",
  ],
});

const FAQS: ToolFaq[] = [
  {
    q: "Faylimni boshqalar koʻradimi?",
    a: "Yoʻq. Fayl telefon yoki kompyuteringizning oʻzida oʻgiriladi va hech qayerga yuborilmaydi.",
  },
  {
    q: "Qanday fayllar toʻgʻri keladi?",
    a: "Word (.docx), Excel (.xlsx), PowerPoint (.pptx) va .txt, 10 MB gacha. Eski .doc faylni avval Word dasturida ochib, «Boshqa nom bilan saqlash» orqali .docx qilib saqlang.",
  },
  {
    q: "PDF faylni oʻgirsa boʻladimi?",
    a: "PDF toʻgʻridan-toʻgʻri qabul qilinmaydi. Uni Word dasturida oching, .docx qilib saqlang va shu sahifaga yuklang.",
  },
];

export default function WordKirilLotinPage() {
  return (
    <>
      <JsonLd
        data={getToolPageJsonLd({
          path: PATH,
          name: "Word faylni kiril-lotinga oʻgirish",
          description: DESCRIPTION,
          breadcrumb: "Word fayl (.docx)",
          faqs: FAQS,
        })}
      />
      <ToolPageLayout
        breadcrumb="Word fayl (.docx)"
        title="Word faylni kirildan lotinga oʻgirish"
        tool={<ConverterTool from="cyrillic" to="latin-old" fileFirst="docx" />}
        faqs={FAQS}
        article={
          <>
            <h2>Nega Word dasturining oʻzida almashtirib boʻlmaydi</h2>
            <p>
              Word dasturi faqat bitta harfni boshqasiga almashtira oladi. Oʻzbek tilida esa Е harfi oʻrniga qarab E yoki Ye deb
              yoziladi, shuning uchun xatolar yuzaga keladi. Sayt har bir soʻzni butunligicha tahlil qiladi.
            </p>
            <p>
              Jadvallar uchun <Link href="/excel-kiril-lotin">Excel faylni oʻgirish</Link> sahifasidan, qisqa matn uchun{" "}
              <Link href="/kirildan-lotinga">kirildan lotinga</Link> sahifasidan foydalaning.
            </p>
          </>
        }
      />
    </>
  );
}
