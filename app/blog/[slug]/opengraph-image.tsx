import { getPost } from "@/lib/posts";
import { convertText } from "@/lib/converter";
import { formatPostDate } from "@/lib/formatDate";
import { LetterKeys, OG_SIZE, Sheets, renderOgCard } from "@/lib/og";

export const alt = "Kirillotin.uz maqolalari";
export const size = OG_SIZE;
export const contentType = "image/png";

/** Letters each article is about, shown as keyboard keys. Articles in neither list get DEFAULT_LETTERS. */
const LETTERS: Record<string, string[]> = {
  "uzbek-alifbosi-qoidalari": ["Ў", "Oʻ"],
  "kiril-lotin-nima-farqi": ["Ш", "Sh"],
  "yangi-lotin-alifbosi-islohoti": ["Ö", "Ğ", "Ş", "Ç"],
  "ozbek-klaviaturasi-o-va-g-yozish": ["Oʻ", "Gʻ"],
  "yangi-alifbo-klaviaturasi": ["Ö", "Ğ", "Ş", "Ç"],
  "ng-harfi-yangi-alifboda": ["Ng"],
  "tutuq-belgisi-bor-sozlar": ["Aʼ"],
};
const DEFAULT_LETTERS = ["Қ", "Q"];

/** Articles about a file or a paper show that paper, with its name on it. */
const PAPERS: Record<string, string> = {
  "txt-kirildan-lotinga": "TXT",
  "rasmiy-xat-lotinda": "Xat",
  "pdf-kirildan-lotinga": "PDF",
  "yangi-alifbo-hujjatlar-almashtiriladimi": "ID",
};

export default async function BlogPostOG({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post ? convertText(post.title, "cyrillic", "latin-old") : "Kiril Lotin Konvertor blogi";
  const paper = PAPERS[slug];

  return renderOgCard({
    title,
    titleSize: title.length > 45 ? 56 : 66,
    note: post ? ["Shohruz Isroilov", formatPostDate(post.updated ?? post.date, "uz-lat")] : ["kirillotin.uz/blog"],
    artWidth: 530,
    art: paper ? <Sheets name={paper} /> : <LetterKeys letters={LETTERS[slug] ?? DEFAULT_LETTERS} />,
  });
}
