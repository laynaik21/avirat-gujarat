"use client";

import { useState } from "react";
import { gujaratMap, getDistrict } from "@/content/districts";
import type { Lang } from "@/lib/i18n";

type Props = {
  lang: Lang;
  selected?: string;
  onSelect?: (slug: string) => void;
  label: string;
  /** colours per district slug, e.g. explored or leaderboard shading */
  fills?: Record<string, string>;
  showSelectedLabel?: boolean;
  /** drag-and-drop target: called with the district slug and the dragged item's id */
  onDropItem?: (slug: string, itemId: string) => void;
  /** small labels drawn on districts, e.g. matched items */
  marks?: Record<string, string>;
  /** district lit up by a drag that the parent tracks itself (pointer drag) */
  hot?: string | null;
  /** sticker images pinned on districts */
  stickers?: Record<string, string[]>;
};

export default function GujaratMap({ lang, selected, onSelect, label, fills, showSelectedLabel = true, onDropItem, marks, hot, stickers }: Props) {
  const [hover, setHover] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<string | null>(null);
  const hoverSlug = hot ?? dragOver ?? hover;
  const hovered = hoverSlug ? gujaratMap.shapes.find((s) => s.slug === hoverSlug) : null;
  const sel = selected ? gujaratMap.shapes.find((s) => s.slug === selected) : null;
  return (
    <div style={{ position: "relative" }}>
      <svg viewBox={`0 0 ${gujaratMap.w} ${gujaratMap.h}`} role="group" aria-label={label} className="gmap" style={{ width: "100%", height: "auto", display: "block" }}>
        {gujaratMap.shapes.map((s) => {
          const name = getDistrict(s.slug)?.name[lang] ?? s.slug;
          return (
            <path
              key={s.slug}
              d={s.d}
              data-slug={s.slug}
              className={s.slug === selected ? "sel" : undefined}
              style={dragOver === s.slug || hot === s.slug ? { fill: "#E8900C" } : fills?.[s.slug] && s.slug !== selected ? { fill: fills[s.slug] } : undefined}
              onDragOver={onDropItem ? (e) => { e.preventDefault(); if (dragOver !== s.slug) setDragOver(s.slug); } : undefined}
              onDragLeave={onDropItem ? () => setDragOver(null) : undefined}
              onDrop={onDropItem ? (e) => { e.preventDefault(); setDragOver(null); const id = e.dataTransfer.getData("text/plain"); if (id) onDropItem(s.slug, id); } : undefined}
              role="button"
              tabIndex={0}
              aria-label={name}
              aria-pressed={s.slug === selected}
              onMouseEnter={() => setHover(s.slug)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(s.slug)}
              onBlur={() => setHover(null)}
              onClick={() => onSelect?.(s.slug)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect?.(s.slug);
                }
              }}
            />
          );
        })}
        {marks && gujaratMap.shapes.filter((s) => marks[s.slug]).map((s) => (
          <g key={`m-${s.slug}`} style={{ pointerEvents: "none" }}>
            <circle cx={s.cx} cy={s.cy} r={17} fill="#1E5E52" stroke="#fff" strokeWidth={3} />
            <text x={s.cx} y={s.cy + 7} textAnchor="middle" style={{ font: "800 20px var(--font-head)", fill: "#fff" }}>{marks[s.slug]}</text>
          </g>
        ))}
        {stickers && gujaratMap.shapes.filter((s) => stickers[s.slug]?.length).map((s) =>
          stickers[s.slug].map((src, i, all) => {
            const size = 92;
            const dx = (i - (all.length - 1) / 2) * 46;
            return (
              <image key={`st-${s.slug}-${i}`} href={src} x={s.cx - size / 2 + dx} y={s.cy - size / 2 - 6} width={size} height={size} className="map-sticker" style={{ pointerEvents: "none" }} />
            );
          }),
        )}
        {showSelectedLabel && sel && (
          <text x={sel.cx} y={sel.cy} textAnchor="middle" style={{ font: "800 30px var(--font-head)", fill: "#fff", pointerEvents: "none" }}>
            {getDistrict(sel.slug)?.name[lang]}
          </text>
        )}
      </svg>
      {hovered && hovered.slug !== selected && (
        <div className="map-tip" style={{ left: `${(hovered.cx / gujaratMap.w) * 100}%`, top: `${(hovered.cy / gujaratMap.h) * 100}%` }}>
          <b>{getDistrict(hovered.slug)?.name[lang]}</b>
        </div>
      )}
    </div>
  );
}
