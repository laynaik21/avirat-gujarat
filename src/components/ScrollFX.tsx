"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Quiet scroll motion for every page: blocks rise into place as they come into view,
 * key numbers count up once, and a thin saffron bar shows how far down the page you are.
 * Nothing is hidden unless this script runs, and none of it runs for people who prefer reduced motion.
 */
const TARGETS = [
  "main .section .eyebrow",
  "main .section .h2",
  "main .section .lead",
  "main .card",
  "main .photo-card",
  "main .pulse-item",
  "main .identity-card",
  "main .place-tile",
  "main .pp-page",
  "main .state-strip",
  "main .chip",
  "main .paint",
].join(",");

function countUp(el: HTMLElement) {
  const text = el.textContent ?? "";
  const m = text.match(/^([\s\S]*?)(\d[\d,]*\.?\d*)([\s\S]*)$/);
  if (!m || el.dataset.counted || el.children.length) return;
  el.dataset.counted = "1";
  const [, pre, num, post] = m;
  const target = parseFloat(num.replace(/,/g, ""));
  const dec = num.includes(".") ? num.split(".")[1].length : 0;
  const commas = num.includes(",");
  const fmt = (v: number) => {
    const s = v.toFixed(dec);
    if (!commas) return s;
    const [i, f] = s.split(".");
    const last3 = i.slice(-3);
    const rest = i.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    return (rest ? `${rest},${last3}` : last3) + (f ? `.${f}` : "");
  };
  const t0 = performance.now();
  const tick = (now: number) => {
    const p = Math.min(1, (now - t0) / 1100);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = p < 1 ? `${pre}${fmt(target * e)}${post}` : text;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default function ScrollFX() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("fx");
    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => !el.closest(".hero, .overlay, header, footer"));
    const vh = window.innerHeight;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("fx-in");
          el.querySelectorAll<HTMLElement>(".num").forEach((n) => {
            // live numbers in games and counters belong to React: leave them alone
            if (n.closest("[data-live]") || el.querySelector("button")) return;
            if (el.matches(".pulse-item, .state-strip, .card")) countUp(n);
          });
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    els.forEach((el) => {
      if (el.dataset.fx) return;
      // siblings come in one after another
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.matches(TARGETS)) : [el];
      el.style.setProperty("--fxd", String(Math.min(sibs.indexOf(el), 6)));
      el.dataset.fx = el.getBoundingClientRect().top < vh * 0.92 ? "now" : "1";
      io.observe(el);
    });
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    const bar = document.getElementById("scroll-bar");
    if (!bar) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [path]);

  // paintings drift a little slower than the page, so the paper feels layered
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".drift"));
    if (!els.length) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight;
        for (const el of els) {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          const off = (r.top + r.height / 2 - vh / 2) * -0.08;
          el.style.setProperty("--py", `${Math.max(-40, Math.min(40, off)).toFixed(1)}px`);
        }
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);

  return <div id="scroll-bar" className="scroll-bar" aria-hidden="true" />;
}
