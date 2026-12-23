"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dim" | "dark";
const NEXT_THEME: Record<Theme, Theme> = { light: "dim", dim: "dark", dark: "light" };
const ROTATE: Record<Theme, string> = { light: "rotate-0", dim: "rotate-45", dark: "rotate-180" };

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const saved = (localStorage.getItem("prowider-theme") as Theme) || "light";
    setTheme(saved);
    document.documentElement.dataset.theme = saved;
  }, []);

  const toggle = () => {
    const next = NEXT_THEME[theme];
    setTheme(next);
    localStorage.setItem("prowider-theme", next);
    document.documentElement.dataset.theme = next;
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      title={`Theme: ${theme} (click to switch)`}
      className="btn-tactile inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-slate-700 transition-colors duration-200 hover:text-orange-500"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`h-5 w-5 transition-transform duration-300 ${ROTATE[theme]}`}>
        <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
        <path d="M12 3l0 18" />
        <path d="M12 9l4.65 -4.65" />
        <path d="M12 14.3l7.37 -7.37" />
        <path d="M12 19.6l8.85 -8.85" />
      </svg>
    </button>
  );
}
