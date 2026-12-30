"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { MILESTONES, type Milestone } from "@/content/timeMachine";
import { DEPT_NAMES } from "@/content/deptNames";
import { useClientValue } from "@/lib/profile";
import ShareScore from "./ShareScore";

/**
 * "Put it in order": five milestones from different years, shuffled. Move them into the order
 * they happened, then check. Every milestone and year is from the research sheet.
 */

const SIZE = 5;

function shuffle<X>(a: X[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** five milestones, each from a different year at least two years apart, in a shuffled order */
function pickRound(random: boolean): Milestone[] {
  const pool = random ? shuffle(MILESTONES) : MILESTONES;
  const chosen: Milestone[] = [];
  for (const m of pool) {
    if (chosen.every((c) => Math.abs(c.year - m.year) >= 2)) chosen.push(m);
    if (chosen.length === SIZE) break;
  }
  if (!random) return [chosen[2], chosen[0], chosen[4], chosen[1], chosen[3]];
  let out = shuffle(chosen);
  // never start already in order
  while (out.every((m, i) => i === 0 || out[i - 1].year <= m.year)) out = shuffle(chosen);
  return out;
}

const serverRound = pickRound(false);
let cached: Milestone[] | null = null;

export default function OrderGame({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const initial = useClientValue(() => (cached ??= pickRound(true)), serverRound);
  const [override, setOverride] = useState<Milestone[] | null>(null);
  const [checked, setChecked] = useState(false);
  const items = override ?? initial;
  const sorted = [...items].sort((a, b) => a.year - b.year);
  const score = items.filter((m, i) => m.year === sorted[i].year).length;

  function move(i: number, dir: -1 | 1) {
    const j = i + dir;
    if (checked || j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    setOverride(next);
  }
  function again() {
    setOverride(pickRound(true));
    setChecked(false);
  }

  return (
    <div className="card game-card" data-live>
      <div className="row-between" style={{ alignItems: "center" }}>
        <div className="stack" style={{ gap: 4 }}>
          <span className="eyebrow">{gu ? "ક્રમમાં ગોઠવો" : "Put it in order"}</span>
          <h3 className="h2" style={{ fontSize: 32 }}>{gu ? "પહેલાં શું થયું?" : "What came first?"}</h3>
        </div>
      </div>
      <p className="small muted" style={{ margin: 0 }}>
        {gu ? "તીરથી ખસેડીને સૌથી જૂનું ઉપર અને સૌથી નવું નીચે મૂકો, પછી તપાસો." : "Use the arrows to put the earliest at the top and the latest at the bottom, then check."}
      </p>
      <ol className="order-list">
        {items.map((m, i) => {
          const right = checked && m.year === sorted[i].year;
          return (
            <li key={m.title.en} className={`order-item${checked ? (right ? " ok" : " no") : ""}`}>
              <span className="order-n num">{i + 1}</span>
              <span className="order-text">
                <span className="tm-title">{m.title[lang]}</span>
                <span className="tm-dept">{DEPT_NAMES[m.dept]?.short[lang]}</span>
                {checked ? <b className="order-when">{m.when[lang]}</b> : null}
              </span>
              {!checked ? (
                <span className="order-moves">
                  <button type="button" aria-label={gu ? "ઉપર ખસેડો" : "Move up"} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
                  <button type="button" aria-label={gu ? "નીચે ખસેડો" : "Move down"} disabled={i === items.length - 1} onClick={() => move(i, 1)}>↓</button>
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
      {!checked ? (
        <button type="button" className="btn btn-saffron" style={{ alignSelf: "flex-start" }} onClick={() => setChecked(true)}>
          {gu ? "તપાસો" : "Check"}
        </button>
      ) : (
        <div className="game-end">
          <span className="num" style={{ fontSize: 44, color: "var(--saffron-text)" }}>{score}/{items.length}</span>
          <span>{gu ? "સાચી જગ્યાએ. વર્ષો હવે દરેક કાર્ડ પર દેખાય છે." : "in the right place. The years now show on each card."}</span>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <ShareScore
              lang={lang}
              game="order"
              eyebrow={gu ? "ક્રમમાં ગોઠવો" : "Put it in order"}
              headline={gu ? "ગુજરાતનાં 25 વર્ષ: પહેલાં શું થયું?" : "25 years of Gujarat: what came first?"}
              big={`${score}/${items.length}`}
              bigLabel={gu ? "સાચા ક્રમમાં. તમે?" : "in the right order. You?"}
              text={gu ? `મેં ગુજરાતનાં સીમાચિહ્નો ${score}/${items.length} સાચા ક્રમમાં ગોઠવ્યાં! તમે?` : `I put ${score}/${items.length} of Gujarat's milestones in the right order. Can you?`}
              path="/play"
              data={{ game: "order", score, of: items.length }}
            />
            <button type="button" className="btn btn-ghost" onClick={again}>{gu ? "નવો રાઉન્ડ" : "New round"}</button>
          </div>
        </div>
      )}
    </div>
  );
}
