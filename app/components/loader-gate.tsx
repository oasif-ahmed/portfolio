"use client";

import { useLayoutEffect } from "react";

/**
 * The inline script in the root layout marks refreshes before first paint.
 * React's dev remount can reset attributes on <html>, so apply the same check
 * here in a layout effect. It runs on every mount, so Strict Mode is safe.
 */
export function LoaderGate() {
  useLayoutEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type === "reload") {
      document.documentElement.dataset.portfolioSeen = "1";
    }

    try {
      const saved = window.localStorage.getItem("portfolio-theme");
      if (saved === "light" || saved === "white" || saved === "dark") {
        document.documentElement.dataset.portfolioTheme = saved;
      }
    } catch {
      /* Storage can be unavailable in private mode; the default theme is fine. */
    }
  }, []);

  return null;
}
