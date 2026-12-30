"use client";

import { useState } from "react";
import { bingoLines } from "@/content/places";
import { DEV_SIZE, DEV_SQUARES } from "@/content/devBingo";
import { getDistrict } from "@/content/districts";
import type { Lang } from "@/lib/i18n";
import { toggleTick, useTicked } from "@/lib/bingo";
import { getProfile, refCode, submit, useProfile, type Profile } from "@/lib/profile";
import { drawBingoCard } from "@/lib/shareCard";
import RegisterSheet from "./RegisterSheet";
import ShareModal from "./ShareModal";
import Confetti from "./Confetti";

type BingoCard = { id: string; title: { gu: string; en: string }; size: number; cells: { id: string; icon: string; label: { gu: string; en: string } }[] };
const DEV_CARD: BingoCard = { id: "dev", title: { gu: "મારા ગુજરાતનો વિકાસ", en: "My Gujarat's development" }, size: DEV_SIZE, cells: DEV_SQUARES };

function Board({ card, lang }: { card: BingoCard; lang: Lang }) {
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
      setToast(newLines === 2 * card.size + 2 ? (gu ? "આખું કાર્ડ! તમે ગુજરાતના વિકાસના સાક્ષી છો 🎉" : "Full card! You've seen Gujarat's growth up close 🎉") : (gu ? "બિંગો! 🎉" : "Bingo! 🎉"));
      setBurst((b) => b + 1);
      window.setTimeout(() => setToast(""), 2200);
    }
  }

  const shareText = gu
    ? `ગુજરાતના વિકાસની ${total}માંથી ${count} યોજનાઓ અને પ્રોજેક્ટ મેં જોયાં કે વાપર્યાં! તમે?`
    : `I've used or seen ${count} of ${total} of Gujarat's development schemes and projects! How many have you?`;
  const linkFor = (p: Profile) => `${window.location.origin}/${lang}/play/bingo?ref=${refCode(p)}`;

  async function makeCard(p: Profile) {
    const b = await drawBingoCard({
      eyebrow: gu ? "વિકાસ બિંગો" : "Development bingo",
      title: card.title[lang],
      count: `${count}/${total}`,
      countLabel: gu ? "યોજનાઓ અને પ્રોજેક્ટ મેં જોયાં કે વાપર્યાં. તમે?" : "schemes and projects I've used or seen. You?",
      size: card.size,
      cells: card.cells.map((c) => ({ label: `${c.icon} ${c.label[lang]}`, ticked: ticked.has(c.id) })),
      lines,
      name: p.name,
      district: getDistrict(p.district)?.name[lang] ?? "",
      cta: gu ? "તમારું બિંગો અહીં ભરો" : "Fill your own bingo at",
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
    <div className="card bingo bingo-hero bingo-dev">
      <div className="row-between" style={{ alignItems: "flex-end", gap: 12, flexWrap: "wrap" }}>
        <div className="stack" style={{ gap: 4 }}>
          <span className="eyebrow">{gu ? "વિકાસ બિંગો" : "Development bingo"}</span>
          <h2 className="h2" style={{ fontSize: "clamp(30px, 4.5vw, 44px)", margin: 0 }}>{card.title[lang]}</h2>
        </div>
        <span className="num" style={{ fontSize: 44, color: "var(--saffron-text)" }} aria-live="polite">
          {count}/{total}{lines.length > 0 && <span className="bingo-badge">{gu ? `${lines.length} બિંગો` : `${lines.length} bingo`}</span>}
        </span>
      </div>
      <p className="small muted" style={{ margin: 0 }}>{gu ? "જે યોજના કે પ્રોજેક્ટ તમે વાપર્યો કે જોયો હોય તેના પર ટિક કરો. આડી, ઊભી કે ત્રાંસી લાઇન પૂરી થાય એટલે બિંગો!" : "Tick each scheme or project you have used or seen. Complete a row, column or diagonal for a bingo!"}</p>
      <div className="bingo-grid" style={{ gridTemplateColumns: `repeat(${card.size}, 1fr)` }} role="group" aria-label={card.title[lang]}>
        {card.cells.map((c, i) => {
          const on = ticked.has(c.id);
          return (
            <button key={c.id} type="button" aria-pressed={on} aria-label={c.label[lang]} className={`bingo-cell ${on ? "on" : ""} ${inLine.has(i) ? "line" : ""}`} onClick={() => onTick(i)}>
              <span className="bingo-art" aria-hidden="true">{c.icon}</span>
              <span className="bingo-name">{c.label[lang]}</span>
              {on && <span className="bingo-stamp" aria-hidden="true">{gu ? "હા ✓" : "Yes ✓"}</span>}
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
  return (
    <div className="stack" style={{ gap: 18 }}>
      <Board card={DEV_CARD} lang={lang} />
      <p className="small muted" style={{ margin: 0 }}>
        {gu
          ? "દરેક ખાનું ગુજરાત સરકાર કે કેન્દ્રની યોજના કે પ્રોજેક્ટ છે; વિગત અને સ્ત્રોત વિભાગોનાં પાનાં પર છે."
          : "Every square is a government scheme or project; details and sources are on the department pages."}
      </p>
    </div>
  );
}
