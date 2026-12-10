"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "../app/site-provider";
const appUrl = process.env.NEXT_PUBLIC_APP_URL?.trim();
export function Header() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const { dark, toggle } = useTheme();
  const links = [["Features","/#features"],["How it works","/#how-it-works"],["About","/about"],["Contact","/contact"]];

  useEffect(() => {
    if (pathname !== "/" || typeof IntersectionObserver === "undefined") { setActiveSection(""); return; }
    const ids = ["problem", "features", "showcase", "how-it-works"];
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target instanceof HTMLElement) setActiveSection(visible.target.id);
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.35, 0.6] });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return <><a className="skip-link" href="#main-content">Skip to content</a><header className="header"><div className="nav-wrap">
    <Link href="/" className="brand"><span className="brand-mark">f.</span><span>fintarg<span className="brand-dot">.</span></span></Link>
    <button ref={menuButtonRef} className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? "×" : "☰"}</button>
    <nav id="primary-navigation" aria-label="Main navigation" className={open ? "nav-links open" : "nav-links"}>{links.map(([label, href]) => <Link key={href} href={href} aria-current={href.startsWith("/#") ? (pathname === "/" && activeSection === href.slice(2) ? "location" : undefined) : (pathname === href ? "page" : undefined)} onClick={() => setOpen(false)}>{label}</Link>)}<Link className="mobile-demo-link" href="/contact" onClick={() => setOpen(false)}>Book a demo ↗</Link>{appUrl && <a className="mobile-app-link" href={appUrl} target="_blank" rel="noreferrer">Open the app ↗</a>}</nav>
    <div className="nav-actions"><Link className="button button-small button-demo" data-analytics="CTA Click" data-analytics-label="Book a demo" href="/contact">Book a demo</Link><button className="theme-toggle" onClick={toggle} aria-label={`Dark theme ${dark ? "on" : "off"}`} aria-pressed={dark}>{dark ? "☼" : "◐"}</button>{appUrl && <a className="button button-small button-primary" data-analytics="CTA Click" data-analytics-label="Open the app" href={appUrl} target="_blank" rel="noreferrer">Open app ↗</a>}</div>
  </div></header></>;
}
export function Footer() {
  return <footer className="footer"><div className="container footer-top"><div><Link href="/" className="brand"><span className="brand-mark">f.</span><span>fintarg<span className="brand-dot">.</span></span></Link><p className="muted footer-copy">A clearer picture of your money.<br/>Built for the way Sri Lanka lives and works.</p></div><div className="footer-links"><div><b>Explore</b><Link href="/product">Product</Link><Link href="/business">Business</Link><Link href="/about">About</Link></div><div><b>Information</b><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>{process.env.NEXT_PUBLIC_REPO_URL?.trim() && <a href={process.env.NEXT_PUBLIC_REPO_URL.trim()} target="_blank" rel="noreferrer">Source ↗</a>}</div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Fintarg. A brand of Raxwo (Pvt) Ltd.</span>{process.env.NEXT_PUBLIC_COMPANY_URL?.trim() ? <a href={process.env.NEXT_PUBLIC_COMPANY_URL.trim()} target="_blank" rel="noreferrer">Raxwo (Pvt) Ltd ↗</a> : <span>Raxwo (Pvt) Ltd</span>}{appUrl && <a href={appUrl} target="_blank" rel="noreferrer">Open the Fintarg app ↗</a>}</div></footer>;
}