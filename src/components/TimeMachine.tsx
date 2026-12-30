"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { DEPT_NAMES } from "@/content/deptNames";
import { COUNTERS, MILESTONES, SOURCES, TM_FIRST, TM_LAST, WINDOWS, type Counter, type Point } from "@/content/timeMachine";

/**
 * The Gujarat time machine: drag through the years from 2001 to today.
 * Counters show the latest official figure at or before the chosen year (labelled with its own year),
 * milestone cards drop in as their year passes, and the 5 · 10 · 15 · 25 switch compares
 * the start of that window with today. Nothing is estimated between data years.
 */

const YEARS = Array.from({ length: TM_LAST - TM_FIRST + 1 }, (_, i) => TM_FIRST + i);
const KNOT_YEARS = new Set(MILESTONES.map((m) => m.year));

function pointAt(c: Counter, year: number): Point {
  let p = c.points[0];
  for (const q of c.points) if (q.slot <= year) p = q;
  return p;
}

function fmt(v: number, dec: number): string {
  return v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** A number that eases to its new value (0.6 s, soft ease-out); jumps straight there for reduced motion. */
function Rolling({ value, dec, prefix }: { value: number; dec: number; prefix?: string }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = from.current;
    if (start === value || reducedMotion()) {
      from.current = value;
      setShown(value);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 600);
      const e = 1 - Math.pow(1 - p, 3);
      const v = start + (value - start) * e;
      from.current = v;
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <span className="num tm-value">
      {prefix}
      {fmt(shown, dec)}
    </span>
  );
}

function change(c: Counter, base: Point, now: Point, gu: boolean): string | null {
  if (base.slot >= now.slot || base.value <= 0) return null;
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

export default function TimeMachine({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const [year, setYear] = useState(TM_LAST);
  const [base, setBase] = useState(TM_FIRST);
  const [win, setWin] = useState<number | null>(25);
  const [forward, setForward] = useState(false);

  const recent = useMemo(() => {
    const upTo = MILESTONES.filter((m) => m.year <= year);
    return upTo.slice(-3).reverse();
  }, [year]);
  const passed = MILESTONES.filter((m) => m.year <= year && m.year >= base).length;

  const pickYear = (y: number) => {
    setForward(y > year);
    setYear(y);
    setWin(null);
    if (y < base) setBase(TM_FIRST);
  };
  const pickWindow = (from: number, years: number) => {
    setBase(from);
    setForward(false);
    setYear(TM_LAST);
    setWin(years);
  };

  const pct = ((year - TM_FIRST) / (TM_LAST - TM_FIRST)) * 100;

  return (
    <section className="section tm" aria-labelledby="tm-title" data-live>
      <div className="wrap stack-lg">
        <div className="row-between">
          <div className="stack">
            <span className="eyebrow">{gu ? "ઓક્ટોબર 2001 થી આજ સુધી" : "October 2001 to today"}</span>
            <h2 className="h2" id="tm-title">{gu ? "ગુજરાતનું ટાઇમ મશીન" : "The Gujarat time machine"}</h2>
            <p className="lead">
              {gu
                ? "વર્ષો વચ્ચે સરકાવો. દરેક આંકડો તે વર્ષનો સત્તાવાર સરકારી આંકડો છે, તેના સ્ત્રોત સાથે."
                : "Drag through the years. Every figure is the official government figure for that year, with its source."}
            </p>
          </div>
          <div className="tm-windows" role="group" aria-label={gu ? "સમયગાળો પસંદ કરો" : "Pick a time span"}>
            {WINDOWS.map((w) => (
              <button
                key={w.years}
                type="button"
                className="tm-win"
                aria-pressed={win === w.years}
                onClick={() => pickWindow(w.from, w.years)}
              >
                <b>{w.label[lang]}</b>
                <span>{gu ? `${w.from} થી` : `since ${w.from}`}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="tm-dial">
          <div className="tm-year-row">
            <span className="tm-year num" aria-live="polite">{year}</span>
            <span className="muted small">
              {gu
                ? `${base} થી ${year} વચ્ચે ${passed} સીમાચિહ્નો`
                : `${passed} milestone${passed === 1 ? "" : "s"} between ${base} and ${year}`}
            </span>
          </div>
          <div className="tm-track" style={{ ["--tm-pct" as string]: `${pct}%` }}>
            <div className="tm-stitch" aria-hidden="true" />
            <div className="tm-knots" aria-hidden="true">
              {YEARS.map((y) =>
                KNOT_YEARS.has(y) ? (
                  <i
                    key={y}
                    className={y <= year && y >= base ? "on" : y <= year ? "past" : ""}
                    style={{ left: `${((y - TM_FIRST) / (TM_LAST - TM_FIRST)) * 100}%` }}
                  />
                ) : null,
              )}
            </div>
            <input
              type="range"
              className="tm-range"
              min={TM_FIRST}
              max={TM_LAST}
              step={1}
              value={year}
              onChange={(e) => pickYear(Number(e.target.value))}
              aria-label={gu ? "વર્ષ પસંદ કરો" : "Choose a year"}
              aria-valuetext={String(year)}
            />
          </div>
          <div className="tm-ticks" aria-hidden="true">
            {[2001, 2006, 2011, 2016, 2021, 2026].map((y) => (
              <span key={y} style={{ left: `${((y - TM_FIRST) / (TM_LAST - TM_FIRST)) * 100}%` }}>{y}</span>
            ))}
          </div>
        </div>

        <div className="tm-grid">
          {COUNTERS.map((c) => {
            const now = pointAt(c, year);
            const then = pointAt(c, base);
            const delta = change(c, then, now, gu);
            const src = SOURCES[now.src];
            return (
              <article key={c.id} className="tm-counter">
                <span className="tm-label">{c.label[lang]}</span>
                <span className="tm-figure">
                  <Rolling value={now.value} dec={c.dec} prefix={c.prefix} />
                  <span className="tm-unit">{c.unit[lang]}</span>
                </span>
                <span className="tm-for">
                  {gu ? `આંકડો: ${now.year}` : `Figure for ${now.year}`}
                  {year > now.slot + 1 && now !== c.points[c.points.length - 1] ? (
                    <span className="tm-older">{gu ? ` (${year} પહેલાંનો છેલ્લો આંકડો)` : ` (latest before ${year})`}</span>
                  ) : null}
                  {delta ? (
                    <>
                      {" · "}
                      <b className={c.lowerIsBetter ? "tm-down" : "tm-up"}>{delta}</b>
                      {gu ? ` (${then.year} સામે)` : ` vs ${then.year}`}
                    </>
                  ) : null}
                </span>
                {c.note ? <span className="tm-note">{c.note[lang]}</span> : null}
                <span className="src">
                  {src?.url ? (
                    <a href={src.url} target="_blank" rel="noopener noreferrer">{src.name[lang]}</a>
                  ) : (
                    src?.name[lang]
                  )}
                  {`, ${now.ref}`}
                </span>
              </article>
            );
          })}
        </div>

        <div className="stack">
          <h3 className="h3">{gu ? `${year} સુધીનાં તાજાં સીમાચિહ્નો` : `Latest milestones up to ${year}`}</h3>
          <div className="tm-cards">
            {recent.map((m) => (
              <article
                key={`${m.year}-${m.title.en}`}
                className={`tm-card${m.year === year && forward ? " tm-drop" : ""}`}
              >
                <span className="tm-when">{m.when[lang]}</span>
                <p className="tm-title">{m.title[lang]}</p>
                <span className="tm-dept">{DEPT_NAMES[m.dept]?.short[lang]}</span>
                <span className="src">
                  {m.src.map((code, i) => {
                    const s = SOURCES[code];
                    if (!s) return null;
                    return (
                      <span key={code}>
                        {i > 0 ? "; " : ""}
                        {s.url ? (
                          <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name[lang]}</a>
                        ) : (
                          s.name[lang]
                        )}
                      </span>
                    );
                  })}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
