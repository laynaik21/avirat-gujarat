"use client";

import { useEffect, useRef, useState } from "react";
import GujaratMap from "./GujaratMap";
import RegisterSheet from "./RegisterSheet";
import ShareModal from "./ShareModal";
import { matchItems, ROUND_SIZE, PHOTO_CREDITS, type MatchItem } from "@/content/match";
import { getDistrict, gujaratMap, mapPins } from "@/content/districts";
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

const img = (id: string) => `/images/match/${id}.webp`;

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

  /* ---- Pointer drag: the sticker itself follows the finger or mouse, leaning into the move ---- */
  type Drag = { id: string; x: number; y: number; ox: number; oy: number; w: number; h: number; tilt: number; home: DOMRect; phase: "move" | "back" | "land"; tx?: number; ty?: number; onMap?: boolean };
  const [drag, setDrag] = useState<Drag | null>(null);
  const [hot, setHot] = useState<string | null>(null);
  const [morph, setMorph] = useState(false);
  const mapBox = useRef<HTMLDivElement>(null);
  const wasOnMap = useRef(false);
  const overMap = (x: number, y: number) => {
    const r = mapBox.current?.getBoundingClientRect();
    return !!r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  };
  const press = useRef<{ id: string; x: number; y: number; el: HTMLElement; started: boolean; lastX: number } | null>(null);

  const slugAt = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y) as Element | null;
    return el?.closest("[data-slug]")?.getAttribute("data-slug") ?? null;
  };

  function onStickerDown(e: React.PointerEvent<HTMLButtonElement>, id: string) {
    if (e.button !== 0) return;
    press.current = { id, x: e.clientX, y: e.clientY, el: e.currentTarget, started: false, lastX: e.clientX };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onStickerMove(e: React.PointerEvent<HTMLButtonElement>) {
    const p = press.current;
    if (!p) {
      // resting hover: a gentle 3D lean towards the pointer
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--rx", `${(((e.clientY - r.top) / r.height) - 0.5) * -14}deg`);
      e.currentTarget.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width) - 0.5) * 16}deg`);
      return;
    }
    if (!p.started && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 6) return;
    const img = p.el.querySelector("img") as HTMLImageElement | null;
    const box = (img ?? p.el).getBoundingClientRect();
    if (!p.started) {
      p.started = true;
      wasOnMap.current = false;
      setActive(p.id);
      setDrag({ id: p.id, x: e.clientX, y: e.clientY, ox: e.clientX - box.left, oy: e.clientY - box.top, w: box.width, h: box.height, tilt: 0, home: box, phase: "move" });
    }
    const vx = e.clientX - p.lastX;
    p.lastX = e.clientX;
    const onMap = overMap(e.clientX, e.clientY);
    if (wasOnMap.current !== onMap) { wasOnMap.current = onMap; setMorph(true); setTimeout(() => setMorph(false), 220); }
    setDrag((d) => (d ? { ...d, x: e.clientX, y: e.clientY, onMap, tilt: Math.max(-16, Math.min(16, d.tilt * 0.75 + vx * 0.9)) } : d));
    const s = slugAt(e.clientX, e.clientY);
    setHot((h) => (h === s ? h : s));
  }

  function onStickerUp(e: React.PointerEvent<HTMLButtonElement>) {
    const p = press.current;
    press.current = null;
    if (!p) return;
    if (!p.started) {
      // a tap: select, then tap a district
      setActive(active === p.id ? null : p.id);
      return;
    }
    const slug = slugAt(e.clientX, e.clientY);
    setHot(null);
    const ok = slug ? place(slug, p.id) : false;
    if (ok && slug) {
      // fly into the district
      const path = document.querySelector(`[data-slug="${slug}"]`);
      const r = path?.getBoundingClientRect();
      setDrag((d) => (d ? { ...d, phase: "land", tx: r ? r.left + r.width / 2 : d.x, ty: r ? r.top + r.height / 2 : d.y } : d));
    } else {
      setDrag((d) => (d ? { ...d, phase: "back" } : d));
    }
    setTimeout(() => setDrag(null), 420);
  }

  function resetLean(e: React.PointerEvent<HTMLButtonElement>) {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  }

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

  /** Returns true when the item ends up placed (right answer, or revealed after a second miss) */
  function place(slug: string, itemId: string): boolean {
    const item = round.find((r) => r.id === itemId);
    if (!item) return false;
    const prev = state[itemId];
    if (prev && "slug" in prev) return false;
    const wrong = prev && "wrong" in prev ? prev.wrong : 0;
    const name = getDistrict(slug)?.name[lang] ?? slug;
    if (item.answers.includes(slug)) {
      setState({ ...state, [itemId]: { slug, firstTry: wrong === 0 } });
      setToast({ ok: true, text: gu ? `સાચું! ${item.title.gu} → ${name}` : `Correct! ${item.title.en} → ${name}` });
      setActive(null);
      return true;
    } else if (wrong >= 1) {
      const right = item.answers[0];
      setState({ ...state, [itemId]: { slug: right, firstTry: false } });
      setToast({ ok: false, text: gu ? `જવાબ: ${getDistrict(right)?.name.gu}` : `The answer: ${getDistrict(right)?.name.en}` });
      setActive(null);
      return false;
    } else {
      setState({ ...state, [itemId]: { wrong: wrong + 1 } });
      setToast({ ok: false, text: gu ? `${name} નહીં. એક વધુ પ્રયાસ!` : `Not ${name}. One more try!` });
      return false;
    }
  }

  const fills: Record<string, string> = {};
  const stickers: Record<string, string[]> = {};
  round.forEach((it) => {
    const s = state[it.id];
    if (s && "slug" in s && !(drag && drag.id === it.id)) {
      fills[s.slug] = s.firstTry ? "#9cc5a1" : "#e9c3b0";
      (stickers[s.slug] ??= []).push(img(it.id));
    }
  });

  async function makeCard(p: Profile) {
    const blob = await drawShareCard({
      eyebrow: gu ? "જિલ્લો ઓળખો" : "Match the district",
      headline: gu ? "ગુજરાતનો વિકાસ: કયો પ્રોજેક્ટ ક્યાં?" : "Gujarat's development: which project is where?",
      big: `${score}/${round.length}`,
      bigLabel: gu ? "પહેલા પ્રયાસે સાચા. તમે કેટલા ઓળખી શકો?" : "right on the first try. How many can you get?",
      name: p.name,
      district: getDistrict(p.district)?.name[lang] ?? "",
      cta: gu ? "તમે પણ અહીં રમો" : "Can you beat me? Play at",
      url: `${window.location.host}/${lang}/play?ref=${refCode(p)}`,
      accent: "#9cc5a1",
      map: {
        w: gujaratMap.w,
        h: gujaratMap.h,
        shapes: gujaratMap.shapes.map((sh) => ({ d: sh.d, fill: fills[sh.slug] })),
        stickers: Object.entries(stickers).flatMap(([slug, imgs]) => {
          const sh = gujaratMap.shapes.find((x) => x.slug === slug);
          const pt = sh ? { x: sh.cx, y: sh.cy } : mapPins[slug];
          // two stickers in one district sit side by side
          return pt ? imgs.map((image, i) => ({ x: pt.x + (i - (imgs.length - 1) / 2) * 96, y: pt.y, image })) : [];
        }),
      },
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
    <div className="card" data-live style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="row-between" style={{ alignItems: "center" }}>
        <div className="stack" style={{ gap: 4 }}>
          <span className="eyebrow">{gu ? "જિલ્લો ઓળખો" : "Match the district"}</span>
          <h3 className="h2" style={{ fontSize: 32 }}>{gu ? "કયો પ્રોજેક્ટ ક્યાં?" : "Which project is where?"}</h3>
        </div>
        <span className="num" style={{ fontSize: 28 }}>{done.length}/{round.length}</span>
      </div>
      <p className="small muted" style={{ margin: 0 }}>
        {gu ? "દરેક વિકાસ પ્રોજેક્ટનું સ્ટિકર ઉપાડો અને નકશા પર સાચા જિલ્લામાં મૂકો. અથવા સ્ટિકર દબાવો, પછી જિલ્લો." : "Pick up each development project and drop it on the right district. Or tap a sticker, then tap the district."}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        <ol className="sticker-tray">
          {round.map((it, i) => {
            const s = state[it.id];
            const placed = s && "slug" in s;
            const isActive = active === it.id;
            const tries = s && "wrong" in s ? s.wrong : 0;
            const lifted = drag?.id === it.id;
            return (
              <li key={it.id} style={{ ["--tilt" as string]: `${[-4, 3, -2, 5, -5, 2, 4, -3][i % 8]}deg` }}>
                {placed ? (
                  <div className={`sticker-slot ${(s as { firstTry: boolean }).firstTry ? "ok" : "late"}`}>
                    <span className="slot-check" aria-hidden>✓</span>
                    <b>{it.title[lang]}</b>
                    <span>{getDistrict((s as { slug: string }).slug)?.name[lang]}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    className={`sticker${isActive ? " is-active" : ""}${lifted ? " is-lifted" : ""}${tries ? " is-missed" : ""}`}
                    aria-pressed={isActive}
                    aria-label={`${it.title[lang]}. ${it.hint[lang]}`}
                    onPointerDown={(e) => onStickerDown(e, it.id)}
                    onPointerMove={onStickerMove}
                    onPointerUp={onStickerUp}
                    onPointerCancel={() => { press.current = null; setDrag(null); setHot(null); }}
                    onPointerLeave={resetLean}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(isActive ? null : it.id); } }}
                  >
                    <span className="sticker-art">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img(it.id)} alt="" draggable={false} />
                    </span>
                    <b className="sticker-name">{it.title[lang]}</b>
                    <span className="sticker-hint">{it.hint[lang]}</span>
                  </button>
                )}
              </li>
            );
          })}
        </ol>
        <div ref={mapBox} style={{ flex: "1.3 1 380px", minWidth: 0, position: "relative" }}>
          <GujaratMap
            lang={lang}
            label={gu ? "જિલ્લા પર કાર્ડ મૂકો" : "Drop cards on districts"}
            fills={fills}
            stickers={stickers}
            hot={hot}
            showSelectedLabel={false}
            onSelect={(slug) => active && place(slug, active)}
          />
          {toast && (
            <div role="status" style={{ position: "absolute", left: 12, bottom: 4, background: toast.ok ? "var(--green)" : "var(--terracotta)", color: "#fff", padding: "8px 14px", borderRadius: 10, fontWeight: 700, fontSize: 14 }}>
              {toast.text}
            </div>
          )}
        </div>
      </div>
      <p className="small muted" style={{ margin: 0, fontSize: 11.5 }}>{PHOTO_CREDITS[lang]}</p>
      {drag && (
        <div
          className={`sticker-ghost is-${drag.phase}${morph ? " is-morph" : ""}`}
          aria-hidden
          style={{
            width: drag.w,
            height: drag.h,
            transform:
              drag.phase === "move" && drag.onMap
                ? /* over the map: shrink to a small chip floating just above the pointer, so the district stays visible */
                  `translate(${drag.x - drag.w / 2}px, ${drag.y - 46 - drag.h / 2}px) rotate(${drag.tilt * 0.5}deg) scale(${56 / Math.max(drag.w, drag.h)})`
                : drag.phase === "move"
                ? `translate(${drag.x - drag.ox}px, ${drag.y - drag.oy}px) rotate(${drag.tilt}deg) scale(1.12)`
                : drag.phase === "land"
                  ? `translate(${(drag.tx ?? 0) - drag.w * 0.2}px, ${(drag.ty ?? 0) - drag.h * 0.2}px) scale(0.4)`
                  : `translate(${drag.home.left}px, ${drag.home.top}px) rotate(0deg) scale(1)`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img(drag.id)} alt="" />
        </div>
      )}
      {drag && drag.phase === "move" && drag.onMap && (
        <div className="drag-pin" aria-hidden style={{ transform: `translate(${drag.x}px, ${drag.y}px)` }} />
      )}
      {finished && (
        <div style={{ background: "var(--ink)", color: "#fff", borderRadius: 16, padding: 22, display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
          <div className="stack" style={{ gap: 4 }}>
            <span className="num" style={{ fontSize: 44, color: "var(--gold-soft)" }}>{score}/{round.length}</span>
            <span style={{ color: "var(--on-dark)" }}>
              {score === round.length ? (gu ? "વાહ! તમે તો ચાલતો-ફરતો ગુજરાતનો નકશો છો." : "Wow! You're a walking map of Gujarat.") : score >= round.length / 2 ? (gu ? "સરસ! ગુજરાતને તમે સારી રીતે ઓળખો છો." : "Nice! You know Gujarat well.") : (gu ? "ફરી રમો: ગુજરાતના વિકાસ વિશે હજી ઘણું જાણવાનું બાકી છે!" : "Play again: there's lots more of Gujarat's growth to discover!")}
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
