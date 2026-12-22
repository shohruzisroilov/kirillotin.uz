import React, { cloneElement, isValidElement, ReactNode } from "react";
import { convertText, Script } from "@/lib/converter";
import { Locale } from "@/lib/translations";
import { Post } from "@/lib/posts";

/**
 * Determines which script to use based on the user's active site locale.
 */
export function targetScriptFromLocale(locale: Locale): Script {
  switch (locale) {
    case "uz-lat":
    case "en":
      return "latin-old";
    case "uz-cyr":
    case "ru":
    default:
      return "cyrillic";
  }
}

/**
 * The Cyrillic side of an example such as "Хайр → Xayr", "Ш ш → Sh sh" or
 * "«Ц» → S": the word right before the arrow, plus single letters before it
 * (upper/lower case pairs), plus a closing quote or bracket.
 */
const CYR = "А-Яа-яЁёЎўҚқҒғҲҳ";
const ARROW_EXAMPLE = new RegExp(
  // …or a Cyrillic letter named in guillemets in prose: «Х» лотинда X.
  `((?:[${CYR}] )*[${CYR}ЪъЬь]+[»"”')]?)(?=\\s*→)|«[${CYR}ЪъЬь]{1,2}»`,
  "g",
);

/**
 * Posts teach the alphabet with "Кирил → Latin" examples. Converting the left
 * side too would turn "Цирк → Sirk" into "Sirk → Sirk", so it stays Cyrillic.
 */
export function transliterateKeepingExamples(text: string, targetScript: Script): string {
  if (targetScript === "cyrillic") return text;
  let out = "";
  let last = 0;
  for (const m of text.matchAll(ARROW_EXAMPLE)) {
    out += convertText(text.slice(last, m.index), "cyrillic", targetScript) + m[0];
    last = m.index! + m[0].length;
  }
  return out + convertText(text.slice(last), "cyrillic", targetScript);
}

/**
 * Recursively transliterates text within a React node tree from Cyrillic to the target script.
 */
export function transliterateReactNodes(
  node: ReactNode,
  targetScript: Script
): ReactNode {
  if (targetScript === "cyrillic" || node == null) {
    return node;
  }

  // Primitive strings: convert, keeping "Кирил → Latin" examples intact
  if (typeof node === "string") {
    return transliterateKeepingExamples(node, targetScript);
  }

  // Booleans / numbers
  if (typeof node === "number" || typeof node === "boolean") {
    return node;
  }

  // Arrays of children
  if (Array.isArray(node)) {
    return node.map((child, index) =>
      React.createElement(
        React.Fragment,
        { key: index },
        transliterateReactNodes(child, targetScript)
      )
    );
  }

  // React elements
  if (isValidElement(node)) {
    const props = node.props as { children?: ReactNode; [key: string]: unknown };
    if (!props || props.children === undefined) {
      return node;
    }

    // Elements marked lang="uz-Cyrl" (e.g. the Cyrillic column of an alphabet
    // table) must stay in Cyrillic whatever script the reader picked, and
    // translate="no" (letters, brand names, addresses) stays exactly as typed.
    if (props.lang === "uz-Cyrl" || props.translate === "no") {
      return node;
    }

    return cloneElement(
      node as React.ReactElement<{ children?: ReactNode }>,
      undefined,
      transliterateReactNodes(props.children, targetScript)
    );
  }

  return node;
}

/**
 * Returns a transliterated copy of a post's title, description, and keywords.
 */
export function getTransliteratedPost(post: Post, targetScript: Script) {
  if (targetScript === "cyrillic") {
    return post;
  }

  return {
    ...post,
    title: convertText(post.title, "cyrillic", targetScript),
    description: convertText(post.description, "cyrillic", targetScript),
  };
}
