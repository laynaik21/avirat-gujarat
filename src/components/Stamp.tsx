"use client";

import { useId } from "react";
import type { Lang } from "@/lib/i18n";
import { getDistrict } from "@/content/districts";
import { REGION_INK, fmtDate, stampImage } from "@/lib/passport";

function tilt(slug: string) {
  let h = 0;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) % 997;
  return (h % 17) - 8;
}

/**
 * A district's rubber stamp: the district's landmark photo inked in the region's colour,
 * inside a double ring with the name on top and the date (or "અવિરત ગુજરાત") below.
 * Unearned slots show a dashed empty ring.
 */
export default function Stamp({ slug, lang, earned, date, size = 120, thump = false }: { slug: string; lang: Lang; earned: boolean; date?: string; size?: number; thump?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const d = getDistrict(slug);
  if (!d) return null;
  const ink = REGION_INK[d.region];
  const name = d.name[lang];
  const bottom = earned && date ? fmtDate(date, lang) : lang === "gu" ? "અવિરત ગુજરાત" : "AVIRAT GUJARAT";
  const fs = name.length > 11 ? 9.5 : name.length > 8 ? 11 : 12.5;

  if (!earned) {
    return (
      <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label={lang === "gu" ? `${name}: સ્ટેમ્પ બાકી` : `${name}: no stamp yet`} className="stamp-svg empty">
        <defs>
          <path id={`t${uid}`} d="M 21 60 A 39 39 0 0 1 99 60" />
        </defs>
        <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" opacity="0.45" />
        <text fontSize={fs} fontWeight="700" fill="currentColor" opacity="0.6" textAnchor="middle" style={{ fontFamily: "var(--font-head)" }}>
          <textPath href={`#t${uid}`} startOffset="50%">{name}</textPath>
        </text>
        <text x="60" y="76" fontSize="26" textAnchor="middle" fill="currentColor" opacity="0.3">?</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label={lang === "gu" ? `${name}નો સ્ટેમ્પ` : `${name} stamp`} className={`stamp-svg ${thump ? "thump" : ""}`} style={{ transform: `rotate(${tilt(slug)}deg)` }}>
      <defs>
        <path id={`t${uid}`} d="M 21 60 A 39 39 0 0 1 99 60" />
        <path id={`b${uid}`} d="M 15 60 A 45 45 0 0 0 105 60" />
        <clipPath id={`c${uid}`}><circle cx="60" cy="60" r="31" /></clipPath>
        <filter id={`i${uid}`} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.35" intercept="-0.12" />
            <feFuncG type="linear" slope="1.35" intercept="-0.12" />
            <feFuncB type="linear" slope="1.35" intercept="-0.12" />
          </feComponentTransfer>
          <feComponentTransfer>
            <feFuncR type="table" tableValues={`${parseInt(ink.slice(1, 3), 16) / 255} 1`} />
            <feFuncG type="table" tableValues={`${parseInt(ink.slice(3, 5), 16) / 255} 1`} />
            <feFuncB type="table" tableValues={`${parseInt(ink.slice(5, 7), 16) / 255} 1`} />
          </feComponentTransfer>
        </filter>
        <filter id={`g${uid}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed={slug.length} result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.45" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#g${uid})`}>
        <circle cx="60" cy="60" r="56" fill="#FFF8EC" fillOpacity="0.9" stroke={ink} strokeWidth="3" />
        <circle cx="60" cy="60" r="50.5" fill="none" stroke={ink} strokeWidth="1.2" />
        <circle cx="60" cy="60" r="33" fill="none" stroke={ink} strokeWidth="1.6" />
      </g>
        <image href={stampImage(slug)} x="29" y="29" width="62" height="62" preserveAspectRatio="xMidYMid slice" clipPath={`url(#c${uid})`} filter={`url(#i${uid})`} />
      <g filter={`url(#g${uid})`}>
        <text fontSize={fs} fontWeight="800" fill={ink} textAnchor="middle" style={{ fontFamily: "var(--font-head)" }}>
          <textPath href={`#t${uid}`} startOffset="50%">{name}</textPath>
        </text>
        <text fontSize="7.5" fontWeight="700" fill={ink} textAnchor="middle" letterSpacing="0.6" style={{ fontFamily: "var(--font-head)" }}>
          <textPath href={`#b${uid}`} startOffset="50%">{bottom}</textPath>
        </text>
        <text x="14" y="63" fontSize="8" fill={ink} textAnchor="middle">★</text>
        <text x="106" y="63" fontSize="8" fill={ink} textAnchor="middle">★</text>
      </g>
    </svg>
  );
}
