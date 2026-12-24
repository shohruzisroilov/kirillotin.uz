import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { TextToolsPanel } from "@/components/tools/TextToolsPanel";
import { ToolPageLayout, type ToolFaq } from "@/components/tools/ToolPageLayout";
import { getToolPageJsonLd } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const PATH = "/soz-sanash";
const NAME = "Soʻz va belgi sanash";
const DESCRIPTION =
  "Matndagi soʻz, belgi va qatorlarni onlayn sanang. Ortiqcha boʻsh joy, boʻsh va takror qatorlarni bir bosishda oʻchiring. Kirill va lotin matn uchun, bepul.";

export const metadata: Metadata = buildPageMetadata({
  title: "Soʻz va belgi sanash onlayn: matnni tozalash",
  description: DESCRIPTION,
  path: PATH,
  useAbsoluteTitle: true,
  alternateLocales: [],
  keywords: ["soʻz sanash", "belgi sanash", "harf sanash", "matn tozalash", "сўз санаш", "белги санаш"],
});

const FAQS: ToolFaq[] = [
  {
    q: "Boʻsh joy belgi hisoblanadimi?",
    a: "«Hamma belgilar» soniga boʻsh joy ham qoʻshiladi. «Boʻsh joysiz» soniga esa qoʻshilmaydi.",
  },
  {
    q: "Oʻ va Gʻ nechta belgi?",
    a: "Ikkitadan sanaladi: harf va uning ʻ belgisi. Sh, Ch va Ng ham ikkitadan. Kirillda Ў, Ғ, Ш, Ч bittadan, shuning uchun lotincha matn uzunroq chiqadi.",
  },
];

export default function SozSanashPage() {
  return (
    <>
      <JsonLd data={getToolPageJsonLd({ path: PATH, name: NAME, description: DESCRIPTION, breadcrumb: NAME, faqs: FAQS })} />
      <ToolPageLayout
        breadcrumb={NAME}
        title={NAME}
        lead="Matnni yozing yoki qoʻying, nechta soʻz va belgi borligi darhol chiqadi."
        tool={<TextToolsPanel />}
        faqs={FAQS}
        article={
          <p>
            Alohida turgan tire va nuqtalar soʻz deb sanalmaydi. Matnda kirill va lotin harflari aralashib qolgan boʻlsa,{" "}
            <Link href="/matn-tekshirish">matnni tekshirish</Link> sahifasini, harflarni almashtirish uchun{" "}
            <Link href="/">bosh sahifani</Link> oching.
          </p>
        }
      />
    </>
  );
}
