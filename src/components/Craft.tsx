/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";

/**
 * Hand-made pieces that hang from or stand on an edge of the page:
 * torans over section doorways, latkans down the side margins, and the painted skyline on the footer.
 * Swinging is driven by SwingFX (scroll speed → each drop swings on its own string and settles).
 */

const DROPS = {
  patola: { srcs: ["/images/craft/drop-patola.webp"], lens: [1, 0.86, 0.94, 0.8] },
  mirror: { srcs: ["/images/craft/orn-teardrop.webp", "/images/craft/orn-medallion.webp"], lens: [1, 0.84, 0.94, 0.78] },
} as const;

export function Toran({ kind, count = 13 }: { kind: keyof typeof DROPS; count?: number }) {
  const d = DROPS[kind];
  return (
    <div className={`toran toran-${kind}`} aria-hidden="true">
      <div className="toran-band" />
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="toran-drop" data-swing style={{ left: `${((i + 0.5) / count) * 100}%`, ["--len" as string]: d.lens[i % d.lens.length] }}>
          <img src={d.srcs[i % d.srcs.length]} alt="" loading="lazy" draggable={false} />
        </span>
      ))}
    </div>
  );
}

export function Latkans() {
  return (
    <div className="latkans" aria-hidden="true">
      <span className="latkan latkan-l" data-swing data-max="9">
        <img src="/images/craft/latkan-mirror.webp" alt="" draggable={false} />
      </span>
      <span className="latkan latkan-r" data-swing data-max="9">
        <img src="/images/craft/latkan-parrot.webp" alt="" draggable={false} />
      </span>
    </div>
  );
}

export function Skyline({ label }: { label: string }) {
  return (
    <div className="skyline" role="img" aria-label={label}>
      <img src="/images/craft/skyline.webp" alt="" loading="lazy" draggable={false} />
    </div>
  );
}

/** Paints a saffron brush stroke under the last `n` words of a headline. */
export function brush(text: string, n = 2): ReactNode {
  const words = text.trim().split(/\s+/);
  if (words.length <= n) return <span className={`brush b${pick(text)}`}>{text}</span>;
  const head = words.slice(0, -n).join(" ");
  const tail = words.slice(-n).join(" ");
  return (
    <>
      {head} <span className={`brush b${pick(text)}`}>{tail}</span>
    </>
  );
}

function pick(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return (h % 5) + 1;
}

const ORN = { m: "/images/craft/orn-medallion.webp", t: "/images/craft/orn-teardrop.webp" } as const;
// spread along the whole rail: varied sizes and cord lengths, never a regular row
const CLUSTER: { o: keyof typeof ORN; x: number; h: number; t: number }[] = [
  { o: "m", x: 3, h: 190, t: -70 },
  { o: "t", x: 10, h: 240, t: -20 },
  { o: "m", x: 17.5, h: 160, t: -120 },
  { o: "t", x: 24, h: 205, t: -55 },
  { o: "m", x: 31.5, h: 235, t: -15 },
  { o: "t", x: 38.5, h: 170, t: -110 },
  { o: "m", x: 45.5, h: 210, t: -60 },
  { o: "t", x: 52.5, h: 250, t: -10 },
  { o: "m", x: 59.5, h: 165, t: -115 },
  { o: "t", x: 66.5, h: 225, t: -40 },
  { o: "m", x: 73.5, h: 245, t: -25 },
  { o: "t", x: 80.5, h: 175, t: -100 },
  { o: "m", x: 88, h: 200, t: -50 },
  { o: "t", x: 95.5, h: 230, t: -30 },
];

/** A cluster of Gujarati ornaments at different heights, hanging from a section's top edge. */
export function Cluster() {
  return (
    <div className="cluster" aria-hidden="true">
      {CLUSTER.map((c, i) => (
        <span key={i} className="cluster-orn" data-swing data-max="11" style={{ left: `${c.x}%`, top: c.t, ["--h" as string]: `${c.h}px` }}>
          <img src={ORN[c.o]} alt="" loading="lazy" draggable={false} />
        </span>
      ))}
    </div>
  );
}
