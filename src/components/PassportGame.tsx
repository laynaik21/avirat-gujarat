"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { districts, getDistrict, gujaratMap, mapPins, districtHighlights, type Region } from "@/content/districts";
import { districtPages } from "@/content/districtPages";
import { MILESTONES, REGION_INK, REGION_SET, TOTAL, fmtDate, nextMilestone, stampImage, titleFor, useHome, useStamps } from "@/lib/passport";
import { getProfile, refCode, submit, useProfile, type Profile } from "@/lib/profile";
import { drawPassportCard, drawPassportMapCard, mergeSpread } from "@/lib/shareCard";
import Stamp from "./Stamp";
import Confetti from "./Confetti";
import RegisterSheet from "./RegisterSheet";
import ShareModal from "./ShareModal";

const REGION_ORDER: Region[] = ["kutch", "north", "central", "saurashtra", "south"];
const SEEN = "ag_passport_seen";

function DistrictSheet({ slug, lang, onClose }: { slug: string; lang: Lang; onClose: () => void }) {
  const gu = lang === "gu";
  const stamps = useStamps();
  const home = useHome();
  const d = getDistrict(slug)!;
  const pg = districtPages[slug];
  const earned = stamps.has(slug);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet pp-sheet" role="dialog" aria-modal="true" aria-label={d.name[lang]} onClick={(e) => e.stopPropagation()}>
        <div className="row-between" style={{ alignItems: "flex-start" }}>
          <div className="stack" style={{ gap: 2 }}>
            <span className="eyebrow" style={{ color: REGION_INK[d.region] }}>{REGION_SET[d.region][lang]}</span>
            <h2 className="h2" style={{ fontSize: 34, margin: 0 }}>{d.name[lang]}</h2>
            <span className="small muted">{gu ? `જિલ્લા મથક: ${d.hq.gu}` : `HQ: ${d.hq.en}`}{home === slug ? (gu ? " · મારો જિલ્લો" : " · My district") : ""}</span>
          </div>
          <button type="button" className="btn btn-ghost" style={{ padding: "6px 12px" }} onClick={onClose} aria-label={gu ? "બંધ કરો" : "Close"}>✕</button>
        </div>
        <div style={{ display: "flex", justifyContent: "center", padding: "6px 0" }}>
          <Stamp slug={slug} lang={lang} earned={earned} date={stamps.date(slug)} size={170} />
        </div>
        {earned ? (
          <>
            <p className="small" style={{ margin: 0, textAlign: "center" }}><b>{gu ? `સ્ટેમ્પ મળ્યો: ${fmtDate(stamps.date(slug), "gu")}` : `Stamped on ${fmtDate(stamps.date(slug), "en")}`}</b></p>
            {pg && (
              <div className="stack" style={{ gap: 6 }}>
                <b>{gu ? "ક્વિઝમાં શીખ્યા" : "What you learned"}</b>
                <ul className="pp-facts">{pg.quiz.slice(0, 3).map((q, i) => <li key={i}>{q.why[lang]}</li>)}</ul>
              </div>
            )}
          </>
        ) : (
          <p style={{ margin: 0, textAlign: "center" }}>
            {pg
              ? gu ? `${d.name.gu}નું પાનું વાંચો અને નીચેની 5 સવાલની ક્વિઝમાં 3 સાચા કરો: સ્ટેમ્પ તમારો.` : `Read the ${d.name.en} page and get 3 of 5 right in the quiz at the bottom: the stamp is yours.`
              : gu ? `${d.name.gu}ની ક્વિઝ જલદી આવે છે. ત્યાં સુધી જિલ્લાને ઓળખો.` : `The ${d.name.en} quiz is coming soon. Meanwhile, get to know the district.`}
          </p>
        )}
        {!pg && districtHighlights[slug] && <p className="small muted" style={{ margin: 0, textAlign: "center" }}>{districtHighlights[slug][lang]}</p>}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          <Link href={`/${lang}/districts/${slug}${pg && !earned ? "#quiz" : ""}`} className="btn btn-red">{pg && !earned ? (gu ? "ક્વિઝ રમો →" : "Take the quiz →") : gu ? "જિલ્લાને ઓળખો →" : "Know the district →"}</Link>
          <Link href={`/${lang}/districts/${slug}#tourism`} className="btn btn-ghost">{gu ? "ફરવા જાઓ" : "Places to visit"}</Link>
        </div>
      </div>
    </div>
  );
}

function PassportMap({ lang, onPick }: { lang: Lang; onPick: (s: string) => void }) {
  const gu = lang === "gu";
  const stamps = useStamps();
  const home = useHome();
  const nameOf = (s: string) => getDistrict(s)?.name[lang] ?? s;
  return (
    <svg viewBox={`0 0 ${gujaratMap.w} ${gujaratMap.h}`} className="pp-map" role="group" aria-label={gu ? "પાસપોર્ટ નકશો" : "Passport map"}>
      {gujaratMap.shapes.map((s) => {
        const d = getDistrict(s.slug);
        const on = stamps.has(s.slug);
        return (
          <path
            key={s.slug}
            d={s.d}
            role="button"
            tabIndex={0}
            aria-label={`${nameOf(s.slug)}${on ? (gu ? " ✓" : " ✓ stamped") : ""}`}
            onClick={() => onPick(s.slug)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPick(s.slug)}
            style={{ fill: on && d ? REGION_INK[d.region] : "#EADFCB", stroke: home === s.slug ? "#E8900C" : "#FAF3E6", strokeWidth: home === s.slug ? 6 : 2.5 }}
          >
            <title>{nameOf(s.slug)}</title>
          </path>
        );
      })}
      {Object.entries(mapPins).map(([slug, p]) => {
        const d = getDistrict(slug)!;
        const on = stamps.has(slug);
        return (
          <g key={slug} role="button" tabIndex={0} aria-label={nameOf(slug)} onClick={() => onPick(slug)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPick(slug)} style={{ cursor: "pointer" }}>
            <circle cx={p.x} cy={p.y} r={17} fill={on ? REGION_INK[d.region] : "#FAF3E6"} stroke={home === slug ? "#E8900C" : REGION_INK[d.region]} strokeWidth={home === slug ? 6 : 3.5} />
            <text x={p.x - 24} y={p.y + 6} textAnchor="end" fontSize="20" fontWeight="700" fill="#2A1B12" style={{ fontFamily: "var(--font-head)" }}>{nameOf(slug)}</text>
          </g>
        );
      })}
      {gujaratMap.shapes.filter((s) => stamps.has(s.slug)).map((s) => (
        <text key={`t${s.slug}`} x={s.cx} y={s.cy + 9} textAnchor="middle" fontSize="26" fill="#fff" pointerEvents="none">✓</text>
      ))}
    </svg>
  );
}

export default function PassportGame({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const stamps = useStamps();
  const home = useHome();
  const profile = useProfile();
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [party, setParty] = useState(false);

  const count = stamps.list.length;
  const title = titleFor(count);
  const next = nextMilestone(count);
  const prevN = title?.n ?? 0;
  const pct = next ? ((count - prevN) / (next.n - prevN)) * 100 : 100;

  // a milestone reached since the last visit to this page gets its moment
  useEffect(() => {
    if (!title) return;
    let seen = 0;
    try {
      seen = Number(localStorage.getItem(SEEN) || 0);
    } catch {
      /* storage unavailable */
    }
    if (title.n > seen) {
      try {
        localStorage.setItem(SEEN, String(title.n));
      } catch {
        /* storage unavailable */
      }
      const t = window.setTimeout(() => setParty(true), 0);
      return () => window.clearTimeout(t);
    }
  }, [title]);

  const holder = profile?.name || (gu ? "અતિથિ યાત્રી" : "Guest traveller");
  const homeD = getDistrict(home || profile?.district || "");
  const shareText = gu ? `મેં ${count}/${TOTAL} જિલ્લા ઓળખ્યા! તમારા પાસપોર્ટમાં કેટલા સ્ટેમ્પ છે?` : `I know ${count} of ${TOTAL} districts of Gujarat! How many stamps are in your passport?`;
  const linkFor = (p: Profile) => `${window.location.origin}/${lang}/play/passport?ref=${refCode(p)}`;

  const ordered = REGION_ORDER.flatMap((r) => districts.filter((d) => d.region === r).sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang)));

  async function makeCard(p: Profile) {
    const b = await drawPassportCard({
      eyebrow: gu ? "અવિરત ગુજરાત" : "Avirat Gujarat",
      title: gu ? "ગુજરાત યાત્રા પાસપોર્ટ" : "Gujarat Yatra Passport",
      count: `${count}/${TOTAL}`,
      countLabel: gu ? "જિલ્લા મેં ઓળખ્યા. તમે?" : "districts I know. You?",
      badge: title?.title[lang],
      stamps: ordered.map((d) => ({ name: d.name[lang], ink: REGION_INK[d.region], earned: stamps.has(d.slug), image: stampImage(d.slug) })),
      name: p.name,
      district: getDistrict(p.district)?.name[lang] ?? "",
      cta: gu ? "તમારો પાસપોર્ટ અહીં ભરો" : "Fill your own passport at",
      url: linkFor(p).replace(/^https?:\/\//, ""),
    });
    const home2 = home || p.district;
    const m = await drawPassportMapCard({
      eyebrow: gu ? "અવિરત ગુજરાત · પાનું 2" : "Avirat Gujarat · Page 2",
      title: gu ? "નકશા પર મારો પાસપોર્ટ" : "My passport on the map",
      count: `${count}/${TOTAL}`,
      countLabel: gu ? "જિલ્લાના સ્ટેમ્પ" : "district stamps",
      map: {
        w: gujaratMap.w,
        h: gujaratMap.h,
        shapes: gujaratMap.shapes.map((sh) => {
          const d = getDistrict(sh.slug);
          const on = stamps.has(sh.slug) && !!d;
          return { d: sh.d, cx: sh.cx, cy: sh.cy, fill: on ? REGION_INK[d!.region] : undefined, home: home2 === sh.slug, label: on ? d!.name[lang] : undefined };
        }),
        pins: Object.entries(mapPins).map(([slug, pt]) => {
          const d = getDistrict(slug)!;
          const on = stamps.has(slug);
          return { x: pt.x, y: pt.y, fill: on ? REGION_INK[d.region] : undefined, ring: REGION_INK[d.region], home: home2 === slug, label: on ? d.name[lang] : undefined };
        }),
      },
      legend: REGION_ORDER.map((r) => ({ label: REGION_SET[r][lang], ink: REGION_INK[r] })),
      name: p.name,
      district: getDistrict(p.district)?.name[lang] ?? "",
      cta: gu ? "તમારો પાસપોર્ટ અહીં ભરો" : "Fill your own passport at",
      url: linkFor(p).replace(/^https?:\/\//, ""),
    });
    // one picture, like an open passport, rather than two separate images
    setBlob(await mergeSpread(b, m));
  }
  const data = () => ({ score: count, of: TOTAL, stamps: stamps.list, title: title?.title.en ?? "" });
  async function onShare() {
    const p = profile ?? getProfile();
    if (!p) return setSheet(true);
    await submit("passport", p, { lang, data: data() });
    await makeCard(p);
  }
  async function onRegistered(p: Profile) {
    setSheet(false);
    await submit("passport", p, { lang, data: data() });
    await makeCard(p);
  }

  const pilots = [home, "ahmedabad", "kutch", "surat", "narmada", "gir-somnath", "vadodara"].filter((s, i, a) => s && districtPages[s] && a.indexOf(s) === i && !stamps.has(s)).slice(0, 6);

  return (
    <div className="stack" style={{ gap: 28 }}>
      {/* cover */}
      <div className="pp-cover">
        <div className="stack" style={{ gap: 10 }}>
          <span className="pp-emblem" aria-hidden="true">અ</span>
          <span className="eyebrow" style={{ color: "var(--gold-soft)" }}>{gu ? "ગુજરાત યાત્રા પાસપોર્ટ" : "Gujarat Yatra Passport"}</span>
          <span className="pp-holder">{holder}</span>
          {homeD && <span className="pp-ribbon">{gu ? `મારો જિલ્લો: ${homeD.name.gu}` : `My district: ${homeD.name.en}`}</span>}
          {!profile && <span className="small" style={{ color: "var(--on-dark-2)" }}>{gu ? "સ્ટેમ્પ આ ફોન પર સચવાય છે. નામ સાથે શેર કરશો ત્યારે પ્રોફાઇલમાં ઉમેરાશે." : "Stamps are saved on this phone. They join your profile when you share with your name."}</span>}
        </div>
        <div className="stack pp-score" style={{ gap: 8 }}>
          <span className="num" style={{ fontSize: "clamp(56px, 9vw, 88px)", lineHeight: 1, color: "#fff" }} aria-live="polite">{count}<span style={{ fontSize: "0.45em", color: "var(--on-dark-2)" }}>/{TOTAL}</span></span>
          <span style={{ color: "var(--on-dark)" }}>{gu ? "જિલ્લાના સ્ટેમ્પ" : "district stamps"}{title ? <> · <b style={{ color: "var(--gold-soft)" }}>{title.title[lang]}</b></> : null}</span>
          <div className="pp-bar" aria-hidden="true"><i style={{ width: `${Math.max(3, pct)}%` }} /></div>
          <div className="pp-miles">
            {MILESTONES.map((m) => <span key={m.n} className={count >= m.n ? "on" : ""}>{m.n} · {m.title[lang]}</span>)}
          </div>
          {next && <span className="small" style={{ color: "var(--on-dark-2)" }}>{gu ? `હજી ${next.n - count} સ્ટેમ્પ, પછી “${next.title.gu}”` : `${next.n - count} more stamps to “${next.title.en}”`}</span>}
          <button className="btn btn-saffron" style={{ alignSelf: "flex-start", marginTop: 6 }} disabled={count === 0} onClick={onShare}>{gu ? "મારો પાસપોર્ટ શેર કરો" : "Share my passport"}</button>
        </div>
      </div>

      {party && title && (
        <div className="pp-party" role="status">
          <Confetti />
          <b>{gu ? `અભિનંદન! તમે હવે “${title.title.gu}” છો.` : `Congratulations! You're now a “${title.title.en}”.`}</b>
          <span className="small">{gu ? "તમારો પાસપોર્ટ શેર કરો અને મિત્રોને પડકાર આપો." : "Share your passport and challenge your friends."}</span>
        </div>
      )}

      {count === 0 && (
        <div className="card pad stack" style={{ gap: 10 }}>
          <b className="h3" style={{ fontSize: 22 }}>{gu ? "પહેલો સ્ટેમ્પ કેવી રીતે મળે?" : "How do I get my first stamp?"}</b>
          <span>{gu ? "કોઈ પણ જિલ્લાનું પાનું ખોલો, વાંચો, અને નીચેની 5 સવાલની ક્વિઝમાં 3 સાચા કરો. અહીંથી શરૂ કરો:" : "Open a district page, read it, and get 3 of 5 right in the quiz at the bottom. Start here:"}</span>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {pilots.map((s) => <Link key={s} href={`/${lang}/districts/${s}#quiz`} className="btn btn-red" style={{ padding: "8px 14px", fontSize: 15 }}>{getDistrict(s)?.name[lang]} →</Link>)}
          </div>
        </div>
      )}

      {/* map index */}
      <div className="card pad stack" style={{ gap: 12 }}>
        <div className="row-between" style={{ alignItems: "flex-end" }}>
          <b className="h3" style={{ fontSize: 22, margin: 0 }}>{gu ? "નકશા પર મારો પાસપોર્ટ" : "My passport on the map"}</b>
          <span className="small muted">{gu ? "જિલ્લા પર ટેપ કરો" : "Tap a district"}</span>
        </div>
        <PassportMap lang={lang} onPick={setOpen} />
      </div>

      {/* passport pages by region */}
      {REGION_ORDER.map((r) => {
        const list = ordered.filter((d) => d.region === r);
        const got = list.filter((d) => stamps.has(d.slug)).length;
        const full = got === list.length;
        return (
          <section key={r} className="pp-page" aria-label={REGION_SET[r][lang]}>
            <div className="row-between" style={{ alignItems: "center" }}>
              <b className="h3" style={{ fontSize: 22, margin: 0, color: REGION_INK[r] }}>{REGION_SET[r][lang]}</b>
              <span className={`pp-set ${full ? "on" : ""}`}>{full ? (gu ? "✓ પૂર્ણ" : "✓ Complete") : `${got}/${list.length}`}</span>
            </div>
            <div className="pp-grid">
              {list.map((d) => (
                <button key={d.slug} type="button" className="pp-slot" onClick={() => setOpen(d.slug)} aria-label={d.name[lang]}>
                  <Stamp slug={d.slug} lang={lang} earned={stamps.has(d.slug)} date={stamps.date(d.slug)} size={112} />
                  {home === d.slug && <span className="pp-home">{gu ? "મારો જિલ્લો" : "Home"}</span>}
                </button>
              ))}
            </div>
          </section>
        );
      })}

      <p className="small muted" style={{ margin: 0 }}>{gu ? "બાકીના જિલ્લાની ક્વિઝ તેમનાં પૂરાં પાનાં તૈયાર થાય તેમ ઉમેરાશે." : "Quizzes for the other districts arrive as their full pages are ready."}</p>

      {open && <DistrictSheet slug={open} lang={lang} onClose={() => setOpen(null)} />}
      {sheet && (
        <RegisterSheet
          lang={lang}
          submitType="register"
          title={gu ? "તમારું નામ ઉમેરી શેર કરો" : "Add your name and share"}
          subtitle={gu ? "30 સેકન્ડ: નામ, મોબાઇલ (OTP), જિલ્લો. પછી ક્યારેય ફરી નહીં પૂછીએ." : "30 seconds: name, mobile (OTP), district. We won't ask again."}
          onDone={onRegistered}
          onClose={() => setSheet(false)}
        >
          <div style={{ background: "#4A1822", color: "#fff", borderRadius: 14, padding: 16, display: "flex", gap: 14, alignItems: "center" }}>
            <span className="num" style={{ fontSize: 40, color: "var(--saffron)" }}>{count}/{TOTAL}</span>
            <span className="small" style={{ color: "var(--on-dark)" }}>{gu ? "ગુજરાત યાત્રા પાસપોર્ટ" : "Gujarat Yatra Passport"}<br /><i>{gu ? "નામ: ______" : "Name: ______"}</i></span>
          </div>
        </RegisterSheet>
      )}
      {blob && profile && <ShareModal lang={lang} blob={blob} text={shareText} link={linkFor(profile)} onClose={() => setBlob(null)} />}
    </div>
  );
}
