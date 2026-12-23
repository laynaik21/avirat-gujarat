"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { districtCard, greenCard, milkCard, portsCard, PERSON_DAY_UNITS, YEAR_SECONDS, type Icon, type LiveCard } from "@/content/liveCards";

/**
 * Live corner cards. One at a time, each once per visit:
 *  - district card: after 4 s on a district page that has one
 *  - green power: 10 s into the visit
 *  - exports: 30 s into the visit
 *  - milk: on the 3rd page
 * An open card folds into a small pill after 15 s (not while the visitor hovers it).
 * Closing a card stops the site-wide cards for the visit; district cards still appear on their pages.
 */

const K = { start: "ag_visit_start", pages: "ag_pages", seen: "ag_seen", closed: "ag_closed", pill: "ag_pill" };
const OPEN_MS = 15_000;
const GAP_MS = 6_000; // breathing room between one card folding and the next opening
const DISTRICT_DELAY = 4_000;

function get(k: string) {
  try {
    return sessionStorage.getItem(k);
  } catch {
    return null;
  }
}
function set(k: string, v: string) {
  try {
    sessionStorage.setItem(k, v);
  } catch {}
}
function seenList(): string[] {
  try {
    return JSON.parse(get(K.seen) || "[]");
  } catch {
    return [];
  }
}

function duration(sec: number, gu: boolean) {
  const s = Math.floor(sec);
  if (s < 60) return gu ? `${s} સેકન્ડ` : `${s} seconds`;
  const m = Math.floor(s / 60);
  const r = s % 60;
  return gu ? `${m} મિનિટ ${r} સેકન્ડ` : `${m} min ${r} s`;
}

function num(card: LiveCard, v: number, gu: boolean) {
  const n = (x: number, d = 0) => x.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
  switch (card.kind) {
    case "rupees":
      if (v >= 1e7) return `₹${n(v / 1e7, 2)} ${gu ? "કરોડ" : "crore"}`;
      if (v >= 1e5) return `₹${n(v / 1e5, 1)} ${gu ? "લાખ" : "lakh"}`;
      return `₹${n(v)}`;
    case "kg":
      return v >= 10_000 ? `${n(v / 1000, 1)} ${gu ? "ટન" : "tonnes"}` : `${n(v)} ${gu ? "કિલો" : "kg"}`;
    case "people":
      return n(Math.max(1, Math.round(v)));
    default:
      return n(v);
  }
}

/** Gujarati suffixes such as "ની નિકાસ" sit right after the number */
function isSuffix(unit: string, gu: boolean) {
  return gu && /^(ની|નું|નો|ના)/.test(unit);
}

function Glyph({ icon }: { icon: Icon }) {
  const c = "#ffc46b";
  if (icon === "sun")
    return (
      <svg viewBox="0 0 32 32" width="30" height="30">
        <g className="gp-sun">
          <circle cx="16" cy="16" r="6" fill={c} />
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x="15" y="2.5" width="2" height="5" rx="1" fill={c} transform={`rotate(${i * 45} 16 16)`} />
          ))}
        </g>
      </svg>
    );
  if (icon === "ship")
    return (
      <svg viewBox="0 0 32 32" width="30" height="30" className="gp-bob" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 19h20l-3 6H9z" fill={c} stroke="none" />
        <path d="M10 19v-6h12v6M14 13V9h4v4" />
        <path d="M4 28c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1 2 1 4 1" opacity=".6" />
      </svg>
    );
  if (icon === "drop")
    return (
      <svg viewBox="0 0 32 32" width="30" height="30" className="gp-bob">
        <path d="M16 4c4 6 8 10 8 15a8 8 0 0 1-16 0c0-5 4-9 8-15z" fill="#fff8ec" />
        <path d="M12 20a4 4 0 0 0 4 4" stroke="#c9b48e" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" className="gp-bob">
      <path d="M16 3a9 9 0 0 1 9 9c0 7-9 17-9 17S7 19 7 12a9 9 0 0 1 9-9z" fill={c} />
      <circle cx="16" cy="12" r="3.5" fill="#2e1e12" />
    </svg>
  );
}

type View = { card: LiveCard; mode: "open" | "pill" } | null;

export default function LiveCards({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const path = usePathname();
  const [view, setView] = useState<View>(null);
  const [leaving, setLeaving] = useState(false);
  const [now, setNow] = useState(0);
  const [start, setStart] = useState(0);
  const hold = useRef(false);
  const openedAt = useRef(0);
  const freeAt = useRef(0); // no new card before this time
  const pageAt = useRef(0);
  const viewRef = useRef<View>(null);
  viewRef.current = view;

  // Visit clock, page count, and the pill from an earlier page of this visit
  useEffect(() => {
    let t0 = Number(get(K.start));
    if (!t0) {
      t0 = Date.now();
      set(K.start, String(t0));
    }
    const pill = get(K.pill);
    const id = setTimeout(() => {
      setStart(t0);
      if (pill && !viewRef.current) {
        const card = cardById(pill);
        if (card) setView({ card, mode: "pill" });
      }
    }, 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    pageAt.current = Date.now();
    set(K.pages, String(Number(get(K.pages) || "0") + 1));
  }, [path]);

  // The scheduler: decide what to show
  useEffect(() => {
    if (!start) return;
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      const v = viewRef.current;
      if (v?.mode === "open") {
        if (!hold.current && t - openedAt.current > OPEN_MS) fold(v.card);
        return;
      }
      if (t < freeAt.current) return;
      const next = pick(t);
      if (next) show(next);
    }, 250);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, path]);

  function cardById(id: string): LiveCard | null {
    if (id === "green") return greenCard;
    if (id === "ports") return portsCard;
    if (id === "milk") return milkCard;
    if (id.startsWith("d-")) return districtCard(id.slice(2));
    return null;
  }

  function pick(t: number): LiveCard | null {
    const seen = seenList();
    const closed = get(K.closed) === "1";
    const m = path.match(/\/districts\/([^/?#]+)/);
    if (m) {
      const dc = districtCard(m[1]);
      if (dc && !seen.includes(dc.id) && t - pageAt.current >= DISTRICT_DELAY) return dc;
    }
    if (closed) return null;
    const el = t - start;
    if (!seen.includes("green") && el >= 10_000) return greenCard;
    if (!seen.includes("ports") && el >= 30_000) return portsCard;
    if (!seen.includes("milk") && Number(get(K.pages) || "0") >= 3) return milkCard;
    return null;
  }

  function show(card: LiveCard) {
    set(K.seen, JSON.stringify([...seenList(), card.id]));
    const go = () => {
      openedAt.current = Date.now();
      setView({ card, mode: "open" });
    };
    if (viewRef.current) leave(go);
    else go();
  }

  function leave(after: () => void) {
    setLeaving(true);
    setTimeout(() => {
      setLeaving(false);
      after();
    }, 180);
  }

  function fold(card: LiveCard) {
    set(K.pill, card.id);
    freeAt.current = Date.now() + GAP_MS;
    leave(() => setView({ card, mode: "pill" }));
  }

  function close(card: LiveCard) {
    if (!card.id.startsWith("d-")) set(K.closed, "1");
    set(K.pill, "");
    freeAt.current = Date.now() + GAP_MS;
    leave(() => setView(null));
  }

  function expand(card: LiveCard) {
    leave(() => {
      openedAt.current = Date.now();
      setView({ card, mode: "open" });
    });
  }

  if (!view || !now || !start) return null;
  const { card } = view;
  const secs = Math.max(1, (now - start) / 1000);
  const value = (secs * card.perYear) / YEAR_SECONDS;
  const shown = num(card, value, gu);
  const unit = card.unit[lang];
  const people = Math.round(value / PERSON_DAY_UNITS).toLocaleString("en-IN");
  const base = `/${lang}`;

  if (view.mode === "pill") {
    return (
      <div className={`gp-pill-wrap${leaving ? " is-leaving" : ""}`} role="status">
        <button type="button" className="gp-pill" onClick={() => expand(card)} aria-label={gu ? "આંકડો ખોલો" : "Open the live counter"}>
          <span className="gp-dot" aria-hidden />
          <b className="gp-num-sm">{shown}</b>
          <span>{card.pill[lang]}</span>
        </button>
        <button type="button" className="gp-x gp-x-sm" onClick={() => close(card)} aria-label={gu ? "બંધ કરો" : "Close"}>×</button>
      </div>
    );
  }

  const lead = card.lead[lang].split("{s}");
  const rate = card.perYear / YEAR_SECONDS;
  const toNext = card.milestone ? card.milestone - (value % card.milestone) : 0;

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
      <button type="button" className="gp-x" onClick={() => close(card)} aria-label={gu ? "બંધ કરો" : "Close"}>×</button>
      <div className="gp-head">
        <span className="gp-icon" aria-hidden>
          <Glyph icon={card.icon} />
        </span>
        <span className="gp-eyebrow">{card.eyebrow[lang]}</span>
      </div>
      <p className="gp-lead">
        {lead[0]}
        {lead.length > 1 && (
          <>
            <b>{duration(secs, gu)}</b>
            {lead[1]}
          </>
        )}
      </p>
      <div className="gp-big">
        <span className="gp-num">{shown}</span>
        <span className={`gp-unit${isSuffix(unit, gu) ? " gp-suffix" : ""}`}>{unit}</span>
      </div>
      {card.milestone && (
        <div className="gp-bar" aria-hidden>
          <i style={{ transform: `scaleX(${1 - toNext / card.milestone})` }} />
          <span>{gu ? `આગલા ₹1 કરોડ ${Math.ceil(toNext / rate)} સેકન્ડમાં` : `Next ₹1 crore in ${Math.ceil(toNext / rate)} s`}</span>
        </div>
      )}
      <p className="gp-eq">{card.eq[lang].replace("{p}", people)}</p>
      <div className="gp-foot">
        <span className="gp-src">{card.src[lang]}</span>
        {card.link && (
          <Link href={`${base}${card.link.href}`} className="gp-link" onClick={() => fold(card)}>
            {card.link.label[lang]}
          </Link>
        )}
      </div>
    </aside>
  );
}
