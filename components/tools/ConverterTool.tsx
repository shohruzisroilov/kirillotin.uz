"use client";

import { Converter } from "@/components/home/Converter";
import { useDonatePrompt } from "@/components/home/useDonatePrompt";
import type { Script } from "@/lib/converter";

/** The main converter, opened in a fixed direction for a landing page. */
export function ConverterTool({ from, to, fileFirst }: { from: Script; to: Script; fileFirst?: "docx" | "xlsx" }) {
  const onSuccess = useDonatePrompt();
  return <Converter onSuccess={onSuccess} preset={{ from, to }} fileFirst={fileFirst} />;
}
