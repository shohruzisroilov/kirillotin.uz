import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

/*
 * Design tokens: "The Quiet Reference" (see DESIGN.md).
 *
 * - `slate` and `gray` are remapped to one warm, paper-toned neutral scale so
 *   every page (converter, blog, posts) shares the same surface family.
 * - `white` is remapped to "manuscript" (#fbfaf7): no pure white anywhere.
 * - `primary` is the logo blue, the only accent in the system.
 */
const paper = {
  50: "#f6f5f1", // paper-cream: page background
  100: "#efede7",
  200: "#e4e2da", // rule: hairlines
  300: "#d2cfc5",
  400: "#a8a49a",
  500: "#6f6c63", // whisper: secondary text (AA on paper and manuscript)
  600: "#55534c",
  700: "#3e3c37", // ink-soft
  800: "#2a2926",
  900: "#1c1b19", // ink / night surface
  950: "#131311", // night: dark page background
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
        display: ["var(--font-display)", "Georgia", "Cambria", "Times New Roman", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      colors: {
        white: "#fbfaf7",
        black: "#131311",
        slate: paper,
        gray: paper,
        primary: {
          50: "#eef4ff",
          100: "#dbe7ff",
          200: "#bfd3ff",
          300: "#93b4ff",
          400: "#6290ff", // text on night 6.2:1
          500: "#3268f8",
          600: "#1450e6", // logo blue, toned down for white text 6.3:1
          700: "#1041c2",
          800: "#12379a",
          900: "#15317a",
          950: "#0f1f4d",
        },
        brand: {
          blue: "#1450e6",
          dark: "#1c1b19",
          bg: "#f6f5f1",
          surface: "#fbfaf7",
          muted: "#6f6c63",
          border: "#e4e2da",
        },
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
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
      boxShadow: {
        "inner-sm": "inset 0 1px 2px 0 rgb(28 27 25 / 0.05)",
        card: "0 1px 2px 0 rgb(28 27 25 / 0.04)",
        "card-hover": "0 6px 16px -6px rgb(28 27 25 / 0.12), 0 2px 4px -2px rgb(28 27 25 / 0.06)",
        subtle: "0 1px 2px 0 rgb(28 27 25 / 0.06)",
        elevated: "0 16px 40px -12px rgb(28 27 25 / 0.22), 0 4px 10px -4px rgb(28 27 25 / 0.08)",
        tool: "0 1px 0 0 rgb(28 27 25 / 0.03), 0 12px 32px -16px rgb(28 27 25 / 0.14)",
      },
    },
  },
  plugins: [typography],
};

export default config;
