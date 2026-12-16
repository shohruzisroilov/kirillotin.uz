"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  /** Pass the click (or any point) to grow the new theme out from there. */
  toggleTheme: (origin?: { clientX: number; clientY: number }) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function applyClass(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const themeRef = useRef<Theme>("light");

  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    const initial = saved === "dark" ? "dark" : "light";
    themeRef.current = initial;
    setTheme(initial);
    applyClass(initial);
  }, []);

  const toggleTheme = useCallback((origin?: { clientX: number; clientY: number }) => {
    const next: Theme = themeRef.current === "light" ? "dark" : "light";
    const commit = () => {
      themeRef.current = next;
      flushSync(() => setTheme(next));
      applyClass(next);
      localStorage.setItem("theme", next);
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (reduce) {
      commit();
      return;
    }

    // Browsers without View Transitions: cross-fade the colours instead.
    if (!doc.startViewTransition) {
      const html = document.documentElement;
      html.classList.add("theme-fade");
      commit();
      window.setTimeout(() => html.classList.remove("theme-fade"), 450);
      return;
    }

    // The new theme spreads as a circle from the toggle button.
    const x = origin?.clientX ?? window.innerWidth - 40;
    const y = origin?.clientY ?? 32;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = doc.startViewTransition(commit);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 560, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(() => {});
  }, []);

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
