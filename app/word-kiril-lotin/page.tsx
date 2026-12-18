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
    q: "Hujjatning formati buziladimi?",
    a: "Yoʻq. Faqat matn harflari almashtiriladi: shrift, oʻlcham, rang, qalin va kursiv yozuv, jadvallar, rasmlar va sahifa tuzilishi oʻz holicha qoladi.",
  },
  {
    q: "Faylim internetga yuklanadimi?",
    a: "Yoʻq. Fayl brauzeringizning oʻzida ochiladi va oʻgiriladi. Hech qanday serverga yuborilmaydi, shuning uchun maxfiy hujjatlar bilan ham ishlash mumkin.",
  },
  {
    q: "Qanday fayllar qoʻllab-quvvatlanadi?",
    a: ".docx (Word 2007 va undan keyingi) va .txt fayllar, 5 MB gacha. Eski .doc faylni Word'da «Saqlash» → .docx qilib saqlab, keyin yuklang.",
  },
  {
    q: "PDF yoki Excel faylni oʻgirsa boʻladimi?",
    a: "Toʻgʻridan-toʻgʻri emas. PDF'ni Word'da ochib .docx qilib saqlang, Excel jadvalidagi matnni esa nusxalab konvertorga qoʻying.",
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
        slug="word-kiril-lotin"
        wide
        breadcrumb="Word fayl (.docx)"
        title="Word faylni kirildan lotinga oʻgirish"
        lead="«Fayl» tugmasini bosing yoki .docx hujjatni oynaga tashlang. Oʻgirilgan nusxani .docx holida yuklab olasiz — formatlash oʻzgarmaydi."
        leadCyrillic="Word файлни кирилдан лотинга ёки лотиндан кирилга ўгириш, форматлаш сақланади."
        tool={<ConverterTool from="cyrillic" to="latin-old" />}
        faqs={FAQS}
        article={
          <>
            <h2>Uch qadamda</h2>
            <ol>
              <li>.docx faylni yuklang — yozuvi avtomatik aniqlanadi (kirill yoki lotin).</li>
              <li>Kerak boʻlsa, oʻng tomondagi yozuvni tanlang: lotin, kirill yoki yangi lotin.</li>
              <li>«Yuklab olish» tugmasini bosing — tayyor hujjat kompyuteringizga saqlanadi.</li>
            </ol>
            <h2>Nega «Word ichida» almashtirish ishlamaydi</h2>
            <p>
              Word'ning «Topish va almashtirish» funksiyasi harfni harfga almashtiradi. Oʻzbek yozuvida esa bitta
              harf vaziyatga qarab har xil yoziladi: Е — goh E, goh Ye; Ц — goh S, goh Ts. Bundan tashqari, Word
              bitta soʻzni bir nechta qismga boʻlib saqlashi mumkin. Konvertor ana shu qismlarni birga koʻrib, soʻzni
              butunligicha oʻgiradi.
            </p>
            <p>
              Batafsil qoʻllanma: <Link href="/blog/word-kiril-lotin-otkazish">Word'da kirill matnni lotinga
              oʻtkazish</Link>. Matnning oʻzi kerak boʻlsa, <Link href="/kirildan-lotinga">kirildan lotinga</Link>{" "}
              sahifasidan foydalaning.
            </p>
          </>
        }
      />
    </>
  );
}
