"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: Record<string, string> }) => void;
  }
}

/** Cookie-free Plausible event bridge. It stays inert until a site domain is configured. */
export function AnalyticsEvents() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const tracked = target.closest<HTMLElement>("[data-analytics]");
      const eventName = tracked?.dataset.analytics;
      if (eventName) window.plausible?.(eventName, { props: { label: tracked.dataset.analyticsLabel || tracked.textContent?.trim().slice(0, 60) || "unknown" } });
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);
  return null;
}
