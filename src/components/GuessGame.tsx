"use client";

import { useState } from "react";
import { guessQuestions, scoreGuess, verdict, type GuessQuestion } from "@/content/guess";
import { getDistrict } from "@/content/districts";
import type { Lang } from "@/lib/i18n";
import { addResult, getProfile, markSynced, getResults, refCode, submit, useClientValue, useProfile, type Profile } from "@/lib/profile";
import { drawShareCard } from "@/lib/shareCard";
import RegisterSheet from "./RegisterSheet";
import ShareModal from "./ShareModal";

const STEPS = 1000;
const dayIndex = () => Math.floor(Date.now() / 86400000) % guessQuestions.length;

function toValue(q: GuessQuestion, pos: number) {
  const t = pos / STEPS;
  const raw = q.log ? q.min * Math.pow(q.max / q.min, t) : q.min + (q.max - q.min) * t;
  const stepped = Math.round(raw / q.step) * q.step;
  return Number(stepped.toFixed(2));
}
function toPos(q: GuessQuestion, v: number) {
  const t = q.log ? Math.log(v / q.min) / Math.log(q.max / q.min) : (v - q.min) / (q.max - q.min);
  return Math.round(Math.min(1, Math.max(0, t)) * STEPS);
}
const fmt = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

export default function GuessGame({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const gu = lang === "gu";
  const day = useClientValue(dayIndex, 0);
  const [offset, setOffset] = useState(0);
  const index = (day + offset) % guessQuestions.length;
  const q = guessQuestions[index];
  const [pos, setPos] = useState(STEPS / 2);
  const [locked, setLocked] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [card, setCard] = useState<Blob | null>(null);
  const profile = useProfile();

  function nextQuestion() {
    setOffset(offset + 1);
    setPos(STEPS / 2);
    setLocked(false);
    setAnimate(false);
  }

  const guess = toValue(q, pos);
  const score = scoreGuess(q, guess);
  const v = verdict(q, guess);

  function lock() {
    setLocked(true);
    addResult({ game: "guess", id: q.id, guess, score, at: new Date().toISOString() });
    requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
  }

  async function makeCard(p: Profile) {
    const link = `${window.location.origin}/${lang}/play?ref=${refCode(p)}`;
    const blob = await drawShareCard({
      eyebrow: gu ? "અંદાજ લગાવો" : "Guess the number",
      headline: q.question[lang],
      big: `${score}%`,
      bigLabel: gu ? "મારો અંદાજ આટલો સાચો પડ્યો. તમારો?" : "That's how close my guess was. Yours?",
      name: p.name,
      district: getDistrict(p.district)?.name[lang] ?? "",
      cta: gu ? "તમે પણ અહીં અંદાજ લગાવો" : "Take a guess at",
      url: link.replace(/^https?:\/\//, ""),
    });
    setCard(blob);
  }

  async function onShare() {
    const p = profile ?? getProfile();
    if (!p) return setSheet(true);
    await submit("guess", p, { lang, data: { id: q.id, guess, score } });
    await makeCard(p);
  }

  async function onRegistered(p: Profile) {
    setSheet(false);
    const unsynced = getResults().filter((r) => !r.synced);
    if (unsynced.length) {
      await submit("guess", p, { lang, data: { results: unsynced.map(({ id, guess, score }) => ({ id, guess, score })) } });
      markSynced();
    }
    await makeCard(p);
  }

  const answerPos = toPos(q, q.answer) / 10;
  const guessPos = toPos(q, guess) / 10;

  return (
    <div className="card" style={{ padding: compact ? 28 : 36, display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="row-between" style={{ alignItems: "center" }}>
        <span className="eyebrow">{gu ? "આજનો સવાલ · અંદાજ લગાવો" : "Today's question · Guess the number"}</span>
        <span className="small muted">{index + 1} / {guessQuestions.length}</span>
      </div>
      <h3 className="h2" style={{ fontSize: compact ? 30 : 38 }}>{q.question[lang]}</h3>

      {!locked ? (
        <>
          <div className="stack" style={{ gap: 6 }}>
            <label htmlFor={`g-${q.id}`} className="visually-hidden">{gu ? "તમારો અંદાજ" : "Your guess"}</label>
            <output htmlFor={`g-${q.id}`} className="num" style={{ fontSize: 56, lineHeight: 1.1, color: "var(--saffron-text)" }}>
              {fmt(guess)} <span style={{ fontSize: 22, color: "var(--ink-2)" }}>{q.unit[lang]}</span>
            </output>
            <input id={`g-${q.id}`} type="range" className="range" min={0} max={STEPS} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-valuetext={`${fmt(guess)} ${q.unit[lang]}`} />
            <div className="row-between small muted" style={{ alignItems: "center" }}>
              <span>{fmt(q.min)}</span>
              <span>{fmt(q.max)}</span>
            </div>
          </div>
          <button className="btn btn-saffron" style={{ alignSelf: "flex-start" }} onClick={lock}>{gu ? "મારો અંદાજ લોક કરો" : "Lock my guess"}</button>
          <p className="small muted" style={{ margin: 0 }}>{gu ? "રમવા માટે કોઈ નોંધણી નહીં. પરિણામ નામ સાથે શેર કરવું હોય ત્યારે જ." : "No sign-up to play. Only if you want to share your result with your name."}</p>
        </>
      ) : (
        <div className="stack" style={{ gap: 16 }} aria-live="polite">
          <div className="stack" style={{ gap: 8 }}>
            <div className="row-between small" style={{ alignItems: "center" }}>
              <span>{gu ? "તમારો અંદાજ" : "Your guess"}: <b>{fmt(guess)}</b></span>
              <span>{gu ? "સાચો જવાબ" : "Answer"}: <b className="num" style={{ fontSize: 22, color: "var(--green)" }}>{q.answerLabel[lang]}</b></span>
            </div>
            <div className="reveal-bar">
              <div className="reveal-fill" style={{ width: animate ? `${answerPos}%` : "0%" }} />
              <div className="guess-mark" style={{ left: `calc(${guessPos}% - 2px)` }} title={gu ? "તમારો અંદાજ" : "Your guess"} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
            <span className="num" style={{ fontSize: 64, lineHeight: 1, color: "var(--saffron-text)" }}>{score}%</span>
            <span className="h3" style={{ flex: "1 1 260px" }}>{v[lang]}</span>
          </div>
          <p style={{ margin: 0 }}>{q.why[lang]}</p>
          <span className="src">{gu ? "સ્ત્રોત" : "Source"}: {q.source[lang]}</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <button className="btn btn-red" onClick={onShare}>{gu ? "મારા નામ સાથે શેર કરો" : "Share with my name"}</button>
            <button className="btn btn-ghost" onClick={nextQuestion}>{gu ? "આગળનો સવાલ →" : "Next question →"}</button>
          </div>
        </div>
      )}

      {sheet && (
        <RegisterSheet
          lang={lang}
          submitType="register"
          title={gu ? "તમારું નામ ઉમેરી શેર કરો" : "Add your name and share"}
          subtitle={gu ? "30 સેકન્ડ: નામ, મોબાઇલ (OTP), જિલ્લો. પછી ક્યારેય ફરી નહીં પૂછીએ." : "30 seconds: name, mobile (OTP), district. We won't ask again."}
          onDone={onRegistered}
          onClose={() => setSheet(false)}
        >
          <div style={{ background: "var(--ink)", color: "#fff", borderRadius: 14, padding: 16, display: "flex", gap: 14, alignItems: "center" }}>
            <span className="num" style={{ fontSize: 40, color: "var(--saffron)" }}>{score}%</span>
            <span className="small" style={{ color: "var(--on-dark)" }}>{q.question[lang]}<br /><i>{gu ? "નામ: ______" : "Name: ______"}</i></span>
          </div>
        </RegisterSheet>
      )}
      {card && profile && (
        <ShareModal
          lang={lang}
          blob={card}
          text={gu ? `મારો અંદાજ ${score}% સાચો પડ્યો! તમે અંદાજ લગાવો:` : `My guess was ${score}% right! Take a guess:`}
          link={`${window.location.origin}/${lang}/play?ref=${refCode(profile)}`}
          onClose={() => setCard(null)}
        />
      )}
    </div>
  );
}
