"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  text: string;
}

function slugify(text: string, i: number) {
  const base = text
    .toLowerCase()
    .replace(/[ʻʼ'’‘`]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return base ? `${base}` : `bolim-${i + 1}`;
}

/**
 * Reads the article's h2 headings (after every script switch, since their
 * text changes), gives them stable ids and tracks which one is on screen.
 */
export function useArticleHeadings(articleId: string, deps: unknown[]) {
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.getElementById(articleId);
    if (!root) return;
    const headings = Array.from(root.querySelectorAll("h2"));
    const used = new Set<string>();
    const next = headings.map((h, i) => {
      // Ids follow heading order so links stay valid across scripts.
      let id = h.dataset.tocId;
      if (!id) {
        id = slugify(h.textContent ?? "", i);
        while (used.has(id)) id = `${id}-${i}`;
        h.dataset.tocId = id;
      }
      used.add(id);
      h.id = id;
      h.classList.add("scroll-mt-24");
      return { id, text: (h.textContent ?? "").trim() };
    });
    setItems(next);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -65% 0px" }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [articleId, ...deps]);

  return { items, activeId };
}

export function TocList({
  items,
  activeId,
  onNavigate,
}: {
  items: TocItem[];
  activeId: string | null;
  onNavigate?: () => void;
}) {
  return (
    <ol className="space-y-0.5 border-l border-slate-200 dark:border-slate-800">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={onNavigate}
              aria-current={active ? "location" : undefined}
              className={`-ml-px block border-l-2 py-1.5 pl-4 pr-2 text-[13.5px] leading-snug smooth-transition ${
                active
                  ? "border-primary-600 dark:border-primary-400 text-slate-900 dark:text-slate-50 font-medium"
                  : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
