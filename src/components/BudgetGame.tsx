"use client";

import { useState } from "react";
import {
  GOV_SHARE, HEADS, LINES, LOCKED, PLAYABLE, SOURCE, SPECIAL, TOTAL, YEAR,
  croreOf, fmtCrore, matchScore, persona, type HeadId,
} from "@/content/budget";
import { getDistrict, sortedDistricts } from "@/content/districts";
import type { Lang } from "@/lib/i18n";
import { getProfile, refCode, submit, useProfile, type Profile } from "@/lib/profile";
import { drawShareCard } from "@/lib/shareCard";
import RegisterSheet from "./RegisterSheet";
import ShareModal from "./ShareModal";

type Shares = Record<HeadId, number>;
const START: Shares = { edu: 0, farm: 0, infra: 0, cities: 0, health: 0, welfare: 0 };
const sum = (s: Shares) => HEADS.reduce((a, h) => a + s[h.id], 0);
const lakh = (crore: number) => (crore / 100000).toFixed(2);

function Donut({ shares, size = 220, label }: { shares: Shares; size?: number; label: string }) {
  const r = 80, c = 2 * Math.PI * r;
  const total = Math.max(100, sum(shares));
  const lens = HEADS.map((h) => (shares[h.id] / total) * c);
  const starts = lens.map((_, i) => lens.slice(0, i).reduce((a, b) => a + b, 0));
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label={label}>
      <circle cx="100" cy="100" r={r} fill="none" stroke="var(--sand-2)" strokeWidth="34" />
      {HEADS.map((h, i) => (
        <circle key={h.id} cx="100" cy="100" r={r} fill="none" stroke={h.color} strokeWidth="34"
          strokeDasharray={`${lens[i]} ${c - lens[i]}`} strokeDashoffset={-starts[i]} transform="rotate(-90 100 100)" />
      ))}
    </svg>
  );
}

export default function BudgetGame({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const t = (x: { gu: string; en: string }) => x[lang];
  const profile = useProfile();
  const [stage, setStage] = useState<"intro" | "play" | "result">("intro");
  const [shares, setShares] = useState<Shares>(START);
  const [district, setDistrict] = useState("");
  const [sheet, setSheet] = useState(false);
  const [card, setCard] = useState<Blob | null>(null);

  const used = sum(shares);
  const left = 100 - used;
  const score = matchScore(shares);
  const who = persona(shares);

  function setShare(id: HeadId, v: number) {
    const others = used - shares[id];
    setShares({ ...shares, [id]: Math.max(0, Math.min(v, 100 - others)) });
  }

  function finish() {
    setStage("result");
    const d = profile?.district || district;
    fetch("/api/budget", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ shares, score, district: d || undefined, lang }),
    }).catch(() => {});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Result lines: the three heads with the biggest gaps (over 3 points).
  const gaps = HEADS.map((h) => ({ h, d: shares[h.id] - GOV_SHARE[h.id] }))
    .filter((g) => Math.abs(g.d) > 3)
    .sort((a, b) => Math.abs(b.d) - Math.abs(a.d))
    .slice(0, 3);
  const allEqual = HEADS.every((h) => Math.abs(shares[h.id] - 100 / HEADS.length) <= 1);
  const topYou = [...HEADS].sort((a, b) => shares[b.id] - shares[a.id])[0];
  const topGov = [...HEADS].sort((a, b) => GOV_SHARE[b.id] - GOV_SHARE[a.id])[0];
  const closest = [...HEADS].sort((a, b) => Math.abs(shares[a.id] - GOV_SHARE[a.id]) - Math.abs(shares[b.id] - GOV_SHARE[b.id]))[0];
  const agree = topYou.id === topGov.id
    ? (gu ? `તમે અને સરકાર બંનેએ ${t(topYou.short)}ને સૌથી મોટો ભાગ આપ્યો.` : `You and the government both gave ${t(topYou.short).toLowerCase()} the biggest share.`)
    : (gu ? `${t(closest.short)}માં તમે સરકારની સૌથી નજીક છો: ${shares[closest.id]}% સામે ${GOV_SHARE[closest.id]}%.` : `You're closest to the government on ${t(closest.short).toLowerCase()}: ${shares[closest.id]}% against ${GOV_SHARE[closest.id]}%.`);

  const shareLink = (p: Profile) => `${window.location.origin}/${lang}/play/budget?ref=${refCode(p)}`;

  async function makeCard(p: Profile) {
    const blob = await drawShareCard({
      eyebrow: gu ? `તમે નાણામંત્રી · બજેટ ${t(YEAR)}` : `Be the finance minister · Budget ${t(YEAR)}`,
      headline: gu ? `હું છું "${t(who)}" નાણામંત્રી` : `I'm the "${t(who)}" finance minister`,
      big: `${score}%`,
      bigLabel: gu ? "મારું બજેટ સરકારના બજેટ સાથે આટલું મળે છે. તમારું?" : "That's how close my budget is to the government's. Yours?",
      name: p.name,
      district: getDistrict(p.district)?.name[lang] ?? "",
      cta: gu ? "તમે પણ અહીં બજેટ બનાવો" : "Make your own budget at",
      url: shareLink(p).replace(/^https?:\/\//, ""),
      donut: HEADS.map((h) => ({ color: h.color, value: shares[h.id] })),
    });
    setCard(blob);
  }

  async function onShare() {
    const p = profile ?? getProfile();
    if (!p) return setSheet(true);
    await submit("budget", p, { lang, data: { score, persona: who.en, shares } });
    await makeCard(p);
  }

  async function onRegistered(p: Profile) {
    setSheet(false);
    await submit("budget", p, { lang, data: { score, persona: who.en, shares } });
    await makeCard(p);
  }

  if (stage === "intro") {
    return (
      <div className="card stack" style={{ padding: 36, gap: 20 }}>
        <span className="eyebrow">{gu ? `તમે નાણામંત્રી · બજેટ ${t(YEAR)}` : `Be the finance minister · Budget ${t(YEAR)}`}</span>
        <h2 className="h2" style={{ fontSize: "clamp(30px, 4.5vw, 46px)" }}>
          {gu ? `તમારી પાસે ₹${lakh(TOTAL)} લાખ કરોડ છે. ગુજરાત ચલાવો.` : `You have ₹${lakh(TOTAL)} lakh crore. Run Gujarat.`}
        </h2>
        <p className="lead" style={{ margin: 0 }}>
          {gu ? "છ મોટાં ક્ષેત્રોમાં પૈસા વહેંચો, પછી જુઓ કે તમારું બજેટ સરકારના સાચા બજેટ સાથે કેટલું મળે છે. 60 સેકન્ડ." : "Split the money across six big areas, then see how close your budget comes to the government's real one. 60 seconds."}
        </p>
        <div className="locked-block">
          <div className="row-between" style={{ alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
            <b>🔒 {t(LOCKED.name)}</b>
            <span className="num" style={{ fontSize: 26 }}>₹{lakh(LOCKED.crore)} {gu ? "લાખ કરોડ" : "lakh crore"}</span>
          </div>
          <p className="small" style={{ margin: "6px 0 0" }}>{t(LOCKED.note)}</p>
        </div>
        <p style={{ margin: 0 }}>
          {gu ? <>એટલે તમારે વહેંચવાના છે <b>₹{lakh(PLAYABLE)} લાખ કરોડ</b>.</> : <>So you have <b>₹{lakh(PLAYABLE)} lakh crore</b> to split.</>}
        </p>
        <button className="btn btn-saffron" style={{ alignSelf: "flex-start" }} onClick={() => setStage("play")}>
          {gu ? "બજેટ બનાવો →" : "Make the budget →"}
        </button>
      </div>
    );
  }

  if (stage === "play") {
    return (
      <div className="card budget-play" style={{ padding: 28 }}>
        <div className="budget-sticky">
          <Donut shares={shares} size={150} label={gu ? "તમારા બજેટની વહેંચણી" : "Your budget split"} />
          <div className="stack" style={{ gap: 4 }}>
            <span className="small muted">{gu ? "બાકી" : "Left to give"}</span>
            <span className="num budget-left" style={{ color: left === 0 ? "var(--green)" : "var(--saffron-text)" }} aria-live="polite">
              {left}% · ₹{fmtCrore(croreOf(left))} {gu ? "કરોડ" : "cr"}
            </span>
            <span className="small muted budget-hint">{left === 0 ? (gu ? "બધા પૈસા વહેંચાઈ ગયા." : "All the money is given out.") : (gu ? "બધા પૈસા વહેંચો, પછી જ બજેટ રજૂ થશે." : "Give out all the money to present your budget.")}</span>
          </div>
        </div>
        <div className="stack" style={{ gap: 18, marginTop: 20 }}>
          {HEADS.map((h) => {
            const v = shares[h.id];
            const sad = v <= 4 && left === 0;
            return (
              <div key={h.id} className="budget-row">
                <label htmlFor={`b-${h.id}`} className="row-between" style={{ alignItems: "baseline", gap: 10 }}>
                  <span style={{ fontWeight: 700 }}><span aria-hidden="true">{h.icon}</span> {t(h.name)} {sad && <span aria-hidden="true" title={gu ? "આ ક્ષેત્ર ચિંતામાં છે" : "This area is worried"}>😟</span>}</span>
                  <span className="num" style={{ fontSize: 22 }}>{v}% <span className="small muted">₹{fmtCrore(croreOf(v))} {gu ? "કરોડ" : "cr"}</span></span>
                </label>
                <input id={`b-${h.id}`} type="range" className="range" min={0} max={60} value={v}
                  style={{ accentColor: h.color }}
                  onChange={(e) => setShare(h.id, Number(e.target.value))}
                  aria-valuetext={`${v}%`} />
                <span className="small muted">{t(h.departments)}</span>
              </div>
            );
          })}
        </div>
        {!profile && (
          <label className="stack small" style={{ gap: 6, marginTop: 20, maxWidth: 360 }}>
            <span>{gu ? "તમે કયા જિલ્લાથી છો? (વૈકલ્પિક, \"ગુજરાતની જનતાનું બજેટ\" માટે)" : "Which district are you from? (optional, for \"the people's budget\")"}</span>
            <select className="input" value={district} onChange={(e) => setDistrict(e.target.value)}>
              <option value="">{gu ? "કહેવું નથી" : "Rather not say"}</option>
              {sortedDistricts(lang).map((d) => <option key={d.slug} value={d.slug}>{d.name[lang]}</option>)}
            </select>
          </label>
        )}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 22 }}>
          <button className="btn btn-saffron" disabled={left !== 0} onClick={finish}>{gu ? "બજેટ રજૂ કરો" : "Present the budget"}</button>
          <button className="btn btn-ghost" onClick={() => setShares(START)}>{gu ? "ફરી શરૂ કરો" : "Start over"}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="card stack" style={{ padding: 32, gap: 24 }} aria-live="polite">
      <span className="eyebrow">{gu ? "તમારું બજેટ રજૂ થયું" : "Your budget is presented"}</span>
      <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
        <Donut shares={shares} size={170} label={gu ? "તમારા બજેટની વહેંચણી" : "Your budget split"} />
        <div className="stack" style={{ gap: 6, flex: "1 1 260px" }}>
          <span className="num" style={{ fontSize: 64, lineHeight: 1, color: "var(--saffron-text)" }}>{score}%</span>
          <span className="h3" style={{ margin: 0 }}>{gu ? "તમારું બજેટ સરકારના બજેટ સાથે આટલું મળે છે." : "That's how close your budget is to the government's."}</span>
          <span style={{ fontSize: 20 }}>{gu ? "તમે છો:" : "You are:"} <b>{t(who)} {gu ? "નાણામંત્રી" : "finance minister"}</b>{score > 85 && <> · 🏅 {gu ? "બજેટ ગુરુ" : "Budget guru"}</>}</span>
        </div>
      </div>

      <div className="stack" style={{ gap: 12 }}>
        <div className="row-between small muted"><span>{gu ? "ક્ષેત્ર" : "Area"}</span><span><span className="key key-you" /> {gu ? "તમે" : "You"} &nbsp; <span className="key key-gov" /> {gu ? "સરકાર" : "Government"}</span></div>
        {HEADS.map((h) => (
          <div key={h.id} className="compare-row">
            <span className="small" style={{ fontWeight: 600 }}>{h.icon} {t(h.short)}</span>
            <div className="stack" style={{ gap: 4 }}>
              <div className="bar"><div className="bar-fill" style={{ width: `${shares[h.id] * 2}%`, background: h.color }} /><span className="bar-val">{shares[h.id]}%</span></div>
              <div className="bar"><div className="bar-fill bar-gov" style={{ width: `${GOV_SHARE[h.id] * 2}%` }} /><span className="bar-val">{GOV_SHARE[h.id]}%</span></div>
            </div>
          </div>
        ))}
      </div>

      <div className="stack" style={{ gap: 14 }}>
        {allEqual && <div className="quip"><p className="quip-line">{t(SPECIAL.equal)}</p><p className="small" style={{ margin: 0 }}>{gu ? "સાચું બજેટ પ્રાથમિકતા નક્કી કરે છે: ઉપરના બાર જુઓ." : "Real budgets choose priorities: see the bars above."}</p></div>}
        {score > 85 && <div className="quip"><p className="quip-line">{t(SPECIAL.guru)}</p></div>}
        {!allEqual && gaps.map(({ h, d }) => (
          <div key={h.id} className="quip">
            <p className="quip-line">{d > 0 ? t(LINES[h.id].more) : t(LINES[h.id].less)}</p>
            <p className="small" style={{ margin: 0 }}>
              <b>{gu ? "સરકારે શું કર્યું: " : "What the government chose: "}</b>
              {gu ? `${t(h.short)}ને ${GOV_SHARE[h.id]}% (તમે ${shares[h.id]}%). ` : `${GOV_SHARE[h.id]}% to ${t(h.short).toLowerCase()} (you: ${shares[h.id]}%). `}
              {t(LINES[h.id].fact)}
            </p>
          </div>
        ))}
        <p style={{ margin: 0 }}>✅ {agree}</p>
      </div>

      <span className="src">{gu ? "સ્ત્રોત" : "Source"}: {t(SOURCE)}</span>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <button className="btn btn-red" onClick={onShare}>{gu ? "મારા નામ સાથે શેર કરો" : "Share with my name"}</button>
        <button className="btn btn-ghost" onClick={() => { setShares(START); setStage("play"); }}>{gu ? "ફરી બજેટ બનાવો" : "Make another budget"}</button>
      </div>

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
            <span className="small" style={{ color: "var(--on-dark)" }}>{t(who)} {gu ? "નાણામંત્રી" : "finance minister"}<br /><i>{gu ? "નામ: ______" : "Name: ______"}</i></span>
          </div>
        </RegisterSheet>
      )}
      {card && profile && (
        <ShareModal
          lang={lang}
          blob={card}
          text={gu ? `હું છું "${t(who)}" નાણામંત્રી, સરકારના બજેટ સાથે ${score}% મેચ. તમે?` : `I'm the "${t(who)}" finance minister, ${score}% match with the government's budget. You?`}
          link={shareLink(profile)}
          onClose={() => setCard(null)}
        />
      )}
    </div>
  );
}
