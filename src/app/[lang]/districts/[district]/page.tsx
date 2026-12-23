import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, isLang, tr, type Lang } from "@/lib/i18n";
import { districtHighlights, districts, getDistrict, gujaratMap, mapPins } from "@/content/districts";
import { KIND_LABEL, STATE_SOURCE, STATE_STRIP, districtPages } from "@/content/districtPages";
import { CATEGORIES, PLACES, photoOf } from "@/content/places";
import { HomeButton, DistrictQuiz } from "@/components/DistrictBits";
import { JJM_SOURCE, jjm } from "@/content/jjm";
import { quizHard } from "@/content/quizHard";

const lakh = (n: number, gu: boolean) => (n >= 100000 ? `${(n / 100000).toFixed(2)} ${gu ? "લાખ" : "lakh"}` : n.toLocaleString("en-IN"));

export function generateStaticParams() {
  return LANGS.flatMap((lang) => districts.map((d) => ({ lang, district: d.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; district: string }> }): Promise<Metadata> {
  const { lang, district } = await params;
  const d = getDistrict(district);
  if (!d || !isLang(lang)) return {};
  const pg = districtPages[d.slug];
  return { title: d.name[lang], description: pg ? pg.tagline[lang] : undefined };
}

const regionImage: Record<string, [string, string]> = {
  kutch: ["/images/k_road.jpg", "Road across the Rann of Kutch"],
  saurashtra: ["/images/lion.jpg", "Asiatic lion, Gir"],
  north: ["/images/ranikivav.jpg", "Rani ki Vav, Patan"],
  central: ["/images/adalaj.jpg", "Adalaj stepwell"],
  south: ["/images/sou.jpg", "Statue of Unity"],
};

function Locator({ slug, label }: { slug: string; label: string }) {
  return (
    <svg viewBox={`0 0 ${gujaratMap.w} ${gujaratMap.h}`} role="img" aria-label={label} style={{ width: "100%", height: "auto", display: "block" }}>
      {gujaratMap.shapes.map((s) => (
        <path key={s.slug} d={s.d} style={{ fill: s.slug === slug ? "#E8900C" : "rgba(255,255,255,0.28)", stroke: "rgba(42,27,18,0.5)", strokeWidth: 3 }} />
      ))}
      {mapPins[slug] && <circle cx={mapPins[slug].x} cy={mapPins[slug].y} r={22} style={{ fill: "#E8900C", stroke: "#fff", strokeWidth: 5 }} />}
    </svg>
  );
}

const STATUS = {
  done: { gu: "પૂર્ણ", en: "Done", bg: "var(--green)" },
  ongoing: { gu: "પ્રગતિમાં", en: "Under way", bg: "var(--saffron)" },
  planned: { gu: "આયોજનમાં", en: "Planned", bg: "var(--maroon)" },
};

/** Painted headers on paper for districts with a craft artwork; the rest keep their photo. */
const CRAFT_HERO: Record<string, { scene?: string; medallion?: string; art?: string; h?: number; alt: { gu: string; en: string } }> = {
  kutch: { scene: "/images/craft/kutch.webp", medallion: "/images/craft/kutch-medallion.webp", alt: { gu: "કચ્છનું ચિત્ર: ભૂંગા, શણગારેલું ઊંટ અને સફેદ રણ", en: "Painting of Kutch: a bhunga, a decorated camel and the white Rann" } },
  patan: { art: "/images/craft/rani-ki-vav.webp", alt: { gu: "રાણકી વાવનું જળરંગ ચિત્ર", en: "Watercolour of Rani ki Vav" } },
  vadodara: { art: "/images/craft/laxmi-vilas.webp", h: 450, alt: { gu: "લક્ષ્મી વિલાસ પેલેસનું જળરંગ ચિત્ર", en: "Watercolour of Laxmi Vilas Palace" } },
};

export default async function DistrictPage({ params }: { params: Promise<{ lang: string; district: string }> }) {
  const { lang, district } = await params;
  const d = getDistrict(district);
  if (!d || !isLang(lang)) notFound();
  const L: Lang = lang;
  const gu = L === "gu";
  const name = d.name[L];
  const pg = districtPages[d.slug];
  const [img, alt] = pg ? [pg.heroImage, pg.heroAlt] : regionImage[d.region];
  const places = PLACES.filter((p) => p.district === d.slug && photoOf(p.id));
  const neighbours = pg ? pg.neighbours : districts.filter((x) => x.region === d.region && x.slug !== d.slug).slice(0, 5).map((x) => x.slug);
  const tagline = pg ? pg.tagline[L] : districtHighlights[d.slug]?.[L];
  const w = jjm[d.slug];
  const changes = [
    ...(w ? [{ value: { gu: "100%", en: "100%" }, label: { gu: `ગામડાંનાં ${lakh(w.homes, true)} ઘરોમાં નળથી પાણી${w.from2019 < 99.5 ? `; 2019માં ${w.from2019.toFixed(0)}% હતું` : ""}${d.slug === "banaskantha" ? " (વાવ-થરાદ સહિત)" : ""}`, en: `of ${lakh(w.homes, false)} rural homes have tap water${w.from2019 < 99.5 ? `; it was ${w.from2019.toFixed(0)}% in 2019` : ""}${d.slug === "banaskantha" ? " (incl. Vav-Tharad)" : ""}` }, source: JJM_SOURCE }] : []),
    ...(pg ? pg.changes : []),
  ];

  const tabs: [string, string][] = [
    ...(pg ? [["identity", gu ? "ઓળખ" : "Identity"] as [string, string]] : []),
    ["changes", gu ? "4 વર્ષમાં શું બદલાયું" : "4 years of change"],
    ...(pg ? [["economy", gu ? "શું બનાવે છે" : "What it makes"] as [string, string], ["culture", gu ? "સંસ્કૃતિ" : "Culture"] as [string, string]] : []),
    ...(places.length ? [["tourism", gu ? "ફરવા જેવું" : "Places to visit"] as [string, string]] : []),
    ...(pg ? [["talukas", gu ? "તાલુકા" : "Talukas"] as [string, string], ["quiz", gu ? "ક્વિઝ" : "Quiz"] as [string, string]] : []),
  ];

  const craft = CRAFT_HERO[d.slug];
  const ink = craft ? "var(--ink-2)" : "var(--on-dark-2)";
  return (
    <>
      <section className={`hero${craft ? " craft" : ""}`} style={{ minHeight: 600 }}>
        {craft?.scene ? (
          <>
            <div className="craft-scene" role="img" aria-label={craft.alt[L]} style={{ backgroundImage: `url(${craft.scene})` }} />
            {craft.medallion && <Image src={craft.medallion} width={240} height={520} alt="" aria-hidden sizes="84px" className="craft-medallion" />}
          </>
        ) : craft?.art ? (
          <Image src={craft.art} width={1200} height={craft.h ?? 600} alt={craft.alt[L]} priority sizes="(max-width: 900px) 90vw, 640px" className="craft-art" />
        ) : (
          <>
            <Image src={img} alt={alt} fill priority sizes="100vw" className="hero-img" />
            <div className="hero-shade" aria-hidden="true" />
          </>
        )}
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <nav aria-label="Breadcrumb" className="breadcrumb">
              <Link href={`/${L}`}>{gu ? "હોમ" : "Home"}</Link> › <Link href={`/${L}/districts`}>{gu ? "જિલ્લા" : "Districts"}</Link> › {name}
            </nav>
            <h1 className="h1" style={{ fontSize: "clamp(56px, 8vw, 104px)" }}>{name}</h1>
            {tagline && <p className="hero-sub" style={{ fontSize: 24 }}>{tagline}</p>}
            {pg && (
              <div style={{ display: "flex", flexWrap: "wrap", rowGap: 16, marginLeft: -22 }}>
                {pg.facts.map((f) => (
                  <div key={f.label.en} style={{ display: "flex", flexDirection: "column", gap: 4, padding: "0 22px", borderLeft: craft ? "2px solid var(--line-2)" : "2px solid rgba(255,255,255,0.35)" }}>
                    <span className="num" style={{ fontSize: 26, lineHeight: 1.1 }}>{tr(f.value, L)}</span>
                    <span style={{ fontSize: 13, color: ink }}>{tr(f.label, L)}</span>
                  </div>
                ))}
              </div>
            )}
            <div><HomeButton slug={d.slug} lang={L} name={name} /></div>
          </div>
          {!craft?.art && (
          <div className={craft ? "craft-loc" : undefined} style={{ flex: "0 0 230px", alignSelf: craft ? "flex-start" : undefined, background: craft ? "rgba(255,252,246,0.7)" : "rgba(250,243,230,0.14)", border: craft ? "1px solid var(--line-2)" : "1px solid rgba(255,255,255,0.25)", borderRadius: 18, padding: 16, position: "relative" }}>
            <Locator slug={d.slug} label={gu ? `ગુજરાતમાં ${d.name.gu}` : `${d.name.en} in Gujarat`} />
            <p className="small" style={{ textAlign: "center", margin: "8px 0 0", color: ink }}>{gu ? `ગુજરાતમાં ${d.name.gu}` : `${d.name.en} in Gujarat`}</p>
          </div>
          )}
        </div>
      </section>

      <div className="sticky-tabs">
        <nav className="wrap tabs" aria-label={gu ? "આ પાનામાં" : "On this page"}>
          {tabs.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </div>

      {pg && (
        <section id="identity" className="section">
          <div className="wrap stack-lg">
            <div className="stack"><span className="eyebrow">{gu ? "ઓળખ" : "Identity"}</span><h2 className="h2">{gu ? `${d.name.gu} કેમ ખાસ છે` : `Why ${d.name.en} is special`}</h2></div>
            <div className="identity-grid">
              {pg.identity.map((c) => (
                <div key={c.title.en} className={`identity-card ${c.image ? "" : "no-photo"}`}>
                  {c.image && <Image src={c.image} alt={c.alt ?? ""} fill sizes="(max-width: 700px) 100vw, 360px" />}
                  <div className="shade" />
                  <div className="txt">
                    <span className="badge" style={{ background: "var(--saffron)", color: "var(--ink)" }}>{tr(KIND_LABEL[c.kind], L)}</span>
                    <span className="h3" style={{ fontSize: 24 }}>{tr(c.title, L)}</span>
                    <span className="small" style={{ color: "var(--on-dark)" }}>{tr(c.body, L)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="changes" className="section" style={{ background: "var(--sand)" }}>
        <div className="wrap stack-lg">
          <div className="stack"><span className="eyebrow">{gu ? "4 વર્ષમાં શું બદલાયું" : "4 years of change"}</span><h2 className="h2">{gu ? `${d.name.gu}માં અને આખા ગુજરાતમાં` : `In ${d.name.en} and across Gujarat`}</h2></div>
          {changes.length > 0 && (
            <div className="grid cols-auto-260">
              {changes.map((c) => (
                <div key={c.label.en} className="card stack" style={{ padding: 24, gap: 8, borderTop: "5px solid var(--saffron)" }}>
                  <span className="num" style={{ fontSize: 40, color: "var(--saffron-text)" }}>{tr(c.value, L)}</span>
                  <span>{tr(c.label, L)}</span>
                  <span className="src">{c.source}</span>
                </div>
              ))}
            </div>
          )}
          <div className="state-strip">
            <span className="small" style={{ fontWeight: 700 }}>{gu ? "આખા ગુજરાતમાં" : "Across Gujarat"}</span>
            <div className="state-strip-items">
              {STATE_STRIP.map((s) => (
                <div key={s.label.en}><b className="num">{tr(s.value, L)}</b><span className="small">{tr(s.label, L)}</span></div>
              ))}
            </div>
            <span className="src">{STATE_SOURCE}</span>
          </div>
          <p className="small muted" style={{ margin: 0 }}>{gu ? `${d.name.gu}ના વધુ આંકડા (નળ જોડાણ, આવાસ, MSME, રસ્તા) સરકારી પોર્ટલ પરથી ભેગા થઈ રહ્યા છે.` : `More numbers for ${d.name.en} (tap connections, homes, MSMEs, roads) are being gathered from government portals.`}</p>
          {pg && pg.projects.length > 0 && (
            <div className="stack" style={{ gap: 12 }}>
              <h3 className="h3">{gu ? "મોટા પ્રોજેક્ટ" : "Big projects"}</h3>
              <div className="grid cols-auto-260">
                {pg.projects.map((p) => (
                  <div key={p.title.en} className="card stack" style={{ padding: 22, gap: 8 }}>
                    <span className="badge" style={{ background: STATUS[p.status].bg, color: "#fff" }}>{STATUS[p.status][L]}</span>
                    <b className="h3" style={{ fontSize: 20 }}>{tr(p.title, L)}</b>
                    <span className="small muted">{tr(p.body, L)}</span>
                    <span className="src">{p.source}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {pg && (
        <section id="economy" className="section">
          <div className="wrap stack-lg">
            <div className="stack"><span className="eyebrow">{gu ? "ઉદ્યોગ અને ઉત્પાદન" : "Industry and production"}</span><h2 className="h2">{gu ? `${d.name.gu} શું બનાવે છે` : `What ${d.name.en} makes`}</h2></div>
            <div className="grid cols-auto-220">
              {pg.economy.map((e) => (
                <div key={e.title.en} className="card pad stack" style={{ gap: 6 }}><b className="h3" style={{ fontSize: 20 }}>{tr(e.title, L)}</b><span className="small muted">{tr(e.body, L)}</span></div>
              ))}
            </div>
          </div>
        </section>
      )}

      {pg && (
        <section id="culture" className="section" style={{ paddingTop: 0 }}>
          <div className="wrap stack-lg">
            <div className="stack"><span className="eyebrow" style={{ color: "var(--terracotta)" }}>{gu ? "સંસ્કૃતિ અને વારસો" : "Culture and heritage"}</span><h2 className="h2">{gu ? "કળા, મેળા અને સ્વાદ" : "Crafts, fairs and food"}</h2></div>
            <div className="grid cols-auto-260">
              {[
                [gu ? "કળા" : "Crafts", pg.crafts],
                [gu ? "મેળા અને ઉત્સવ" : "Fairs and festivals", pg.fairs],
                [gu ? "સ્વાદ" : "Food", pg.food],
              ].filter(([, list]) => (list as unknown[]).length > 0).map(([title, list]) => (
                <div key={title as string} className="card pad stack" style={{ gap: 10 }}>
                  <b className="h3" style={{ fontSize: 20 }}>{title as string}</b>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{(list as { gu: string; en: string }[]).map((c) => <span key={c.en} className="chip">{c[L]}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {places.length > 0 && (
        <section id="tourism" className="section dark">
          <div className="wrap stack-lg">
            <div className="row-between" style={{ alignItems: "flex-end" }}>
              <div className="stack"><span className="eyebrow">{gu ? "ફરવા જેવું" : "Places to visit"}</span><h2 className="h2">{gu ? `${d.name.gu}માં ${places.length} જોવાલાયક સ્થળો` : `${places.length} places to see in ${d.name.en}`}</h2></div>
              <Link href={`/${L}/play/bingo`} className="btn btn-saffron">{gu ? "બિંગોમાં ટિક કરો →" : "Tick them in the bingo →"}</Link>
            </div>
            <div className="place-grid">
              {places.map((p) => (
                <div key={p.id} className="place-tile">
                  <Image src={photoOf(p.id)!} alt={p.en} fill sizes="(max-width: 700px) 50vw, 240px" />
                  <div className="shade" />
                  <div className="txt">
                    <span className="small" style={{ color: "var(--gold-soft)" }}>{CATEGORIES.find((c) => c.id === p.cat)?.icon} {CATEGORIES.find((c) => c.id === p.cat)?.name[L]}</span>
                    <b>{gu ? p.gu : p.en}</b>
                  </div>
                </div>
              ))}
            </div>
            <span className="src" style={{ color: "var(--on-dark-2)" }}>{gu ? "ફોટો: ગુજરાત પ્રવાસન અને સરકારી સ્રોત" : "Photos: Gujarat Tourism and government sources"}</span>
          </div>
        </section>
      )}

      {pg && (
        <section id="talukas" className="section">
          <div className="wrap stack-lg">
            <div className="stack"><span className="eyebrow">{gu ? "તાલુકા" : "Talukas"}</span><h2 className="h2">{gu ? `${d.name.gu}ના ${pg.talukas.length} તાલુકા` : `The ${pg.talukas.length} talukas of ${d.name.en}`}</h2></div>
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 10 }}>
              {pg.talukas.map((t) => (
                <div key={t.name.en} className="card stack" style={{ padding: "16px 18px", gap: 4 }}>
                  <b>{tr(t.name, L)}</b>
                  {t.line && <span className="small muted">{tr(t.line, L)}</span>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: pg ? 0 : undefined }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <div className="card" style={{ flex: "1.4 1 420px", padding: 32, display: "flex", flexDirection: "column", gap: 12 }}>
            <span className="eyebrow" style={{ color: "var(--green)" }}>{gu ? "લોકોની વાત" : "People's stories"}</span>
            <p className="h3" style={{ fontSize: 24, lineHeight: 1.35, margin: 0 }}>{gu ? `${d.name.gu}માં તમારા જીવનમાં શું બદલાયું? તમારી વાત અહીં જલદી શેર કરી શકશો.` : `What has changed in your life in ${d.name.en}? You'll soon be able to share your story here.`}</p>
          </div>
          <div style={{ flex: "1 1 300px", background: "var(--terracotta)", color: "#fff", borderRadius: 20, padding: 32, display: "flex", flexDirection: "column", gap: 12 }}>
            <span className="h3" style={{ margin: 0 }}>{gu ? `${d.name.gu} માટે સંકલ્પ લો` : `Take the pledge for ${d.name.en}`}</span>
            <span className="small" style={{ color: "#fde7d6" }}>{gu ? "દરેક સંકલ્પ તમારા જિલ્લાના સ્કોરમાં ઉમેરાય છે." : "Every pledge counts towards your district's score."}</span>
            <Link href={`/${L}/pledge`} className="btn" style={{ background: "#fff", color: "var(--terracotta)", alignSelf: "flex-start", marginTop: 8 }}>{gu ? "સંકલ્પ લો →" : "Take the pledge →"}</Link>
          </div>
        </div>
      </section>

      {pg && (
        <section id="quiz" className="section" style={{ background: "var(--sand)" }}>
          <div className="wrap stack-lg" style={{ maxWidth: 820 }}>
            <div className="stack"><span className="eyebrow">{gu ? "તમારા જિલ્લાને ઓળખો" : "Know your district"}</span><h2 className="h2">{gu ? `5 સવાલ, ${d.name.gu}નો પાસપોર્ટ સ્ટેમ્પ` : `5 questions, one ${d.name.en} passport stamp`}</h2></div>
            <DistrictQuiz slug={d.slug} lang={L} name={name} quiz={pg.quiz} extra={quizHard[d.slug]} neighbours={pg.neighbours} />
          </div>
        </section>
      )}

      {!pg && (
        <section className="section-tight">
          <div className="wrap"><div className="card pad"><span className="muted">{gu ? `${d.name.gu}નું પૂરું પાનું (ઓળખ, પ્રોજેક્ટ, તાલુકા, ક્વિઝ) તૈયાર થઈ રહ્યું છે.` : `The full ${d.name.en} page (identity, projects, talukas, quiz) is being prepared.`}</span></div></div>
        </section>
      )}

      <section style={{ padding: "56px 0 88px" }}>
        <div className="wrap row-between" style={{ alignItems: "center" }}>
          <b className="h3">{gu ? (pg ? "પડોશી જિલ્લા" : "આ વિસ્તારના બીજા જિલ્લા") : pg ? "Neighbouring districts" : "More districts in this region"}</b>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {neighbours.map((n) => <Link key={n} href={`/${L}/districts/${n}`} className="btn btn-ghost" style={{ padding: "10px 16px", fontSize: 15 }}>{getDistrict(n)?.name[L]} →</Link>)}
            <Link href={`/${L}/districts`} className="btn btn-dark" style={{ padding: "10px 16px", fontSize: 15 }}>{gu ? "બધા જિલ્લા" : "All districts"}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
