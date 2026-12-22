import type { ReactNode } from "react";

import { postMeta, type PostMeta } from "@/lib/postMeta";

export type Post = PostMeta & {
  content: () => ReactNode;
};

import { KirilLotinTarix } from "@/components/posts/KirilLotinTarix";
import { WordKirilLotin } from "@/components/posts/WordKirilLotin";
import { ApostrofQoidasi } from "@/components/posts/ApostrofQoidasi";
import { XvaHFarqi } from "@/components/posts/XvaHFarqi";
import { DocxKonvertatsiya } from "@/components/posts/DocxKonvertatsiya";
import { OnlaynKonvertor } from "@/components/posts/OnlaynKonvertor";
import { UzbekAlifbosiQoidalari } from "@/components/posts/UzbekAlifbosiQoidalari";
import { TxtFaylKonvertatsiya } from "@/components/posts/TxtFaylKonvertatsiya";
import { KirilLotinFarqi } from "@/components/posts/KirilLotinFarqi";
import { TransliteratsiyaNima } from "@/components/posts/TransliteratsiyaNima";
import { LotinAlifbosiIslohoti } from "@/components/posts/LotinAlifbosiIslohoti";
import { SuniyIntellektOzbekTili } from "@/components/posts/SuniyIntellektOzbekTili";
import { DavlatIshYuritishLotin } from "@/components/posts/DavlatIshYuritishLotin";
import { SeoGoogleKirilLotin } from "@/components/posts/SeoGoogleKirilLotin";
import { KirildanLotingaQollanma } from "@/components/posts/KirildanLotingaQollanma";
import { OzbekKlaviaturasi } from "@/components/posts/OzbekKlaviaturasi";
import { ImloXatolariRoyxati } from "@/components/posts/ImloXatolariRoyxati";
import { PdfExcelKirilLotin } from "@/components/posts/PdfExcelKirilLotin";
import { YangiAlifboHujjatlar } from "@/components/posts/YangiAlifboHujjatlar";
import { YangiAlifboKlaviatura } from "@/components/posts/YangiAlifboKlaviatura";
import { NgHarfi } from "@/components/posts/NgHarfi";
import { ExcelKirilLotin } from "@/components/posts/ExcelKirilLotin";
import { TutuqBelgisiSozlar } from "@/components/posts/TutuqBelgisiSozlar";
import { DasturKerakmi } from "@/components/posts/DasturKerakmi";

const contents: Record<string, () => ReactNode> = {
  "kiril-lotin-tarix-farqi": KirilLotinTarix,
  "word-kiril-lotin-otkazish": WordKirilLotin,
  "apostrof-qachon-ishlatiladi": ApostrofQoidasi,
  "x-va-h-farqi": XvaHFarqi,
  "docx-faylni-konvertatsiya-qilish": DocxKonvertatsiya,
  "onlayn-kiril-lotin-konvertor": OnlaynKonvertor,
  "uzbek-alifbosi-qoidalari": UzbekAlifbosiQoidalari,
  "txt-faylni-kiril-lotinga-otkazish": TxtFaylKonvertatsiya,
  "kiril-lotin-nima-farqi": KirilLotinFarqi,
  "transliteratsiya-nima": TransliteratsiyaNima,
  "yangi-lotin-alifbosi-islohoti": LotinAlifbosiIslohoti,
  "suniy-intellekt-va-ozbek-tili": SuniyIntellektOzbekTili,
  "davlat-tilida-ish-yuritish-lotin-yozuvi": DavlatIshYuritishLotin,
  "seo-google-kiril-yoki-lotin": SeoGoogleKirilLotin,
  "kirildan-lotinga-va-lotindan-kirilga-togri-ogirish": KirildanLotingaQollanma,
  "ozbek-klaviaturasi-o-va-g-yozish": OzbekKlaviaturasi,
  "lotin-kiril-imlo-xatolari-royxati": ImloXatolariRoyxati,
  "pdf-va-excel-kiril-lotin-ogirish": PdfExcelKirilLotin,
  "yangi-alifbo-hujjatlar-almashtiriladimi": YangiAlifboHujjatlar,
  "yangi-alifbo-klaviatura-telefon-kompyuter": YangiAlifboKlaviatura,
  "ng-harfi-yangi-alifboda": NgHarfi,
  "excel-kiril-lotin": ExcelKirilLotin,
  "tutuq-belgisi-bor-sozlar": TutuqBelgisiSozlar,
  "kiril-lotin-dasturi-yuklab-olish": DasturKerakmi,
};

export const posts: Post[] = postMeta.map((meta) => {
  const content = contents[meta.slug];
  if (!content) throw new Error(`No body component for blog post "${meta.slug}"`);
  return { ...meta, content };
});

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
