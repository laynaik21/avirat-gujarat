"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { DEPARTMENTS } from "@/content/departments";
import { SOURCES, type Counter, type Point } from "@/content/timeMachine";
import { useClientValue } from "@/lib/profile";
import ShareScore from "./ShareScore";

/**
 * "Then or now?": a figure appears, the player says whether it is Gujarat around 2001 or today.
 * Cards come from department series that have a like-for-like figure near 2001 and a recent one.
 */

type Card = { id: string; c: Counter; then: Point; now: Point; showNow: boolean };

const POOL: { id: string; c: Counter; then: Point; now: Point }[] = (() => {
  const seen = new Set<string>();
  const out: { id: string; c: Counter; then: Point; now: Point }[] = [];
  for (const d of DEPARTMENTS) {
    for (const c of d.indicators) {
      if (seen.has(c.id) || c.noCompare || c.points.length < 2) continue;
      const then = c.points[0];
      const now = c.points[c.points.length - 1];
      if (then.slot > 2003 || now.slot < 2020 || then.value === now.value) continue;
      seen.add(c.id);
      out.push({ id: c.id, c, then, now });
    }
  }
  return out;
})();

const ROUND = Math.min(8, POOL.length);

function shuffle<X>(a: X[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
const serverRound: Card[] = POOL.slice(0, ROUND).map((p, i) => ({ ...p, showNow: i % 2 === 0 }));
const freshRound = (): Card[] => shuffle(POOL).slice(0, ROUND).map((p) => ({ ...p, showNow: Math.random() < 0.5 }));
let cached: Card[] | null = null;

function fmt(v: number, dec: number) {
  return v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

export default function ThenOrNow({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const initial = useClientValue(() => (cached ??= freshRound()), serverRound);
  const [override, setOverride] = useState<Card[] | null>(null);
  const round = override ?? initial;
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const card = round[i];
  const answered = answers.length > i;
  const finished = answers.length === round.length;
  const score = answers.filter(Boolean).length;

  function pick(saysNow: boolean) {
    if (answered) return;
    setAnswers([...answers, saysNow === card.showNow]);
  }
  function again() {
    setOverride(freshRound());
    setI(0);
    setAnswers([]);
  }

  const shown = card.showNow ? card.now : card.then;
  const src = SOURCES[shown.src];

  return (
    <div className="card game-card" data-live>
      <div className="row-between" style={{ alignItems: "center" }}>
        <div className="stack" style={{ gap: 4 }}>
          <span className="eyebrow">{gu ? "ત્યારે કે આજે?" : "Then or now?"}</span>
          <h3 className="h2" style={{ fontSize: 32 }}>{gu ? "આ 2001નું ગુજરાત છે કે આજનું?" : "Is this Gujarat in 2001, or today?"}</h3>
        </div>
        <span className="num" style={{ fontSize: 28 }}>{Math.min(i + 1, round.length)}/{round.length}</span>
      </div>

      {card ? (
        <div className="ton-card" key={`${card.id}-${i}`}>
          <span className="tm-label">{card.c.label[lang]}</span>
          <p className="ton-fig">
            <span className="num">{card.c.prefix}{fmt(shown.value, card.c.dec)}</span> <span className="tm-unit">{card.c.unit[lang]}</span>
          </p>
          {!answered ? (
            <div className="ton-btns">
              <button type="button" className="btn btn-ghost" onClick={() => pick(false)}>{gu ? "લગભગ 2001" : "Around 2001"}</button>
              <button type="button" className="btn btn-dark" onClick={() => pick(true)}>{gu ? "આજે" : "Today"}</button>
            </div>
          ) : (
            <div className="ton-reveal" role="status">
              <b className={answers[i] ? "ton-ok" : "ton-no"}>{answers[i] ? (gu ? "સાચું!" : "Right!") : (gu ? "ના." : "Not quite.")}</b>{" "}
              {gu ? `આ ${shown.year}નો આંકડો છે.` : `This is the figure for ${shown.year}.`}
              <span className="ton-pair">
                {card.then.year}: <b>{fmt(card.then.value, card.c.dec)}</b> → {card.now.year}: <b>{fmt(card.now.value, card.c.dec)}</b> {card.c.unit[lang]}
              </span>
              <span className="src">
                {src?.url ? <a href={src.url} target="_blank" rel="noopener noreferrer">{src.name[lang]}</a> : src?.name[lang]}
              </span>
              {i < round.length - 1 ? (
                <button type="button" className="btn btn-saffron" onClick={() => setI(i + 1)}>{gu ? "આગળ →" : "Next →"}</button>
              ) : null}
            </div>
          )}
        </div>
      ) : null}

      {finished ? (
        <div className="game-end">
          <span className="num" style={{ fontSize: 44, color: "var(--saffron-text)" }}>{score}/{round.length}</span>
          <span>{gu ? "સાચા જવાબ. ગુજરાત કેટલું બદલાયું, તમે બરાબર ઓળખ્યું?" : "right. Did you spot how much Gujarat has changed?"}</span>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <ShareScore
              lang={lang}
              game="thennow"
              eyebrow={gu ? "ત્યારે કે આજે?" : "Then or now?"}
              headline={gu ? "2001નું ગુજરાત કે આજનું?" : "Gujarat in 2001, or today?"}
              big={`${score}/${round.length}`}
              bigLabel={gu ? "સાચા જવાબ. તમે કેટલા ઓળખી શકો?" : "right. How many can you get?"}
              text={gu ? `મેં 'ત્યારે કે આજે?' રમતમાં ${score}/${round.length} સાચા કર્યા! તમે?` : `I got ${score}/${round.length} in 'Then or now?'. Can you beat me?`}
              path="/play"
              data={{ game: "thennow", score, of: round.length }}
            />
            <button type="button" className="btn btn-ghost" onClick={again}>{gu ? "ફરી રમો" : "Play again"}</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
