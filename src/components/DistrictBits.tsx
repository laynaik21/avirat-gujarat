"use client";

import { useState } from "react";
import Link from "next/link";
import type { Lang, T } from "@/lib/i18n";
import type { QuizQ } from "@/content/districtPages";
import { getDistrict } from "@/content/districts";
import { TOTAL, earnStamp, setHome, useHome, useStamps } from "@/lib/passport";
import Stamp from "./Stamp";
import Confetti from "./Confetti";

/** "આ મારો જિલ્લો": marks the visitor's home district on this phone (used later by the passport and the scoreboard). */
export function HomeButton({ slug, lang, name }: { slug: string; lang: Lang; name: string }) {
  const gu = lang === "gu";
  const home = useHome();
  const mine = home === slug;
  return (
    <button type="button" className={`btn ${mine ? "btn-green" : "btn-saffron"}`} aria-pressed={mine} onClick={() => setHome(mine ? "" : slug)}>
      {mine ? (gu ? `✓ ${name} મારો જિલ્લો છે` : `✓ ${name} is my district`) : gu ? "આ મારો જિલ્લો" : "This is my district"}
    </button>
  );
}

/** "તમારા જિલ્લાને ઓળખો": 3 questions; 2 right earns the district's passport stamp (kept on this phone). */
/** Three questions from the pool: the first three on a first visit, a fresh draw after each try. */
function draw(pool: number, last: number[]): number[] {
  const ids = Array.from({ length: pool }, (_, i) => i);
  const fresh = ids.filter((i) => !last.includes(i)).sort(() => Math.random() - 0.5);
  const rest = ids.filter((i) => last.includes(i)).sort(() => Math.random() - 0.5);
  return [...fresh, ...rest].slice(0, 3);
}

const PASS = 3;

export function DistrictQuiz({ slug, lang, name, quiz: pool, extra, neighbours = [] }: { slug: string; lang: Lang; name: string; quiz: QuizQ[]; extra?: { medium: QuizQ; hard: QuizQ }; neighbours?: string[] }) {
  const [set, setSet] = useState<number[]>(() => [0, 1, 2].filter((i) => i < pool.length));
  // three easy questions from the pool, then one slightly difficult and one difficult
  const quiz = [...set.map((i) => pool[i]), ...(extra ? [extra.medium, extra.hard] : [])];
  const level = (qi: number) => (qi < set.length ? null : qi === set.length ? "medium" : "hard");
  const gu = lang === "gu";
  const tt = (x: T) => x[lang];
  const stamps = useStamps();
  const has = stamps.has(slug);
  const [fresh, setFresh] = useState(false);
  const [picks, setPicks] = useState<(number | null)[]>(() => quiz.map(() => null));
  const done = picks.every((p) => p !== null);
  const right = picks.filter((p, i) => p === quiz[i].answer).length;
  const passed = done && right >= PASS;
  const nextDoor = neighbours.map((n) => getDistrict(n)).find((x) => x && !stamps.has(x.slug));

  function pick(qi: number, oi: number) {
    if (picks[qi] !== null) return;
    const next = picks.map((p, i) => (i === qi ? oi : p));
    setPicks(next);
    const allDone = next.every((p) => p !== null);
    const score = next.filter((p, i) => p === quiz[i].answer).length;
    if (allDone && score >= PASS && !has) {
      earnStamp(slug);
      setFresh(true);
    }
  }

  return (
    <div className="card stack" style={{ padding: 28, gap: 22 }}>
      {quiz.map((q, qi) => (
        <fieldset key={`${set[qi]}-${qi}`} className="quiz-q">
          <legend className="h3" style={{ fontSize: 20 }}>{qi + 1}. {tt(q.q)}{level(qi) && <span className={`quiz-level ${level(qi)}`}>{level(qi) === "medium" ? (gu ? "થોડો અઘરો" : "Trickier") : gu ? "અઘરો" : "Hard"}</span>}</legend>
          <div className="quiz-opts">
            {q.options.map((o, oi) => {
              const chosen = picks[qi] === oi;
              const state = picks[qi] === null ? "" : oi === q.answer ? "right" : chosen ? "wrong" : "dim";
              return (
                <button key={oi} type="button" className={`quiz-opt ${state}`} aria-pressed={chosen} disabled={picks[qi] !== null} onClick={() => pick(qi, oi)}>
                  {tt(o)}
                </button>
              );
            })}
          </div>
          {picks[qi] !== null && <p className="small" style={{ margin: 0 }} aria-live="polite">{picks[qi] === q.answer ? "✅ " : "💡 "}{tt(q.why)}</p>}
        </fieldset>
      ))}
      {done && (
        <div className={`quiz-result ${passed ? "pass" : ""}`} aria-live="polite">
          {passed ? (
            <>
              <Stamp slug={slug} lang={lang} earned date={stamps.date(slug)} size={108} thump={fresh} />
              <span className="stack" style={{ gap: 6 }}>
                <b>{gu ? `${right}/${quiz.length} સાચા! ${name}નો પાસપોર્ટ સ્ટેમ્પ મળ્યો.` : `${right}/${quiz.length} right! You've earned the ${name} passport stamp.`}</b>
                <span className="small">{gu ? `તમારા પાસપોર્ટમાં હવે ${stamps.list.length}/${TOTAL} સ્ટેમ્પ છે.` : `Your passport now has ${stamps.list.length}/${TOTAL} stamps.`}{nextDoor ? (gu ? ` પડોશી ${nextDoor.name.gu} હજી ખાલી છે.` : ` Next door, ${nextDoor.name.en} is still empty.`) : ""}</span>
                <span style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <Link href={`/${lang}/play/passport`} className="btn btn-red" style={{ padding: "8px 14px", fontSize: 15 }}>{gu ? "મારો પાસપોર્ટ જુઓ →" : "See my passport →"}</Link>
                  {nextDoor && <Link href={`/${lang}/districts/${nextDoor.slug}`} className="btn btn-ghost" style={{ padding: "8px 14px", fontSize: 15 }}>{nextDoor.name[lang]} →</Link>}
                </span>
              </span>
              {fresh && <Confetti />}
            </>
          ) : (
            <span>
              <b>{gu ? `${right}/${quiz.length} સાચા.` : `${right}/${quiz.length} right.`}</b> {gu ? "પાનું ફરી વાંચો અને ફરી પ્રયાસ કરો." : "Read the page again and try once more."}{" "}
              <button type="button" className="btn btn-ghost" style={{ padding: "6px 12px", marginLeft: 6 }} onClick={() => { setSet(draw(pool.length, set)); setPicks(quiz.map(() => null)); }}>{gu ? "ફરી રમો" : "Try again"}</button>
            </span>
          )}
        </div>
      )}
      {has && !done && <p className="small muted" style={{ margin: 0 }}>{gu ? `✓ ${name}નો સ્ટેમ્પ તમારી પાસે છે.` : `✓ You already have the ${name} stamp.`}</p>}
    </div>
  );
}
