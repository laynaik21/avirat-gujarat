"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";

/**
 * Festival layer that switches itself on by date (India time).
 * Uttarayan, 1–15 January: kites drift over the top of the home page.
 * Preview any time with ?season=uttarayan.
 */
type Season = "uttarayan" | null;

function seasonNow(): Season {
  const q = new URLSearchParams(window.location.search).get("season");
  if (q === "uttarayan") return q;
  const ist = new Date(Date.now() + 5.5 * 3600 * 1000);
  const m = ist.getUTCMonth() + 1;
  const d = ist.getUTCDate();
  if (m === 1 && d <= 15) return "uttarayan";
  return null;
}

const KITES = [
  { k: "orange", w: "clamp(90px, 11vw, 150px)", left: "58%", top: "9%", dx: "-60px", dy: "28px", t: "9s", dl: "0s" },
  { k: "magenta", w: "clamp(70px, 8vw, 112px)", left: "76%", top: "6%", dx: "40px", dy: "34px", t: "11s", dl: "-3s" },
  { k: "green", w: "clamp(62px, 7vw, 98px)", left: "86%", top: "22%", dx: "-30px", dy: "-26px", t: "10s", dl: "-6s" },
  { k: "white", w: "clamp(44px, 5vw, 70px)", left: "68%", top: "26%", dx: "36px", dy: "-20px", t: "12s", dl: "-2s" },
];

export default function SeasonLayer({ lang }: { lang: Lang }) {
  const [season, setSeason] = useState<Season>(null);
  useEffect(() => {
    const t = setTimeout(() => setSeason(seasonNow()), 0);
    return () => clearTimeout(t);
  }, []);
  if (season !== "uttarayan") return null;
  return (
    <div className="kites" role="img" aria-label={lang === "gu" ? "ઉત્તરાયણના પતંગ" : "Uttarayan kites"}>
      {KITES.map((x) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={x.k}
          src={`/images/craft/kite-${x.k}.webp`}
          alt=""
          className="kite"
          style={{ left: x.left, top: x.top, ["--w" as string]: x.w, ["--dx" as string]: x.dx, ["--dy" as string]: x.dy, ["--t" as string]: x.t, ["--dl" as string]: x.dl }}
        />
      ))}
    </div>
  );
}
