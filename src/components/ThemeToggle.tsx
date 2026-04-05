"use client";

import { useEffect, useCallback, useSyncExternalStore } from "react";

type Theme = "light" | "dark" | "system";

function getStoredTheme(): Theme {
  if (typeof window === "undefined") return "system";
  return (localStorage.getItem("theme") as Theme) || "system";
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export default function ThemeToggle({ variant = "light" }: { variant?: "light" | "dark" }) {
  const theme = useSyncExternalStore(subscribe, getStoredTheme, () => "system" as Theme);

  const applyTheme = useCallback((t: Theme) => {
    if (t === "system") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", t);
    }
  }, []);

  // Apply theme on mount and when it changes
  useEffect(() => {
    applyTheme(theme);
  }, [theme, applyTheme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      if (theme === "system") applyTheme("system");
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme, applyTheme]);

  function setAndStore(t: Theme) {
    localStorage.setItem("theme", t);
    applyTheme(t);
    // Trigger storage event listener for useSyncExternalStore
    window.dispatchEvent(new Event("storage"));
  }

  const baseBg = variant === "dark" ? "bg-[rgba(255,255,255,0.1)]" : "bg-[var(--color-bg-secondary)]";
  const inactiveColor = variant === "dark" ? "text-[rgba(255,255,255,0.5)]" : "text-[var(--color-text-muted)]";

  return (
    <div className={`flex items-center rounded-full ${baseBg} p-1`} role="radiogroup" aria-label="Theme selection">
      {(["light", "dark", "system"] as Theme[]).map((t) => (
        <button
          key={t}
          onClick={() => setAndStore(t)}
          className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-200 ${
            theme === t ? "bg-[var(--color-accent)] text-white" : `${inactiveColor}`
          }`}
          role="radio"
          aria-checked={theme === t}
          aria-label={`${t} theme`}
        >
          {t === "light" && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          )}
          {t === "dark" && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
          {t === "system" && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
            </svg>
          )}
        </button>
      ))}
    </div>
  );
}
