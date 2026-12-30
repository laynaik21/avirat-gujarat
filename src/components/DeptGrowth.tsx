"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { SOURCES, WINDOWS, type Counter, type Point } from "@/content/timeMachine";

/**
 * A department's growth line: every official figure as a bar (one bar per data year, nothing drawn
 * between them), read through the 5 · 10 · 15 · 25 year switch. The switch picks the starting
 * figure the latest one is compared with.
 */

function fmt(v: number, dec: number) {
  return v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function baseFor(c: Counter, from: number): Point | null {
  // the first official figure inside the window
  const inWindow = c.points.filter((p) => p.slot >= from);
  return inWindow.length > 1 ? inWindow[0] : null;
}

function change(c: Counter, base: Point, now: Point, gu: boolean): string | null {
  if (c.noCompare || base.value <= 0 || base.slot >= now.slot) return null;
  const ratio = now.value / base.value;
  if (c.lowerIsBetter) {
    const pct = Math.round((1 - ratio) * 100);
    return gu ? `${pct}% ઓછો` : `${pct}% lower`;
  }
  if (ratio >= 2) {
    const r = ratio >= 10 ? Math.round(ratio) : Math.round(ratio * 10) / 10;
    return gu ? `${r} ગણું` : `${r}×`;
  }
  const pct = Math.round((ratio - 1) * 100);
  return gu ? `${pct}% વધુ` : `+${pct}%`;
}

export default function DeptGrowth({ lang, indicators, color }: { lang: Lang; indicators: Counter[]; color: string }) {
  const gu = lang === "gu";
  const [from, setFrom] = useState(2001);

  return (
    <div className="stack-lg" data-live>
      <div className="tm-windows" role="group" aria-label={gu ? "સમયગાળો પસંદ કરો" : "Pick a time span"}>
        {WINDOWS.map((w) => (
          <button key={w.years} type="button" className="tm-win" aria-pressed={from === w.from} onClick={() => setFrom(w.from)}>
            <b>{w.label[lang]}</b>
            <span>{gu ? `${w.from} થી` : `since ${w.from}`}</span>
          </button>
        ))}
      </div>
      <div className="dg-grid">
        {indicators.map((c) => {
          const now = c.points[c.points.length - 1];
          const base = baseFor(c, from);
          const delta = base ? change(c, base, now, gu) : null;
          const max = Math.max(...c.points.map((p) => p.value));
          const src = SOURCES[now.src];
          const srcCodes = Array.from(new Set(c.points.map((p) => p.src)));
          return (
            <article key={c.id} className="dg-card">
              <span className="tm-label">{c.label[lang]}</span>
              <span className="tm-figure">
                <span className="num tm-value">{c.prefix}{fmt(now.value, c.dec)}</span>
                <span className="tm-unit">{c.unit[lang]}</span>
              </span>
              <span className="tm-for">
                {gu ? `આંકડો: ${now.year}` : `Figure for ${now.year}`}
                {delta && base ? (
                  <>
                    {" · "}
                    <b className="tm-up">{delta}</b>
                    {gu ? ` (${base.year} સામે)` : ` vs ${base.year}`}
                  </>
                ) : null}
              </span>
              {c.points.length > 1 ? (
                <div className="dg-bars" role="img" aria-label={c.points.map((p) => `${p.year}: ${fmt(p.value, c.dec)}`).join(", ")}>
                  {c.points.map((p) => {
                    const inWin = p.slot >= from;
                    return (
                      <div key={p.year} className={`dg-bar${inWin ? " in" : ""}`}>
                        <span className="dg-val">{fmt(p.value, c.dec)}</span>
                        <span className="dg-fill" style={{ height: `${Math.max(3, (p.value / max) * 100)}%`, background: inWin ? color : undefined }} />
                        <span className="dg-year">{p.year}</span>
                      </div>
                    );
                  })}
                </div>
              ) : null}
              {c.note ? <span className="tm-note">{c.note[lang]}</span> : null}
              <span className="src">
                {srcCodes.map((code, i) => {
                  const s = SOURCES[code];
                  if (!s) return null;
                  return (
                    <span key={code}>
                      {i > 0 ? "; " : ""}
                      {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name[lang]}</a> : s.name[lang]}
                    </span>
                  );
                })}
                {srcCodes.length === 1 && src ? `, ${now.ref}` : null}
              </span>
            </article>
          );
        })}
      </div>
    </div>
  );
}
