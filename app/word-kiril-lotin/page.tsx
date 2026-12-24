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
    a: "Yoʻq. Fayl hech qayerga yuborilmaydi. U telefon yoki kompyuteringizning oʻzida oʻgiriladi.",
  },
  {
    q: "Qanday fayllar toʻgʻri keladi?",
    a: "Word (.docx), Excel (.xlsx), PowerPoint (.pptx) va .txt fayllar, 10 MB gacha. Eski .doc faylni avval Word dasturida oching va «Boshqa nom bilan saqlash» orqali .docx qilib saqlang.",
  },
  {
    q: "PDF faylni oʻgirsa boʻladimi?",
    a: "Toʻgʻridan-toʻgʻri yoʻq, lekin yoʻli bor. PDF faylni Word dasturida oching, .docx qilib saqlang va shu yerga yuklang.",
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
        wide
        breadcrumb="Word fayl (.docx)"
        title="Word faylni kirildan lotinga oʻgirish"
        tool={<ConverterTool from="cyrillic" to="latin-old" fileFirst />}
        faqs={FAQS}
        article={
          <>
            <h2>Nega Word dasturining oʻzida almashtirib boʻlmaydi</h2>
            <p>
              Word bitta harfni boshqa bitta harfga almashtira oladi, xolos. Oʻzbekchada esa bitta harf har xil yoziladi:
              Е baʼzan E, baʼzan Ye boʻladi. Bu sayt soʻzga butunligicha qaraydi va toʻgʻri harfni qoʻyadi.
            </p>
            <p>
              Jadval uchun <Link href="/excel-kiril-lotin">Excel faylni oʻgirish</Link> sahifasi bor. Faqat matn boʻlsa, <Link href="/kirildan-lotinga">kirildan lotinga</Link> sahifasini oching.
            </p>
          </>
        }
      />
    </>
  );
}
