import type { ReactNode } from "react";

import { postMeta, type PostMeta } from "@/lib/postMeta";

export type Post = PostMeta & {
  content: () => ReactNode;
};

import { OnlaynKonvertor } from "@/components/posts/OnlaynKonvertor";
import { UzbekAlifbosiQoidalari } from "@/components/posts/UzbekAlifbosiQoidalari";
import { TxtFaylKonvertatsiya } from "@/components/posts/TxtFaylKonvertatsiya";
import { KirilLotinFarqi } from "@/components/posts/KirilLotinFarqi";
import { LotinAlifbosiIslohoti } from "@/components/posts/LotinAlifbosiIslohoti";
import { DavlatIshYuritishLotin } from "@/components/posts/DavlatIshYuritishLotin";
import { OzbekKlaviaturasi } from "@/components/posts/OzbekKlaviaturasi";
import { PdfExcelKirilLotin } from "@/components/posts/PdfExcelKirilLotin";
import { YangiAlifboHujjatlar } from "@/components/posts/YangiAlifboHujjatlar";
import { YangiAlifboKlaviatura } from "@/components/posts/YangiAlifboKlaviatura";
import { NgHarfi } from "@/components/posts/NgHarfi";
import { ExcelKirilLotin } from "@/components/posts/ExcelKirilLotin";
import { TutuqBelgisiSozlar } from "@/components/posts/TutuqBelgisiSozlar";
import { DasturKerakmi } from "@/components/posts/DasturKerakmi";

const contents: Record<string, () => ReactNode> = {
  "onlayn-kiril-lotin-konvertor": OnlaynKonvertor,
  "uzbek-alifbosi-qoidalari": UzbekAlifbosiQoidalari,
  "txt-faylni-kiril-lotinga-otkazish": TxtFaylKonvertatsiya,
  "kiril-lotin-nima-farqi": KirilLotinFarqi,
  "yangi-lotin-alifbosi-islohoti": LotinAlifbosiIslohoti,
  "davlat-tilida-ish-yuritish-lotin-yozuvi": DavlatIshYuritishLotin,
  "ozbek-klaviaturasi-o-va-g-yozish": OzbekKlaviaturasi,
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
