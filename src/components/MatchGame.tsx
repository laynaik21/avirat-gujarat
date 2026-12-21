"use client";

import { useEffect, useState } from "react";
import GujaratMap from "./GujaratMap";
import RegisterSheet from "./RegisterSheet";
import ShareModal from "./ShareModal";
import { matchItems, ROUND_SIZE, type MatchItem } from "@/content/match";
import { getDistrict } from "@/content/districts";
import type { Lang } from "@/lib/i18n";
import { addResult, getProfile, refCode, submit, useClientValue, useProfile, type Profile } from "@/lib/profile";
import { drawShareCard } from "@/lib/shareCard";

type State = { slug: string; firstTry: boolean } | { wrong: number };

const serverRound = matchItems.slice(0, ROUND_SIZE);
let cachedRound: MatchItem[] | null = null;
const firstRound = () => (cachedRound ??= shuffle(matchItems).slice(0, ROUND_SIZE));

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export default function MatchGame({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const initial = useClientValue(firstRound, serverRound);
  const [override, setOverride] = useState<MatchItem[] | null>(null);
  const round = override ?? initial;
  const [state, setState] = useState<Record<string, State>>({});
  const [active, setActive] = useState<string | null>(null);
  const [toast, setToast] = useState<{ ok: boolean; text: string } | null>(null);
  const [sheet, setSheet] = useState(false);
  const [card, setCard] = useState<Blob | null>(null);
  const profile = useProfile();

  const newRound = () => {
    setOverride(shuffle(matchItems).slice(0, ROUND_SIZE));
    setState({});
    setActive(null);
    setToast(null);
  };

  const done = round.filter((it) => { const s = state[it.id]; return s && "slug" in s; });
  const score = done.filter((it) => (state[it.id] as { firstTry: boolean }).firstTry).length;
  const finished = done.length === round.length;

  useEffect(() => {
    if (finished) addResult({ game: "match", id: round.map((r) => r.id).join(","), guess: 0, score, at: new Date().toISOString() });
  }, [finished]); // eslint-disable-line react-hooks/exhaustive-deps

  function place(slug: string, itemId: string) {
    const item = round.find((r) => r.id === itemId);
    if (!item) return;
    const prev = state[itemId];
    if (prev && "slug" in prev) return;
    const wrong = prev && "wrong" in prev ? prev.wrong : 0;
    const name = getDistrict(slug)?.name[lang] ?? slug;
    if (item.answers.includes(slug)) {
      setState({ ...state, [itemId]: { slug, firstTry: wrong === 0 } });
      setToast({ ok: true, text: gu ? `સાચું! ${item.title.gu} → ${name}` : `Correct! ${item.title.en} → ${name}` });
      setActive(null);
    } else if (wrong >= 1) {
      const right = item.answers[0];
      setState({ ...state, [itemId]: { slug: right, firstTry: false } });
      setToast({ ok: false, text: gu ? `જવાબ: ${getDistrict(right)?.name.gu}` : `The answer: ${getDistrict(right)?.name.en}` });
      setActive(null);
    } else {
      setState({ ...state, [itemId]: { wrong: wrong + 1 } });
      setToast({ ok: false, text: gu ? `${name} નહીં. એક વધુ પ્રયાસ!` : `Not ${name}. One more try!` });
    }
  }

  const fills: Record<string, string> = {};
  const marks: Record<string, string> = {};
  round.forEach((it, i) => {
    const s = state[it.id];
    if (s && "slug" in s) {
      fills[s.slug] = s.firstTry ? "#9cc5a1" : "#e9c3b0";
      marks[s.slug] = marks[s.slug] ? "+" : String(i + 1);
    }
  });

  async function makeCard(p: Profile) {
    const blob = await drawShareCard({
      eyebrow: gu ? "જિલ્લો ઓળખો" : "Match the district",
      headline: gu ? "ગુજરાતની ઓળખ: કયું ક્યાં છે?" : "Gujarat's landmarks: what is where?",
      big: `${score}/${round.length}`,
      bigLabel: gu ? "પહેલા પ્રયાસે સાચા. તમે કેટલા ઓળખી શકો?" : "right on the first try. How many can you get?",
      name: p.name,
      district: getDistrict(p.district)?.name[lang] ?? "",
      cta: gu ? "તમે રમો →" : "Play now →",
      url: `${window.location.host}/${lang}/play?ref=${refCode(p)}`,
      accent: "#9cc5a1",
    });
    setCard(blob);
  }

  async function share() {
    const p = profile ?? getProfile();
    if (!p) return setSheet(true);
    await submit("match", p, { lang, data: { game: "match", score, of: round.length } });
    await makeCard(p);
  }

  return (
    <div className="card" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="row-between" style={{ alignItems: "center" }}>
        <div className="stack" style={{ gap: 4 }}>
          <span className="eyebrow">{gu ? "જિલ્લો ઓળખો" : "Match the district"}</span>
          <h3 className="h2" style={{ fontSize: 32 }}>{gu ? "કયું ક્યાં છે?" : "What is where?"}</h3>
        </div>
        <span className="num" style={{ fontSize: 28 }}>{done.length}/{round.length}</span>
      </div>
      <p className="small muted" style={{ margin: 0 }}>
        {gu ? "કાર્ડને નકશા પર સાચા જિલ્લામાં ખેંચીને મૂકો. ફોન પર: પહેલાં કાર્ડ દબાવો, પછી જિલ્લો." : "Drag each card onto the right district. On a phone: tap a card, then tap the district."}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        <ol style={{ flex: "1 1 300px", listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10, alignContent: "start" }}>
          {round.map((it, i) => {
            const s = state[it.id];
            const placed = s && "slug" in s;
            const isActive = active === it.id;
            return (
              <li key={it.id}>
                <button
                  type="button"
                  draggable={!placed}
                  disabled={placed}
                  aria-pressed={isActive}
                  onDragStart={(e) => { e.dataTransfer.setData("text/plain", it.id); setActive(it.id); }}
                  onClick={() => setActive(isActive ? null : it.id)}
                  style={{
                    width: "100%", textAlign: "left", cursor: placed ? "default" : "grab", borderRadius: 14, padding: "12px 14px",
                    border: isActive ? "2px solid var(--saffron)" : "1.5px solid var(--line-2)",
                    background: placed ? ((s as { firstTry: boolean }).firstTry ? "#e4eee6" : "#f7e3d8") : isActive ? "#fdf0dc" : "var(--card)",
                    color: "var(--ink)", display: "flex", gap: 10, alignItems: "flex-start",
                  }}
                >
                  <span className="num" style={{ width: 26, height: 26, borderRadius: "50%", background: placed ? "var(--green)" : "var(--ink)", color: "#fff", display: "grid", placeItems: "center", fontSize: 13, flex: "none" }}>{i + 1}</span>
                  <span style={{ display: "flex", flexDirection: "column" }}>
                    <b style={{ fontSize: 15 }}>{it.title[lang]}</b>
                    <span style={{ fontSize: 12.5 }} className="muted">
                      {placed ? `→ ${getDistrict((s as { slug: string }).slug)?.name[lang]}` : it.hint[lang]}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <div style={{ flex: "1.3 1 380px", minWidth: 0, position: "relative" }}>
          <GujaratMap
            lang={lang}
            label={gu ? "જિલ્લા પર કાર્ડ મૂકો" : "Drop cards on districts"}
            fills={fills}
            marks={marks}
            showSelectedLabel={false}
            onSelect={(slug) => active && place(slug, active)}
            onDropItem={place}
          />
          {toast && (
            <div role="status" style={{ position: "absolute", left: 12, top: 12, background: toast.ok ? "var(--green)" : "var(--terracotta)", color: "#fff", padding: "8px 14px", borderRadius: 10, fontWeight: 700, fontSize: 14 }}>
              {toast.text}
            </div>
          )}
        </div>
      </div>
      {finished && (
        <div style={{ background: "var(--ink)", color: "#fff", borderRadius: 16, padding: 22, display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
          <div className="stack" style={{ gap: 4 }}>
            <span className="num" style={{ fontSize: 44, color: "var(--gold-soft)" }}>{score}/{round.length}</span>
            <span style={{ color: "var(--on-dark)" }}>
              {score === round.length ? (gu ? "વાહ! તમે તો ચાલતો-ફરતો ગુજરાતનો નકશો છો." : "Wow! You're a walking map of Gujarat.") : score >= round.length / 2 ? (gu ? "સરસ! ગુજરાતને તમે સારી રીતે ઓળખો છો." : "Nice! You know Gujarat well.") : (gu ? "ગુજરાત ફરવાનું શરૂ કરો: હજી ઘણું જોવાનું બાકી છે!" : "Time for a Gujarat trip: there's lots more to see!")}
            </span>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button className="btn btn-saffron" onClick={share}>{gu ? "મારા નામ સાથે શેર કરો" : "Share with my name"}</button>
            <button className="btn btn-ghost-light" onClick={newRound}>{gu ? "નવો રાઉન્ડ" : "New round"}</button>
          </div>
        </div>
      )}
      {sheet && (
        <RegisterSheet
          lang={lang}
          submitType="register"
          title={gu ? "તમારું નામ ઉમેરી શેર કરો" : "Add your name and share"}
          subtitle={gu ? "30 સેકન્ડ: નામ, મોબાઇલ (OTP), જિલ્લો." : "30 seconds: name, mobile (OTP), district."}
          onDone={async (p) => { setSheet(false); await makeCard(p); }}
          onClose={() => setSheet(false)}
        />
      )}
      {card && profile && (
        <ShareModal
          lang={lang}
          blob={card}
          text={gu ? `મેં ${score}/${round.length} જિલ્લા સાચા ઓળખ્યા! તમે કેટલા ઓળખો છો?` : `I matched ${score}/${round.length} right! How many can you get?`}
          link={`${window.location.origin}/${lang}/play?ref=${refCode(profile)}`}
          onClose={() => setCard(null)}
        />
      )}
    </div>
  );
}
