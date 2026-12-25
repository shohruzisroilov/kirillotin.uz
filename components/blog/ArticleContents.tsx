"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageContext";

/**
 * Section links beside a long article. The headings are read from the page,
 * because the body arrives ready-made in the chosen alphabet.
 */
export function ArticleContents({ articleId, script }: { articleId: string; script: string }) {
  const { t } = useLanguage();
  const [items, setItems] = useState<{ id: string; text: string }[]>([]);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const headings = [...(document.getElementById(articleId)?.querySelectorAll<HTMLElement>("h2") ?? [])];
    headings.forEach((h, i) => {
      h.id = `bolim-${i + 1}`;
      h.style.scrollMarginTop = "6rem";
    });
    setItems(headings.map((h) => ({ id: h.id, text: h.textContent ?? "" })));

    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.find((e) => e.isIntersecting);
        if (seen) setCurrent(seen.target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    headings.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [articleId, script]);

  if (items.length < 3) return null;
  return (
    <nav aria-labelledby="contents-heading" className="hidden lg:block">
      <h2 id="contents-heading" className="text-lg font-semibold text-slate-900 dark:text-slate-50">
        {t("blogContents")}
      </h2>
      <ol className="mt-2 border-l-2 border-slate-200 dark:border-slate-800">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={current === item.id ? "location" : undefined}
              className={`-ml-0.5 block border-l-2 py-1.5 pl-4 text-[15px] leading-snug smooth-transition ${
                current === item.id
                  ? "border-primary-600 font-medium text-primary-700 dark:border-primary-400 dark:text-primary-300"
                  : "border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              }`}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
