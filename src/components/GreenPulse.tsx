"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";

/**
 * "While you were reading": after 10 seconds on the site (counted across pages in this visit),
 * a small card in the corner shows how much green electricity Gujarat has made since the visitor arrived.
 *
 * FY 2025-26: 67,655 million units (kWh) of electricity from renewable sources (Govt of Gujarat, Energy & Petrochemicals Dept).
 * Per-person use: 2,479 units a year (Govt of Gujarat, 2024).
 */
const UNITS_PER_YEAR = 67_655e6;
const UNITS_PER_SEC = UNITS_PER_YEAR / (365 * 24 * 60 * 60); // ≈ 2,145 units every second
const PERSON_DAY = 2479 / 365; // ≈ 6.8 units per person per day

const SHOW_AFTER = 10_000;
const COLLAPSE_AFTER = 15_000;
const K_START = "ag_visit_start";
const K_STATE = "ag_green";

type Phase = "wait" | "open" | "pill" | "gone";

function ss(k: string, v?: string) {
  try {
    if (v === undefined) return sessionStorage.getItem(k);
    sessionStorage.setItem(k, v);
  } catch {}
  return null;
}

export default function GreenPulse({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const [phase, setPhase] = useState<Phase>("wait");
  const [now, setNow] = useState(0);
  const [start, setStart] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const hold = useRef(false);

  // When the visit started, and whether the card was already seen or closed in this visit
  useEffect(() => {
    let t0 = Number(ss(K_START));
    if (!t0) {
      t0 = Date.now();
      ss(K_START, String(t0));
    }
    const st = ss(K_STATE);
    if (st === "closed") return;
    // Already seen in this visit: come back as the small pill; otherwise open the card at 10 s
    const wait = st === "seen" ? 0 : Math.max(0, t0 + SHOW_AFTER - Date.now());
    const id = setTimeout(() => {
      setStart(t0);
      setPhase(st === "seen" ? "pill" : "open");
      ss(K_STATE, "seen");
    }, wait);
    return () => clearTimeout(id);
  }, []);

  // Live count while visible
  useEffect(() => {
    if (phase === "wait" || phase === "gone") return;
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 120);
    return () => clearInterval(id);
  }, [phase]);

  // Fold into a small pill after a while, unless the visitor is reading it
  useEffect(() => {
    if (phase !== "open") return;
    const id = setInterval(() => {
      if (!hold.current) {
        setLeaving(true);
        setTimeout(() => {
          setLeaving(false);
          setPhase("pill");
        }, 180);
        clearInterval(id);
      }
    }, COLLAPSE_AFTER);
    return () => clearInterval(id);
  }, [phase]);

  // Leave quickly (ease-in, 180ms) before switching, so nothing jump-cuts
  const leaveTo = (next: Phase) => {
    setLeaving(true);
    setTimeout(() => {
      setLeaving(false);
      setPhase(next);
    }, 180);
  };

  if (phase === "wait" || phase === "gone" || !now) return null;

  const secs = Math.max(SHOW_AFTER / 1000, (now - start) / 1000);
  const units = secs * UNITS_PER_SEC;
  const people = Math.round(units / PERSON_DAY);
  const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");
  const close = () => {
    ss(K_STATE, "closed");
    leaveTo("gone");
  };

  if (phase === "pill") {
    return (
      <div className={`gp-pill-wrap${leaving ? " is-leaving" : ""}`} role="status">
        <button type="button" className="gp-pill" onClick={() => leaveTo("open")} aria-label={gu ? "ગ્રીન વીજળીનો આંકડો ખોલો" : "Open green power counter"}>
          <span className="gp-dot" aria-hidden />
          <b className="gp-num-sm">{fmt(units)}</b>
          <span>{gu ? "ગ્રીન યુનિટ, તમે આવ્યા ત્યારથી" : "green units since you arrived"}</span>
        </button>
        <button type="button" className="gp-x gp-x-sm" onClick={close} aria-label={gu ? "બંધ કરો" : "Close"}>×</button>
      </div>
    );
  }

  return (
    <aside
      className={`gp-card${leaving ? " is-leaving" : ""}`}
      role="status"
      aria-live="off"
      onMouseEnter={() => (hold.current = true)}
      onMouseLeave={() => (hold.current = false)}
      onFocus={() => (hold.current = true)}
      onBlur={() => (hold.current = false)}
    >
      <span className="gp-ring" aria-hidden />
      <button type="button" className="gp-x" onClick={close} aria-label={gu ? "બંધ કરો" : "Close"}>×</button>
      <div className="gp-head">
        <span className="gp-icon" aria-hidden>
          <svg viewBox="0 0 32 32" width="30" height="30">
            <g className="gp-sun">
              <circle cx="16" cy="16" r="6" fill="#ffc46b" />
              {Array.from({ length: 8 }).map((_, i) => (
                <rect key={i} x="15" y="2.5" width="2" height="5" rx="1" fill="#ffc46b" transform={`rotate(${i * 45} 16 16)`} />
              ))}
            </g>
          </svg>
        </span>
        <span className="gp-eyebrow">{gu ? "તમે વાંચતા હતા ત્યારે…" : "While you were reading…"}</span>
      </div>
      <p className="gp-lead">
        {gu ? (
          <>તમે અહીં વિતાવેલી <b>{Math.floor(secs)} સેકન્ડ</b>માં ગુજરાતના સૂરજ અને પવને બનાવી</>
        ) : (
          <>In the <b>{Math.floor(secs)} seconds</b> you&apos;ve spent here, Gujarat&apos;s sun and wind made</>
        )}
      </p>
      <div className="gp-big">
        <span className="gp-num">{fmt(units)}</span>
        <span className="gp-unit">{gu ? "યુનિટ સ્વચ્છ વીજળી" : "units of clean power"}</span>
      </div>
      <p className="gp-eq">
        {gu ? <>ગુજરાતના <b>{fmt(people)} લોકો</b>ના આખા દિવસના વપરાશ જેટલી.</> : <>Enough for a full day&apos;s electricity for <b>{fmt(people)} people</b> in Gujarat.</>}
      </p>
      <div className="gp-foot">
        <span className="gp-src">{gu ? "2025-26: 67,655 મિલિયન યુનિટ ગ્રીન વીજળી · ગુજરાત સરકાર" : "2025-26: 67,655 million green units · Govt of Gujarat"}</span>
        <Link href={`/${lang}/pillars/future`} className="gp-link" onClick={() => setPhase("pill")}>
          {gu ? "ગ્રીન ગુજરાત →" : "Green Gujarat →"}
        </Link>
      </div>
    </aside>
  );
}
