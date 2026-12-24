import type { Metadata } from "next";
import { NotFoundView } from "@/components/NotFoundView";

export const metadata: Metadata = {
  title: "Sahifa topilmadi (404)",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundView />;
}
