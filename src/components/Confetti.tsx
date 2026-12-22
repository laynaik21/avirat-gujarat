"use client";

import { useState } from "react";

const COLORS = ["#E8900C", "#B23A1E", "#1E5E52", "#5B1F2B", "#F2B65A", "#2F7FA8"];

/** A short burst of paper confetti; hidden by CSS for people who prefer reduced motion. */
export default function Confetti() {
  const [pieces] = useState(() =>
    Array.from({ length: 70 }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.25,
      dur: 1.4 + Math.random() * 1.1,
      drift: (Math.random() - 0.5) * 160,
      rot: Math.random() * 720,
      color: COLORS[i % COLORS.length],
      w: 6 + Math.random() * 6,
    })),
  );
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i key={i} style={{ left: `${p.left}%`, width: p.w, height: p.w * 1.6, background: p.color, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s`, ["--drift" as string]: `${p.drift}px`, ["--rot" as string]: `${p.rot}deg` }} />
      ))}
    </div>
  );
}
