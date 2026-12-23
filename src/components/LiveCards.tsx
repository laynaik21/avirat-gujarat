"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import {
  districtCard,
  greenCard,
  milkCard,
  portsCard,
  PERSON_DAY_UNITS,
  YEAR_SECONDS,
  type Icon,
  type LiveCard,
} from "@/content/liveCards";

/**
 * Live corner cards, each shown once per visit, one open at a time:
 *  - district card: after 4 s on a district page that has one
 *  - green power: 10 s into the visit
 *  - exports: 30 s into the visit
 *  - milk: on the 3rd page
 * After 15 s an open card folds into a small pill (not while the visitor hovers it).
 * Pills stack in the corner and keep counting. Site-wide pills stay on every page of the visit
 * until the visitor closes them one by one; a district pill lives only on its own district page.
 */

const K = {
  start: "ag_visit_start",
  pages: "ag_pages",
  seen: "ag_seen",
  pills: "ag_pills",
};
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
  const n = (x: number, d = 0) =>
    x.toLocaleString("en-IN", {
      minimumFractionDigits: d,
      maximumFractionDigits: d,
    });
  switch (card.kind) {
    case "rupees":
      if (v >= 1e7) return `₹${n(v / 1e7, 2)} ${gu ? "કરોડ" : "crore"}`;
      if (v >= 1e5) return `₹${n(v / 1e5, 1)} ${gu ? "લાખ" : "lakh"}`;
      return `₹${n(v)}`;
    case "kg":
      return v >= 10_000
        ? `${n(v / 1000, 1)} ${gu ? "ટન" : "tonnes"}`
        : `${n(v)} ${gu ? "કિલો" : "kg"}`;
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
            <rect
              key={i}
              x="15"
              y="2.5"
              width="2"
              height="5"
              rx="1"
              fill={c}
              transform={`rotate(${i * 45} 16 16)`}
            />
          ))}
        </g>
      </svg>
    );
  if (icon === "ship")
    return (
      <svg
        viewBox="0 0 32 32"
        width="30"
        height="30"
        className="gp-bob"
        fill="none"
        stroke={c}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 19h20l-3 6H9z" fill={c} stroke="none" />
        <path d="M10 19v-6h12v6M14 13V9h4v4" />
        <path
          d="M4 28c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1 2 1 4 1"
          opacity=".6"
        />
      </svg>
    );
  if (icon === "drop")
    return (
      <svg viewBox="0 0 32 32" width="30" height="30" className="gp-bob">
        <path
          d="M16 4c4 6 8 10 8 15a8 8 0 0 1-16 0c0-5 4-9 8-15z"
          fill="#fff8ec"
        />
        <path
          d="M12 20a4 4 0 0 0 4 4"
          stroke="#c9b48e"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    );
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" className="gp-bob">
      <path
        d="M16 3a9 9 0 0 1 9 9c0 7-9 17-9 17S7 19 7 12a9 9 0 0 1 9-9z"
        fill={c}
      />
      <circle cx="16" cy="12" r="3.5" fill="#2e1e12" />
    </svg>
  );
}

const isDistrict = (id: string) => id.startsWith("d-");

function storedPills(): string[] {
  try {
    return JSON.parse(get(K.pills) || "[]");
  } catch {
    return [];
  }
}

export default function LiveCards({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const path = usePathname();
  const [open, setOpen] = useState<LiveCard | null>(null);
  const [pills, setPills] = useState<string[]>([]);
  const [leaving, setLeaving] = useState<string | null>(null); // id animating out
  const [now, setNow] = useState(0);
  const [start, setStart] = useState(0);
  const hold = useRef(false);
  const openedAt = useRef(0);
  const freeAt = useRef(0); // no new card before this time
  const pageAt = useRef(0);
  const openRef = useRef<LiveCard | null>(null);
  const tickRef = useRef<() => void>(() => {});
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Visit clock and the pills kept from earlier pages of this visit
  useEffect(() => {
    let t0 = Number(get(K.start));
    if (!t0) {
      t0 = Date.now();
      set(K.start, String(t0));
    }
    const id = setTimeout(() => {
      setStart(t0);
      setPills(storedPills());
    }, 0);
    return () => clearTimeout(id);
  }, []);

  // New page: count it, and let go of a district card or pill that belongs to another page
  useEffect(() => {
    pageAt.current = Date.now();
    set(K.pages, String(Number(get(K.pages) || "0") + 1));
    const id = setTimeout(() => {
      setPills((ps) =>
        ps.filter(
          (x) => !isDistrict(x) || path.includes(`/districts/${x.slice(2)}`),
        ),
      );
      if (
        openRef.current &&
        isDistrict(openRef.current.id) &&
        !path.includes(`/districts/${openRef.current.id.slice(2)}`)
      )
        setOpen(null);
    }, 0);
    return () => clearTimeout(id);
  }, [path]);

  // Keep the site-wide pills for the rest of the visit
  useEffect(() => {
    if (start)
      set(K.pills, JSON.stringify(pills.filter((x) => !isDistrict(x))));
  }, [pills, start]);

  // The scheduler ticks every 250 ms and runs the latest tick (set below, after the helpers)
  useEffect(() => {
    if (!start) return;
    const id = setInterval(() => tickRef.current(), 250);
    return () => clearInterval(id);
  }, [start]);

  function cardById(id: string): LiveCard | null {
    if (id === "green") return greenCard;
    if (id === "ports") return portsCard;
    if (id === "milk") return milkCard;
    if (isDistrict(id)) return districtCard(id.slice(2));
    return null;
  }

  function pick(t: number): LiveCard | null {
    const seen = seenList();
    const m = path.match(/\/districts\/([^/?#]+)/);
    if (m) {
      const dc = districtCard(m[1]);
      if (dc && !seen.includes(dc.id) && t - pageAt.current >= DISTRICT_DELAY)
        return dc;
    }
    const el = t - start;
    if (!seen.includes("green") && el >= 10_000) return greenCard;
    if (!seen.includes("ports") && el >= 30_000) return portsCard;
    if (!seen.includes("milk") && Number(get(K.pages) || "0") >= 3)
      return milkCard;
    return null;
  }

  function show(card: LiveCard) {
    set(K.seen, JSON.stringify([...seenList(), card.id]));
    openedAt.current = Date.now();
    openRef.current = card;
    setOpen(card);
    setPills((ps) => (ps.includes(card.id) ? ps : [...ps, card.id]));
  }

  /** Play the quick exit on one element, then run the change */
  function out(id: string, after: () => void) {
    setLeaving(id);
    setTimeout(() => {
      setLeaving(null);
      after();
    }, 180);
  }

  function fold(card: LiveCard) {
    freeAt.current = Date.now() + GAP_MS;
    out(card.id, () => {
      openRef.current = null;
      setOpen(null);
    });
  }

  function closeCard(card: LiveCard) {
    freeAt.current = Date.now() + GAP_MS;
    out(card.id, () => {
      openRef.current = null;
      setOpen(null);
      setPills((ps) => ps.filter((x) => x !== card.id));
    });
  }

  function closePill(id: string) {
    out(`pill-${id}`, () => setPills((ps) => ps.filter((x) => x !== id)));
  }

  function expand(id: string) {
    const card = cardById(id);
    if (!card) return;
    const go = () => {
      openedAt.current = Date.now();
      openRef.current = card;
      setOpen(card);
    };
    if (openRef.current) out(openRef.current.id, go);
    else go();
  }

  // The latest tick, refreshed after every render
  useEffect(() => {
    tickRef.current = () => {
      const t = Date.now();
      setNow(t);
      const o = openRef.current;
      if (o) {
        if (!hold.current && t - openedAt.current > OPEN_MS) fold(o);
        return;
      }
      if (t < freeAt.current) return;
      const next = pick(t);
      if (next) show(next);
    };
  });

  if (!now || !start) return null;
  const secs = Math.max(1, (now - start) / 1000);
  const valueOf = (c: LiveCard) => (secs * c.perYear) / YEAR_SECONDS;
  const visiblePills = pills
    .map(cardById)
    .filter((c): c is LiveCard => !!c && c.id !== open?.id);
  if (!open && !visiblePills.length) return null;

  return (
    <div className="gp-dock">
      {open && renderOpen(open)}
      {visiblePills.map((c) => (
        <div
          key={c.id}
          className={`gp-pill-wrap${leaving === `pill-${c.id}` ? " is-leaving" : ""}`}
          role="status"
        >
          <button
            type="button"
            className="gp-pill"
            onClick={() => expand(c.id)}
            aria-label={gu ? "આંકડો ખોલો" : "Open the live counter"}
          >
            <span className="gp-dot" aria-hidden />
            <b className="gp-num-sm">{num(c, valueOf(c), gu)}</b>
            <span>{c.pill[lang]}</span>
          </button>
          <button
            type="button"
            className="gp-x gp-x-sm"
            onClick={() => closePill(c.id)}
            aria-label={gu ? "બંધ કરો" : "Close"}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );

  function renderOpen(card: LiveCard) {
    const value = valueOf(card);
    const unit = card.unit[lang];
    const people = Math.round(value / PERSON_DAY_UNITS).toLocaleString("en-IN");
    const lead = card.lead[lang].split("{s}");
    const rate = card.perYear / YEAR_SECONDS;
    const toNext = card.milestone
      ? card.milestone - (value % card.milestone)
      : 0;
    return (
      <aside
        className={`gp-card${leaving === card.id ? " is-leaving" : ""}`}
        role="status"
        aria-live="off"
        onMouseEnter={() => (hold.current = true)}
        onMouseLeave={() => (hold.current = false)}
        onFocus={() => (hold.current = true)}
        onBlur={() => (hold.current = false)}
      >
        <span className="gp-ring" aria-hidden />
        <button
          type="button"
          className="gp-x"
          onClick={() => closeCard(card)}
          aria-label={gu ? "બંધ કરો" : "Close"}
        >
          ×
        </button>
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
          <span className="gp-num">{num(card, value, gu)}</span>
          <span className={`gp-unit${isSuffix(unit, gu) ? " gp-suffix" : ""}`}>
            {unit}
          </span>
        </div>
        {card.milestone && (
          <div className="gp-bar" aria-hidden>
            <i
              style={{ transform: `scaleX(${1 - toNext / card.milestone})` }}
            />
            <span>
              {gu
                ? `આગલા ₹1 કરોડ ${Math.ceil(toNext / rate)} સેકન્ડમાં`
                : `Next ₹1 crore in ${Math.ceil(toNext / rate)} s`}
            </span>
          </div>
        )}
        <p className="gp-eq">{card.eq[lang].replace("{p}", people)}</p>
        <div className="gp-foot">
          <span className="gp-src">{card.src[lang]}</span>
          {card.link && (
            <Link
              href={`/${lang}${card.link.href}`}
              className="gp-link"
              onClick={() => fold(card)}
            >
              {card.link.label[lang]}
            </Link>
          )}
        </div>
      </aside>
    );
  }
}
