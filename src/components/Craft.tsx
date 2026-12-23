/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";

/**
 * Hand-made pieces that hang from or stand on an edge of the page:
 * torans over section doorways, latkans down the side margins, and the painted skyline on the footer.
 * Swinging is driven by SwingFX (scroll speed → each drop swings on its own string and settles).
 */

const DROPS = {
  bead: { src: "/images/craft/drop-bead.webp", lens: [1, 0.82, 0.92, 0.76] },
  patola: { src: "/images/craft/drop-patola.webp", lens: [1, 0.86, 0.94, 0.8] },
} as const;

export function Toran({ kind, count = 13 }: { kind: keyof typeof DROPS; count?: number }) {
  const d = DROPS[kind];
  return (
    <div className={`toran toran-${kind}`} aria-hidden="true">
      <div className="toran-band" />
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="toran-drop" data-swing style={{ left: `${((i + 0.5) / count) * 100}%`, ["--len" as string]: d.lens[i % d.lens.length] }}>
          <img src={d.src} alt="" loading="lazy" draggable={false} />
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
