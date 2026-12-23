"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Hanging things swing with the scroll: each [data-swing] element is a pendulum on its own string.
 * Scroll faster and it swings more; stop and it settles. Neighbours feel the push a few frames apart,
 * so a toran ripples instead of moving as one block. Nothing moves for reduced motion.
 */
export default function SwingFX() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-swing]"));
    if (!els.length) return;
    const n = els.length;
    const th = new Float32Array(n);
    const om = new Float32Array(n);
    const k = Float32Array.from(els, () => 0.009 + Math.random() * 0.007);
    const c = Float32Array.from(els, () => 0.035 + Math.random() * 0.02);
    const g = Float32Array.from(els, () => 0.6 + Math.random() * 0.6);
    const lag = Int8Array.from(els, (_, i) => (i % 7) * 2);
    const max = Float32Array.from(els, (el) => Number(el.dataset.max ?? 14));
    const fixed = els.map((el) => getComputedStyle(el).position === "fixed");
    const hist = new Float32Array(16);
    let h = 0;
    let lastY = window.scrollY;
    let raf = 0;
    let running = false;
    let quiet = 0;

    const step = () => {
      const y = window.scrollY;
      const v = Math.max(-80, Math.min(80, y - lastY));
      lastY = y;
      h = (h + 1) % hist.length;
      hist[h] = v;
      const vh = window.innerHeight;
      let energy = Math.abs(v);
      for (let i = 0; i < n; i++) {
        const pv = hist[(h - lag[i] + hist.length) % hist.length];
        // softer near the limit, like cloth and beads with weight
        const edge = Math.abs(th[i]) / max[i];
        om[i] += -k[i] * th[i] - c[i] * (1 + 3 * edge * edge) * om[i] + pv * g[i] * 0.012;
        th[i] = Math.max(-max[i], Math.min(max[i], th[i] + om[i]));
        energy += Math.abs(om[i]) + Math.abs(th[i]) * 0.2;
        if (!fixed[i]) {
          const r = els[i].getBoundingClientRect();
          if (r.bottom < -150 || r.top > vh + 150) continue;
        }
        els[i].style.setProperty("--r", `${th[i].toFixed(2)}deg`);
      }
      quiet = energy > 0.02 ? 0 : quiet + 1;
      if (quiet < 20) raf = requestAnimationFrame(step);
      else running = false;
    };
    const on = () => {
      if (running) return;
      running = true;
      quiet = 0;
      raf = requestAnimationFrame(step);
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, [path]);

  return null;
}
