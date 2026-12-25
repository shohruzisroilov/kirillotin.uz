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
    a: "Yoʻq, men ham koʻrmayman. Fayl hech qayerga yuborilmaydi, telefon yoki kompyuteringizning oʻzida oʻgiriladi.",
  },
  {
    q: "Qanday fayllar toʻgʻri keladi?",
    a: "Word (.docx), Excel (.xlsx), PowerPoint (.pptx) va .txt, 10 MB gacha. Fayl eski .doc boʻlsa, avval Word dasturida ochib, «Boshqa nom bilan saqlash» orqali .docx qilib saqlang.",
  },
  {
    q: "PDF faylni oʻgirsa boʻladimi?",
    a: "Toʻgʻridan-toʻgʻri boʻlmaydi, lekin yoʻli bor. PDF faylni Word dasturida oching, .docx qilib saqlang va shu yerga tashlang.",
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
              Word bitta harfni boshqasiga almashtira oladi, xolos. Oʻzbekchada esa Е baʼzan E, baʼzan Ye boʻladi, shuning uchun
              xato chiqib ketadi. Bu yerda sayt soʻzga butunligicha qaraydi.
            </p>
            <p>
              Jadval boʻlsa, <Link href="/excel-kiril-lotin">Excel faylni oʻgirish</Link> sahifasi bor. Bir-ikki abzas matnga esa{" "}
              <Link href="/kirildan-lotinga">kirildan lotinga</Link> sahifasi qulayroq.
            </p>
          </>
        }
      />
    </>
  );
}
