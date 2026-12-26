import { convertText } from "@/lib/converter";
import { OG_SIZE, WordCards, renderOgCard } from "@/lib/og";

export const alt = "KirilLotin.uz: kirilldan lotinga va lotindan kirillga";
export const size = OG_SIZE;
export const contentType = "image/png";

/** One word in every alphabet the site converts between. */
const WORD = "Ўзбекча";

export default function OGImage() {
  return renderOgCard({
    title: "Kirilldan lotinga va lotindan kirillga",
    titleSize: 62,
    note: ["Matn, Word va Excel uchun.", "Bepul."],
    artWidth: 580,
    art: <WordCards words={[WORD, convertText(WORD, "cyrillic", "latin-old"), convertText(WORD, "cyrillic", "latin-new")]} />,
  });
}
