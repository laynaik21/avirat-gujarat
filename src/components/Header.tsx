"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { type Lang, ui } from "@/lib/i18n";

export default function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname() || `/${lang}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = /^\/(gu|en)\/?$/.test(pathname);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const clear = isHome && !scrolled && !open;
  const swap = (to: Lang) => pathname.replace(/^\/(gu|en)(?=\/|$)/, `/${to}`);
  const links = [
    { href: `/${lang}/departments`, label: ui.navDepartments[lang] },
    { href: `/${lang}/districts`, label: ui.navDistricts[lang] },
    { href: `/${lang}/play`, label: ui.navPlay[lang] },
    { href: `/${lang}#stories`, label: ui.navStories[lang] },
    { href: `/${lang}/pledge`, label: ui.navJoin[lang] },
  ];
  return (
    <header className={`site-header${clear ? " is-clear" : ""}`}>
      <div className="wrap header-bar">
        <Link href={`/${lang}`} className="logo" aria-label={ui.siteName[lang]}>
          <span className="logo-mark" aria-hidden="true">અ</span>
          <span className="logo-text">
            <b>{ui.siteName.gu}</b>
            <span>AVIRAT GUJARAT</span>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="lang-toggle" role="group" aria-label="Language">
            <Link href={swap("gu")} aria-current={lang === "gu"} lang="gu">ગુ</Link>
            <Link href={swap("en")} aria-current={lang === "en"} lang="en">EN</Link>
          </div>
          <a className="btn btn-green" style={{ padding: "11px 18px", fontSize: 15 }} href="#" aria-label={ui.whatsapp[lang]}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 20l1.3-5.1A8.4 8.4 0 1 1 21 11.5z" /></svg>
            {ui.whatsapp[lang]}
          </a>
          <button className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            {open ? ui.close[lang] : ui.menu[lang]}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" className={`mobile-nav${open ? " open" : ""}`} aria-label="Mobile">
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
      </nav>
    </header>
  );
}
