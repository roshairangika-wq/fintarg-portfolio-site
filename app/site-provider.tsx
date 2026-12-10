 "use client";
import { createContext, useContext, useEffect, useState } from "react";
type Ctx = { dark: boolean; toggle: () => void };
const ThemeContext = createContext<Ctx>({ dark: true, toggle: () => {} });
export const useTheme = () => useContext(ThemeContext);
export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    try { const saved = localStorage.getItem("fintarg-theme"); if (saved) setDark(saved === "dark"); } catch { /* Storage may be unavailable; keep the default theme. */ }
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("fintarg-theme", dark ? "dark" : "light"); } catch { /* Theme still works for this page view. */ }
  }, [dark]);
  return <ThemeContext.Provider value={{ dark, toggle: () => setDark(v => !v) }}>{children}</ThemeContext.Provider>;
}