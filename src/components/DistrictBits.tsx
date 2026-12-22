"use client";

import { useState, useSyncExternalStore } from "react";
import type { Lang, T } from "@/lib/i18n";
import type { QuizQ } from "@/content/districtPages";

const HOME = "ag_home_district";
const STAMPS = "ag_quiz_stamps";
const EV = "ag-district";

function read(key: string) {
  try {
    return localStorage.getItem(key) || "";
  } catch {
    return "";
  }
}
function write(key: string, v: string) {
  try {
    localStorage.setItem(key, v);
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(EV));
}
function sub(cb: () => void) {
  window.addEventListener(EV, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EV, cb);
    window.removeEventListener("storage", cb);
  };
}

/** "આ મારો જિલ્લો": marks the visitor's home district on this phone (used later by the passport and the scoreboard). */
export function HomeButton({ slug, lang, name }: { slug: string; lang: Lang; name: string }) {
  const gu = lang === "gu";
  const home = useSyncExternalStore(sub, () => read(HOME), () => "");
  const mine = home === slug;
  return (
    <button type="button" className={`btn ${mine ? "btn-green" : "btn-saffron"}`} aria-pressed={mine} onClick={() => write(HOME, mine ? "" : slug)}>
      {mine ? (gu ? `✓ ${name} મારો જિલ્લો છે` : `✓ ${name} is my district`) : gu ? "આ મારો જિલ્લો" : "This is my district"}
    </button>
  );
}

/** "તમારા જિલ્લાને ઓળખો": 3 questions; 2 right earns the district's passport stamp (kept on this phone). */
export function DistrictQuiz({ slug, lang, name, quiz }: { slug: string; lang: Lang; name: string; quiz: QuizQ[] }) {
  const gu = lang === "gu";
  const tt = (x: T) => x[lang];
  const stamps = useSyncExternalStore(sub, () => read(STAMPS), () => "");
  const has = stamps.split(",").includes(slug);
  const [picks, setPicks] = useState<(number | null)[]>(quiz.map(() => null));
  const done = picks.every((p) => p !== null);
  const right = picks.filter((p, i) => p === quiz[i].answer).length;
  const passed = done && right >= 2;

  function pick(qi: number, oi: number) {
    if (picks[qi] !== null) return;
    const next = picks.map((p, i) => (i === qi ? oi : p));
    setPicks(next);
    const allDone = next.every((p) => p !== null);
    const score = next.filter((p, i) => p === quiz[i].answer).length;
    if (allDone && score >= 2 && !has) write(STAMPS, [...stamps.split(",").filter(Boolean), slug].join(","));
  }

  return (
    <div className="card stack" style={{ padding: 28, gap: 22 }}>
      {quiz.map((q, qi) => (
        <fieldset key={qi} className="quiz-q">
          <legend className="h3" style={{ fontSize: 20 }}>{qi + 1}. {tt(q.q)}</legend>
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
              <span className="quiz-stamp" aria-hidden="true">{name}<br />✓</span>
              <span>
                <b>{gu ? `${right}/3 સાચા! ${name}નો પાસપોર્ટ સ્ટેમ્પ મળ્યો.` : `${right}/3 right! You've earned the ${name} passport stamp.`}</b>
                <br />
                <span className="small">{gu ? "યાત્રા પાસપોર્ટ જલદી આવે છે: તમારો સ્ટેમ્પ આ ફોન પર સાચવેલો છે." : "The Yatra passport is coming soon: your stamp is saved on this phone."}</span>
              </span>
            </>
          ) : (
            <span>
              <b>{gu ? `${right}/3 સાચા.` : `${right}/3 right.`}</b> {gu ? "પાનું ફરી વાંચો અને ફરી પ્રયાસ કરો." : "Read the page again and try once more."}{" "}
              <button type="button" className="btn btn-ghost" style={{ padding: "6px 12px", marginLeft: 6 }} onClick={() => setPicks(quiz.map(() => null))}>{gu ? "ફરી રમો" : "Try again"}</button>
            </span>
          )}
        </div>
      )}
      {has && !done && <p className="small muted" style={{ margin: 0 }}>{gu ? `✓ ${name}નો સ્ટેમ્પ તમારી પાસે છે.` : `✓ You already have the ${name} stamp.`}</p>}
    </div>
  );
}
