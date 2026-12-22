import type { ReactNode } from "react";

/**
 * Small helpers for post bodies. They are plain functions, not components:
 * `transliterateReactNodes` walks elements but cannot look inside a component.
 */

/** Latin letters, words and names that must read the same in every script. */
export const lat = (text: string) => <span translate="no">{text}</span>;

/** Cyrillic letters and words that must stay Cyrillic in every script. */
export const cyr = (text: string) => <span lang="uz-Cyrl">{text}</span>;

/** A link to another site. */
export const ext = (href: string, label: ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);

const cell = "p-2 sm:p-3 border border-gray-200 dark:border-gray-800";

/** A table that scrolls sideways on a phone. */
export const table = (head: ReactNode[], rows: ReactNode[][]) => (
  <div className="overflow-x-auto my-6">
    <table className="w-full text-sm border-collapse border border-gray-200 dark:border-gray-800">
      <thead>
        <tr className="bg-gray-100 dark:bg-gray-800 text-left">
          {head.map((text, i) => (
            <th key={i} className={cell}>
              {text}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((text, j) => (
              <td key={j} className={cell}>
                {text}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
