"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import type { Lang } from "@/lib/i18n";
import { DEPARTMENTS } from "@/content/departments";
import { DEPT_NAMES } from "@/content/deptNames";
import { passMark, quizFor } from "@/lib/deptQuiz";
import ShareScore from "./ShareScore";
import Confetti from "./Confetti";

/** Department stamps kept on this phone: { slug: ISO date }. */
const KEY = "ag_dept_stamps";
const EV = "ag-dept-stamps";
function read() {
  try {
    return localStorage.getItem(KEY) || "{}";
  } catch {
    return "{}";
  }
}
function subscribe(cb: () => void) {
  window.addEventListener(EV, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EV, cb);
    window.removeEventListener("storage", cb);
  };
}
function earn(slug: string) {
  const all = JSON.parse(read()) as Record<string, string>;
  if (!all[slug]) all[slug] = new Date().toISOString();
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(EV));
}

/** A department's rubber stamp: a double ring in the department's colour with its name on the arc. */
function DeptStamp({ slug, lang, earned, size = 112 }: { slug: string; lang: Lang; earned: boolean; size?: number }) {
  const d = DEPARTMENTS.find((x) => x.slug === slug)!;
  const name = DEPT_NAMES[slug].short[lang];
  const id = `arc-${slug}`;
  const fs = name.length > 16 ? 9 : name.length > 11 ? 10.5 : 12.5;
  const ink = earned ? d.color : "currentColor";
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={`dstamp${earned ? " on" : ""}`} role="img" aria-label={earned ? name : `${name}: ${lang === "gu" ? "સ્ટેમ્પ બાકી" : "no stamp yet"}`}>
      <defs>
        <path id={id} d="M 20 60 A 40 40 0 0 1 100 60" />
        <path id={`${id}-b`} d="M 24 64 A 36 36 0 0 0 96 64" />
      </defs>
      <circle cx="60" cy="60" r="54" fill="none" stroke={ink} strokeWidth={earned ? 3 : 2} strokeDasharray={earned ? undefined : "5 5"} opacity={earned ? 1 : 0.45} />
      {earned ? <circle cx="60" cy="60" r="47" fill="none" stroke={ink} strokeWidth="1.5" /> : null}
      <text fontSize={fs} fontWeight="700" fill={ink} opacity={earned ? 1 : 0.6} textAnchor="middle" style={{ fontFamily: "var(--font-head)" }}>
        <textPath href={`#${id}`} startOffset="50%">{name}</textPath>
      </text>
      {earned ? (
        <>
          <text x="60" y="70" fontSize="26" textAnchor="middle" fill={ink} style={{ fontFamily: "var(--font-head)", fontWeight: 800 }}>✓</text>
          <text fontSize="8.5" fontWeight="700" fill={ink} textAnchor="middle" letterSpacing="1">
            <textPath href={`#${id}-b`} startOffset="50%">{lang === "gu" ? "અવિરત ગુજરાત" : "AVIRAT GUJARAT"}</textPath>
          </text>
        </>
      ) : (
        <text x="60" y="76" fontSize="26" textAnchor="middle" fill="currentColor" opacity="0.3">?</text>
      )}
    </svg>
  );
}

function Quiz({ slug, lang, onClose }: { slug: string; lang: Lang; onClose: () => void }) {
  const gu = lang === "gu";
  const d = DEPARTMENTS.find((x) => x.slug === slug)!;
  const qs = useMemo(() => quizFor(d), [d]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const q = qs[i];
  const answered = picked.length > i;
  const done = picked.length === qs.length;
  const right = picked.filter((p, k) => p === qs[k].answer).length;
  const pass = right >= passMark(qs.length);

  function choose(k: number) {
    if (answered) return;
    const next = [...picked, k];
    setPicked(next);
    if (next.length === qs.length) {
      const r = next.filter((p, j) => p === qs[j].answer).length;
      if (r >= passMark(qs.length)) earn(slug);
    }
  }

  return (
    <div className="overlay" role="presentation" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="dq-title">
        <div className="row-between" style={{ alignItems: "center" }}>
          <h2 id="dq-title" className="h3">{DEPT_NAMES[slug].short[lang]}</h2>
          <button type="button" className="btn btn-ghost" style={{ padding: "8px 14px" }} onClick={onClose}>{gu ? "બંધ" : "Close"}</button>
        </div>
        <span className="small muted">{gu ? `સવાલ ${Math.min(i + 1, qs.length)} / ${qs.length} · સ્ટેમ્પ માટે ${passMark(qs.length)} સાચા` : `Question ${Math.min(i + 1, qs.length)} of ${qs.length} · ${passMark(qs.length)} right for the stamp`}</span>
        <p className="dq-q">{q.q[lang]}</p>
        <div className="dq-opts">
          {q.options.map((o, k) => {
            const state = !answered ? "" : k === q.answer ? " ok" : picked[i] === k ? " no" : "";
            return (
              <button key={k} type="button" className={`dq-opt${state}`} disabled={answered} onClick={() => choose(k)}>
                {o[lang]}
              </button>
            );
          })}
        </div>
        {answered ? <p className="small" style={{ margin: 0 }}>{q.explain[lang]}</p> : null}
        {answered && !done ? (
          <button type="button" className="btn btn-saffron" style={{ alignSelf: "flex-start" }} onClick={() => setI(i + 1)}>{gu ? "આગળ →" : "Next →"}</button>
        ) : null}
        {done ? (
          <div className="dq-end">
            {pass ? <Confetti /> : null}
            <DeptStamp slug={slug} lang={lang} earned={pass} size={96} />
            <div className="stack" style={{ gap: 6 }}>
              <b>{pass ? (gu ? "સ્ટેમ્પ તમારો!" : "The stamp is yours!") : (gu ? `${right}/${qs.length} સાચા. ફરી પ્રયાસ કરો!` : `${right}/${qs.length} right. Try again!`)}</b>
              <a href={`/${lang}/departments/${slug}`} className="small">{gu ? "આ વિભાગ વિશે વાંચો →" : "Read about this department →"}</a>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function DeptPassport({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const raw = useSyncExternalStore(subscribe, read, () => "{}");
  const stamps = useMemo(() => {
    try {
      return JSON.parse(raw) as Record<string, string>;
    } catch {
      return {};
    }
  }, [raw]);
  const [open, setOpen] = useState<string | null>(null);
  const count = DEPARTMENTS.filter((d) => stamps[d.slug]).length;

  return (
    <div className="stack-lg" data-live>
      <div className="row-between" style={{ alignItems: "flex-end" }}>
        <div className="stack" style={{ gap: 4 }}>
          <span className="eyebrow">{gu ? "વિભાગ પાસપોર્ટ" : "Department passport"}</span>
          <h2 className="h2" style={{ fontSize: 34 }}>{gu ? "16 વિભાગ, 16 સ્ટેમ્પ" : "16 departments, 16 stamps"}</h2>
        </div>
        <span className="num" style={{ fontSize: 40, color: "var(--saffron-text)" }} aria-live="polite">{count}/16</span>
      </div>
      <p className="lead" style={{ margin: 0 }}>
        {gu ? "વિભાગ પસંદ કરો, તેના વિકાસ વિશે 3 સવાલ જીતો અને સ્ટેમ્પ તમારો. દરેક જવાબ સરકારી આંકડા પરથી." : "Pick a department, win its 3-question quiz on how it grew, and the stamp is yours. Every answer comes from government figures."}
      </p>
      <div className="dstamp-grid">
        {DEPARTMENTS.map((d) => (
          <button key={d.slug} type="button" className="dstamp-btn" style={{ color: d.color }} onClick={() => setOpen(d.slug)} aria-label={`${DEPT_NAMES[d.slug].short[lang]}: ${stamps[d.slug] ? (gu ? "સ્ટેમ્પ મળ્યો" : "stamp earned") : gu ? "ક્વિઝ રમો" : "play the quiz"}`}>
            <DeptStamp slug={d.slug} lang={lang} earned={!!stamps[d.slug]} />
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <ShareScore
          lang={lang}
          game="passport"
          eyebrow={gu ? "વિભાગ પાસપોર્ટ" : "Department passport"}
          headline={gu ? "ગુજરાતના વિકાસના 16 વિભાગ" : "16 departments of Gujarat's growth"}
          big={`${count}/16`}
          bigLabel={gu ? "વિભાગ સ્ટેમ્પ મેળવ્યા. તમે?" : "department stamps earned. You?"}
          text={gu ? `મારા વિભાગ પાસપોર્ટમાં ${count}/16 સ્ટેમ્પ છે! તમે કેટલા મેળવી શકો?` : `I've earned ${count}/16 department stamps. How many can you get?`}
          path="/play/passport"
          data={{ game: "dept-passport", score: count, stamps: Object.keys(stamps) }}
          disabled={count === 0}
        />
      </div>
      {open ? <Quiz key={open} slug={open} lang={lang} onClose={() => setOpen(null)} /> : null}
    </div>
  );
}
