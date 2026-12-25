import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ConverterTool } from "@/components/tools/ConverterTool";
import { ToolPageLayout, type ToolFaq } from "@/components/tools/ToolPageLayout";
import { getToolPageJsonLd } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/excel-kiril-lotin";
const TITLE = "Excel faylni kirildan lotinga oʻgirish (.xlsx) — bepul";
const DESCRIPTION =
  "Excel (.xlsx) jadvalni kirildan lotinga yoki lotindan kirilga toʻliq oʻgiring: formula, raqam va ranglar joyida qoladi. Fayl hech qayerga yuborilmaydi.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  useAbsoluteTitle: true,
  alternateLocales: [],
  keywords: [
    "excel kiril lotin",
    "excel lotin kirill",
    "kiril lotin excel",
    "excel кирил лотин",
    "excel kirildan lotinga",
    "xlsx kiril lotin",
  ],
});

const FAQS: ToolFaq[] = [
  {
    q: "Formulalar buzilmaydimi?",
    a: "Yoʻq, ishlayveradi. Formula ichida «Тошкент» kabi soʻz boʻlsa, u ham katakdagisi bilan birga oʻgiriladi.",
  },
  {
    q: "Eski .xls faylni oʻgirsa boʻladimi?",
    a: "Avval Excel dasturida ochib, «Boshqa nom bilan saqlash» orqali .xlsx qilib saqlang. Keyin shu yerga tashlang.",
  },
  {
    q: "Faylimni boshqalar koʻradimi?",
    a: "Yoʻq, men ham koʻrmayman. Fayl hech qayerga yuborilmaydi, telefon yoki kompyuteringizning oʻzida oʻgiriladi.",
  },
];

export default function ExcelKirilLotinPage() {
  return (
    <>
      <JsonLd
        data={getToolPageJsonLd({
          path: PATH,
          name: "Excel faylni kiril-lotinga oʻgirish",
          description: DESCRIPTION,
          breadcrumb: "Excel fayl (.xlsx)",
          faqs: FAQS,
        })}
      />
      <ToolPageLayout
        breadcrumb="Excel fayl (.xlsx)"
        title="Excel faylni kirildan lotinga oʻgirish"
        tool={<ConverterTool from="cyrillic" to="latin-old" fileFirst="xlsx" />}
        faqs={FAQS}
        article={
          <>
            <h2>Nima oʻgiriladi, nima joyida qoladi</h2>
            <p>
              Kataklar, ustun nomlari, izohlar va diagrammadagi yozuvlar oʻgiriladi. Raqam, sana, rang va 00125 ga oʻxshagan
              kodlar oʻz holicha qoladi. Varaq nomlari ham oʻzgarmaydi, chunki formulalar ularga bogʻlangan.
            </p>
            <h2>Yuklab olgach, bir koʻrib chiqing</h2>
            <p>
              Lotindan kirilga oʻgirsangiz, «Samsung» yoki «kg» ham kirillcha boʻlib qoladi. Ismlarga ham qarang: Йўлдошев lotinda
              Yoʻldoshev boʻladi, pasportda esa Yuldashev turgan boʻlishi mumkin.
            </p>
            <p>
              Word hujjat boʻlsa, <Link href="/word-kiril-lotin">Word faylni oʻgirish</Link> sahifasi bor.
            </p>
          </>
        }
      />
    </>
  );
}
