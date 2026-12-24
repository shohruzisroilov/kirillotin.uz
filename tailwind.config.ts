import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

/*
 * Design tokens (see DESIGN.md).
 *
 * - `primary-600` is the logo blue, measured from the brand picture.
 * - `slate` and `gray` are one neutral scale with a touch of that blue, so
 *   text and surfaces belong to the same family on every page.
 */
const neutral = {
  50: "#f3f6fd", // page background
  100: "#e9eef9",
  200: "#d8e0f0", // hairlines
  300: "#bcc8de",
  400: "#8b99b5",
  500: "#586784", // secondary text (AA on page and card)
  600: "#43516d",
  700: "#2f3c57",
  800: "#1c2842",
  900: "#101a33", // ink / night card
  950: "#081026", // night page background
};

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        wordmark: ["var(--font-wordmark)", "var(--font-sans)", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      colors: {
        slate: neutral,
        gray: neutral,
        primary: {
          50: "#eef3ff",
          100: "#dde7ff",
          200: "#bfd0ff",
          300: "#94b0ff",
          400: "#6b91ff",
          500: "#3a6bf8",
          600: "#0c49f2", // logo blue: white text on it is 6.6:1
          700: "#0a3bc9",
          800: "#0b329f",
          900: "#0d2c7d",
          950: "#0a1c4d",
        },
      },
      maxWidth: {
        prose: "68ch",
      },
      animation: {
        "fade-in": "fadeIn 0.22s cubic-bezier(0.23, 1, 0.32, 1) both",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
