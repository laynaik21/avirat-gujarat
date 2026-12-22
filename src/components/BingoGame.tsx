"use client";

import { useState } from "react";
import { CATEGORY_CARDS, OG_CARD, PLACES, bingoLines, iconOf, photoOf, type BingoCard } from "@/content/places";
import { getDistrict } from "@/content/districts";
import type { Lang } from "@/lib/i18n";
import { toggleTick, useTicked } from "@/lib/bingo";
import { getProfile, refCode, submit, useProfile, type Profile } from "@/lib/profile";
import { drawBingoCard } from "@/lib/shareCard";
import RegisterSheet from "./RegisterSheet";
import ShareModal from "./ShareModal";

const CONFETTI_COLORS = ["#E8900C", "#B23A1E", "#1E5E52", "#5B1F2B", "#F2B65A", "#2F7FA8"];

/** A short burst of paper confetti; skipped for people who prefer reduced motion. */
function Confetti() {
  const [pieces] = useState(() =>
    Array.from({ length: 70 }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.25,
      dur: 1.4 + Math.random() * 1.1,
      drift: (Math.random() - 0.5) * 160,
      rot: Math.random() * 720,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      w: 6 + Math.random() * 6,
    })),
  );
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i key={i} style={{ left: `${p.left}%`, width: p.w, height: p.w * 1.6, background: p.color, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s`, ["--drift" as string]: `${p.drift}px`, ["--rot" as string]: `${p.rot}deg` }} />
      ))}
    </div>
  );
}

function Board({ card, lang, hero = false }: { card: BingoCard; lang: Lang; hero?: boolean }) {
  const gu = lang === "gu";
  const ticked = useTicked();
  const profile = useProfile();
  const [toast, setToast] = useState("");
  const [burst, setBurst] = useState(0);
  const [sheet, setSheet] = useState(false);
  const [blob, setBlob] = useState<Blob | null>(null);

  const isOn = (i: number) => ticked.has(card.cells[i].id);
  const lines = bingoLines(card.size, isOn);
  const inLine = new Set(lines.flat());
  const count = card.cells.filter((c) => ticked.has(c.id)).length;
  const total = card.cells.length;

  function onTick(i: number) {
    const id = card.cells[i].id;
    const after = (j: number) => (j === i ? !ticked.has(id) : isOn(j));
    const newLines = bingoLines(card.size, after).length;
    toggleTick(id);
    if (newLines > lines.length) {
      setToast(newLines === 2 * card.size + 2 ? (gu ? "આખું કાર્ડ! તમે સાચા ગુજરાતી પ્રવાસી છો 🎉" : "Full card! A true Gujarat traveller 🎉") : (gu ? "બિંગો! 🎉" : "Bingo! 🎉"));
      setBurst((b) => b + 1);
      window.setTimeout(() => setToast(""), 2200);
    }
  }

  const shareText = gu
    ? `મેં ${card.title.gu}માંથી ${count}/${total} જગ્યાઓ ફરી લીધી! તમે કેટલું ફર્યા?`
    : `I've been to ${count} of ${total} places on the ${card.title.en} card! How many have you seen?`;
  const linkFor = (p: Profile) => `${window.location.origin}/${lang}/play/bingo?ref=${refCode(p)}`;

  async function makeCard(p: Profile) {
    const b = await drawBingoCard({
      eyebrow: gu ? "મેં ફરેલું ગુજરાત" : "My Gujarat",
      title: card.title[lang],
      count: `${count}/${total}`,
      countLabel: gu ? "જગ્યાઓ મેં ફરી લીધી. તમે?" : "places I've been to. You?",
      size: card.size,
      cells: card.cells.map((c) => ({ label: c.label[lang], ticked: ticked.has(c.id), image: photoOf(c.id) ?? undefined })),
      lines,
      name: p.name,
      district: getDistrict(p.district)?.name[lang] ?? "",
      cta: gu ? "તમારું બિંગો ભરો →" : "Fill your bingo →",
      url: linkFor(p).replace(/^https?:\/\//, ""),
    });
    setBlob(b);
  }

  const data = () => ({ card: card.id, count, of: total, lines: lines.length, ids: card.cells.filter((c) => ticked.has(c.id)).map((c) => c.id) });

  async function onShare() {
    const p = profile ?? getProfile();
    if (!p) return setSheet(true);
    await submit("bingo", p, { lang, data: { ...data(), score: count } });
    await makeCard(p);
  }

  async function onRegistered(p: Profile) {
    setSheet(false);
    await submit("bingo", p, { lang, data: { ...data(), score: count } });
    await makeCard(p);
  }

  return (
    <div className={`card bingo ${hero ? "bingo-hero" : ""}`}>
      <div className="row-between" style={{ alignItems: "flex-end", gap: 12, flexWrap: "wrap" }}>
        <div className="stack" style={{ gap: 4 }}>
          <span className="eyebrow">{card.icon} {hero ? (gu ? "ગુજરાતની ટોપ 25" : "Gujarat's top 25") : (gu ? "કેટેગરી બિંગો" : "Category bingo")}</span>
          <h2 className="h2" style={{ fontSize: hero ? "clamp(30px, 4.5vw, 44px)" : 30, margin: 0 }}>{card.title[lang]}</h2>
        </div>
        <span className="num" style={{ fontSize: hero ? 44 : 34, color: "var(--saffron-text)" }} aria-live="polite">
          {count}/{total}{lines.length > 0 && <span className="bingo-badge">{gu ? `${lines.length} બિંગો` : `${lines.length} bingo`}</span>}
        </span>
      </div>
      <p className="small muted" style={{ margin: 0 }}>{gu ? "જ્યાં ગયા હો ત્યાં ટિક કરો. આડી, ઊભી કે ત્રાંસી લાઇન પૂરી થાય એટલે બિંગો!" : "Tick the places you've been. Complete a row, column or diagonal for a bingo!"}</p>
      <div className="bingo-grid" style={{ gridTemplateColumns: `repeat(${card.size}, 1fr)` }} role="group" aria-label={card.title[lang]}>
        {card.cells.map((c, i) => {
          const on = ticked.has(c.id);
          return (
            <button key={c.id} type="button" aria-pressed={on} aria-label={c.label[lang]} className={`bingo-cell ${on ? "on" : ""} ${inLine.has(i) ? "line" : ""}`} onClick={() => onTick(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element -- small local tiles */}
              {photoOf(c.id) ? <img src={photoOf(c.id)!} alt="" loading="lazy" decoding="async" /> : <span className="bingo-art" aria-hidden="true">{iconOf(c.id)}</span>}
              <span className="bingo-name">{c.label[lang]}</span>
              {on && <span className="bingo-stamp" aria-hidden="true">{gu ? "ફર્યા ✓" : "Been ✓"}</span>}
            </button>
          );
        })}
      </div>
      {toast && <div className="bingo-toast" role="status">{toast}</div>}
      {burst > 0 && <Confetti key={burst} />}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button className="btn btn-red" disabled={count === 0} onClick={onShare}>{gu ? "મારા નામ સાથે શેર કરો" : "Share with my name"}</button>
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
            <span className="num" style={{ fontSize: 40, color: "var(--saffron)" }}>{count}/{total}</span>
            <span className="small" style={{ color: "var(--on-dark)" }}>{card.title[lang]}<br /><i>{gu ? "નામ: ______" : "Name: ______"}</i></span>
          </div>
        </RegisterSheet>
      )}
      {blob && profile && <ShareModal lang={lang} blob={blob} text={shareText} link={linkFor(profile)} onClose={() => setBlob(null)} />}
    </div>
  );
}

export default function BingoGame({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const ticked = useTicked();
  const [open, setOpen] = useState<string | null>(null);
  const card = CATEGORY_CARDS.find((c) => c.id === open);
  return (
    <div className="stack" style={{ gap: 28 }}>
      <Board card={OG_CARD} lang={lang} hero />
      <div className="stack" style={{ gap: 14 }}>
        <div className="row-between" style={{ alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
          <h2 className="h3" style={{ margin: 0 }}>{gu ? "વધુ ફર્યા છો? કેટેગરી પ્રમાણે બિંગો" : "Been around more? Bingo by category"}</h2>
          <span className="small muted">{gu ? `કુલ ${ticked.size}/${PLACES.length} જગ્યાઓ` : `${ticked.size} of ${PLACES.length} places in all`}</span>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CATEGORY_CARDS.map((c) => (
            <button key={c.id} type="button" className={`chip chip-btn ${open === c.id ? "chip-on" : ""}`} aria-pressed={open === c.id} onClick={() => setOpen(open === c.id ? null : c.id)}>
              {c.icon} {c.title[lang]}
            </button>
          ))}
        </div>
        {card && <Board key={card.id} card={card} lang={lang} />}
      </div>
    </div>
  );
}
