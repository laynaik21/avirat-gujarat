import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, isLang, tr, type Lang, type T } from "@/lib/i18n";
import { districtDetails, districtHighlights, districts, getDistrict, gujaratMap } from "@/content/districts";
import { pillars } from "@/content/pillars";
import { matchItems } from "@/content/match";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => districts.map((d) => ({ lang, district: d.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; district: string }> }): Promise<Metadata> {
  const { lang, district } = await params;
  const d = getDistrict(district);
  if (!d || !isLang(lang)) return {};
  return { title: d.name[lang] };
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
        <path key={s.slug} d={s.d} style={{ fill: s.slug === slug ? "#B23A1E" : "rgba(255,255,255,0.28)", stroke: "rgba(42,27,18,0.5)", strokeWidth: 3 }} />
      ))}
    </svg>
  );
}

const ph = (gu: string, en: string): T => ({ gu: `[${gu}]`, en: `[${en}]` });

export default async function DistrictPage({ params }: { params: Promise<{ lang: string; district: string }> }) {
  const { lang, district } = await params;
  const d = getDistrict(district);
  if (!d || !isLang(lang)) notFound();
  const L: Lang = lang;
  const gu = L === "gu";
  const det = districtDetails[d.slug];
  const [img, alt] = det ? [det.heroImage, det.heroAlt] : regionImage[d.region];
  const known = matchItems.filter((m) => m.answers.includes(d.slug));
  const neighbours = det ? det.neighbours : districts.filter((x) => x.region === d.region && x.slug !== d.slug).slice(0, 5).map((x) => x.slug);
  const tabs = [
    ["changes", gu ? "વિકાસનાં 4 વર્ષ" : "4 years of change"],
    ["economy", gu ? "ઉદ્યોગ અને ઉત્પાદન" : "Industry and production"],
    ["heritage", gu ? "સંસ્કૃતિ અને વારસો" : "Culture and heritage"],
    ["tourism", gu ? "પ્રવાસન" : "Tourism"],
    ["talukas", gu ? "તાલુકા" : "Talukas"],
    ["story", gu ? "લોકોની વાત" : "Stories"],
  ];

  return (
    <>
      <section className="hero" style={{ minHeight: 600 }}>
        <Image src={img} alt={alt} fill priority sizes="100vw" className="hero-img" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <nav aria-label="Breadcrumb" className="breadcrumb">
              <Link href={`/${L}`}>{gu ? "હોમ" : "Home"}</Link> › <Link href={`/${L}/districts`}>{gu ? "જિલ્લા" : "Districts"}</Link> › {d.name[L]}
            </nav>
            <h1 className="h1" style={{ fontSize: "clamp(56px, 8vw, 104px)" }}>{d.name[L]}</h1>
            <p className="hero-sub">{det ? tr(det.tagline, L) : districtHighlights[d.slug] ? tr(districtHighlights[d.slug], L) : tr(ph("જિલ્લાની એક લાઇનની ઓળખ", "One-line identity of the district"), L)}</p>
            <div style={{ display: "flex", flexWrap: "wrap", rowGap: 16, marginLeft: -22 }}>
              {(det?.facts ?? [
                { value: d.hq, label: { gu: "જિલ્લા મથક", en: "Headquarters" } },
                { value: ph("00", "00"), label: { gu: "તાલુકા", en: "Talukas" } },
                { value: ph("00 લાખ", "00 lakh"), label: { gu: "વસ્તી", en: "Population" } },
              ]).map((f) => (
                <div key={f.label.en} style={{ display: "flex", flexDirection: "column", gap: 4, padding: "0 22px", borderLeft: "2px solid rgba(255,255,255,0.35)" }}>
                  <span className="num" style={{ fontSize: 26, lineHeight: 1.1 }}>{tr(f.value, L)}</span>
                  <span style={{ fontSize: 13, color: "var(--on-dark-2)" }}>{tr(f.label, L)}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: "0 0 230px", background: "rgba(250,243,230,0.14)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 18, padding: 16 }}>
            <Locator slug={d.slug} label={gu ? `ગુજરાતમાં ${d.name.gu}` : `${d.name.en} in Gujarat`} />
            <p className="small" style={{ textAlign: "center", margin: "8px 0 0", color: "var(--on-dark-2)" }}>{gu ? `ગુજરાતમાં ${d.name.gu}` : `${d.name.en} in Gujarat`}</p>
          </div>
        </div>
      </section>

      <div className="sticky-tabs">
        <nav className="wrap tabs" aria-label={gu ? "આ પાનામાં" : "On this page"}>
          {tabs.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </div>

      <section id="changes" className="section">
        <div className="wrap stack-lg">
          <div className="stack"><span className="eyebrow">{gu ? "વિકાસનાં 4 વર્ષ" : "4 years of change"}</span><h2 className="h2">{gu ? `${d.name.gu}માં શું બદલાયું?` : `What changed in ${d.name.en}?`}</h2></div>
          <div className="grid cols-auto-220">
            {pillars.map((p) => (
              <div key={p.slug} className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 10, borderTop: `5px solid ${p.color}` }}>
                <span className="small" style={{ fontWeight: 700, color: p.colorText }}>{p.number} · {tr(p.short, L)}</span>
                <span className="num" style={{ fontSize: 34 }}>[000]</span>
                <span className="small muted">{gu ? "[મુખ્ય આંકડો: જિલ્લાનો ડેટા]" : "[Key number: district data]"}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="economy" className="section" style={{ background: "var(--sand)" }}>
        <div className="wrap stack-lg">
          <div className="row-between">
            <div className="stack"><span className="eyebrow">{gu ? "ઉદ્યોગ અને ઉત્પાદન" : "Industry and production"}</span><h2 className="h2">{gu ? `${d.name.gu} શું બનાવે છે` : `What ${d.name.en} makes`}</h2></div>
            <span className="src">{gu ? "આંકડા: [ઉદ્યોગ કમિશનરેટ / જિલ્લા આંકડા પુસ્તિકા]" : "Data: [Industries Commissionerate / district statistics]"}</span>
          </div>
          {det ? (
            <>
              <div className="grid cols-auto-260">
                {det.economy.map((e) => (
                  <div key={e.title.en} className="card" style={{ overflow: "hidden" }}>
                    {e.image && (
                      <div style={{ position: "relative", height: 170 }}>
                        <Image src={e.image} alt={e.alt ?? ""} fill sizes="400px" style={{ objectFit: "cover" }} />
                        {e.illustrative && <span style={{ position: "absolute", right: 10, bottom: 10, background: "rgba(42,27,18,0.75)", color: "#fff", fontSize: 11, padding: "4px 8px", borderRadius: 6 }}>{gu ? "પ્રતીકાત્મક ફોટો" : "Illustrative photo"}</span>}
                      </div>
                    )}
                    <div style={{ padding: "20px 22px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
                      <h3 className="h3">{tr(e.title, L)}</h3>
                      <span className="small muted">{tr(e.body, L)}</span>
                      <b style={{ color: "var(--saffron-text)" }}>{tr(e.stat, L)}</b>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid cols-auto-220">
                {det.economyMore.map((e) => (
                  <div key={e.title.en} className="card pad stack" style={{ gap: 6 }}><b className="h3" style={{ fontSize: 19 }}>{tr(e.title, L)}</b><span className="small muted">{tr(e.body, L)}</span></div>
                ))}
              </div>
            </>
          ) : (
            <div className="grid cols-auto-220">
              {[ph("મુખ્ય ઉદ્યોગ", "Main industry"), ph("ખેતી અને પાક", "Farming and crops"), ph("MSME અને હસ્તકલા", "MSMEs and crafts"), ph("મુખ્ય રોકાણ", "Major investment")].map((x) => (
                <div key={x.en} className="card pad stack" style={{ gap: 6 }}><b className="h3" style={{ fontSize: 19 }}>{tr(x, L)}</b><span className="small muted">[000]</span></div>
              ))}
            </div>
          )}
          {known.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
              <b className="small">{gu ? "ઓળખ:" : "Known for:"}</b>
              {known.map((k) => <span key={k.id} className="chip">{tr(k.title, L)}</span>)}
            </div>
          )}
        </div>
      </section>

      <section id="heritage" className="section">
        <div className="wrap stack-lg">
          <div className="stack"><span className="eyebrow" style={{ color: "var(--terracotta)" }}>{gu ? "સંસ્કૃતિ અને વારસો" : "Culture and heritage"}</span><h2 className="h2">{gu ? "વારસો અને જીવંત કળાઓ" : "Heritage and living crafts"}</h2></div>
          {det ? (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              {det.heritage.map((h) => (
                <div key={h.title.en} className="photo-card" style={{ flex: "1 1 380px", minHeight: 380 }}>
                  <Image src={h.image} alt={h.alt} fill sizes="(max-width: 800px) 100vw, 600px" />
                  <div className="shade" />
                  <div className="txt">
                    {h.badge && <span className="badge" style={{ background: "var(--green)", color: "#fff" }}>{tr(h.badge, L)}</span>}
                    <span className="h3" style={{ fontSize: 26 }}>{tr(h.title, L)}</span>
                    <span className="small" style={{ color: "var(--on-dark)" }}>{tr(h.body, L)}</span>
                  </div>
                </div>
              ))}
              <div className="card pad stack" style={{ flex: "1 1 100%" }}>
                <b className="h3">{gu ? "જીવંત કળાઓ" : "Living crafts"}</b>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{det.crafts.map((c) => <span key={c.en} className="chip">{tr(c, L)}</span>)}</div>
                <span className="small muted">{gu ? "[GI ટેગ, કારીગર સંખ્યા, સરકારી સહાય યોજનાઓ]" : "[GI tags, number of artisans, support schemes]"}</span>
              </div>
            </div>
          ) : (
            <div className="card pad"><span className="muted">{gu ? "[મુખ્ય વારસા સ્થળો, ઉત્સવો અને કળાઓ: સામગ્રી ટીમ ઉમેરશે]" : "[Main heritage sites, festivals and crafts: to be added by the content team]"}</span></div>
          )}
        </div>
      </section>

      <section id="tourism" className="section dark">
        <div className="wrap stack-lg">
          <div className="row-between">
            <div className="stack"><span className="eyebrow">{gu ? "પ્રવાસન" : "Tourism"}</span><h2 className="h2">{gu ? "જોવાલાયક સ્થળો" : "Places to see"}</h2></div>
            <div style={{ display: "flex", gap: 28 }}>
              <div><span className="num" style={{ fontSize: 32, color: "var(--gold-soft)" }}>{gu ? "[00 લાખ]" : "[00 lakh]"}</span><br /><span className="small muted">{gu ? "પ્રવાસીઓ, 2025-26" : "Visitors, 2025-26"}</span></div>
            </div>
          </div>
          {det ? (
            <>
              <div className="grid cols-auto-260">
                {det.tourism.map((t) => (
                  <div key={t.title.en} className="photo-card">
                    <Image src={t.image} alt={t.alt} fill sizes="400px" />
                    <div className="shade" />
                    <div className="txt">
                      <span className="badge" style={{ background: "var(--saffron)", color: "var(--ink)" }}>{tr(t.tag, L)}</span>
                      <span className="h3">{tr(t.title, L)}</span>
                      <span className="small" style={{ color: "var(--on-dark)" }}>{tr(t.body, L)}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{det.tourismMore.map((t) => <span key={t.en} className="chip chip-dark">{tr(t, L)}</span>)}</div>
            </>
          ) : (
            <span className="muted">{gu ? "[મુખ્ય પ્રવાસન સ્થળો: સામગ્રી ટીમ ઉમેરશે]" : "[Main tourist places: to be added by the content team]"}</span>
          )}
        </div>
      </section>

      <section id="talukas" className="section">
        <div className="wrap stack-lg">
          <div className="stack"><span className="eyebrow">{gu ? "તાલુકા" : "Talukas"}</span><h2 className="h2">{gu ? "તાલુકા પ્રમાણે જુઓ" : "By taluka"}</h2></div>
          {det ? (
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
              {det.talukas.map((t) => (
                <div key={t.en} className="card" style={{ padding: "16px 18px", display: "flex", justifyContent: "space-between", gap: 10 }}>
                  <b>{tr(t, L)}</b><span className="small muted">{gu ? "[00] પ્રોજેક્ટ" : "[00] projects"}</span>
                </div>
              ))}
            </div>
          ) : (
            <span className="muted">{gu ? "[તાલુકાની યાદી ઉમેરવાની બાકી]" : "[Taluka list to be added]"}</span>
          )}
        </div>
      </section>

      <section id="story" style={{ paddingBottom: 80 }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <div className="card" style={{ flex: "1.4 1 460px", padding: 32, display: "flex", flexDirection: "column", gap: 12 }}>
            <span className="eyebrow" style={{ color: "var(--green)" }}>{gu ? `${d.name.gu}ની વાત` : `A story from ${d.name.en}`}</span>
            <p className="h3" style={{ fontSize: 26, lineHeight: 1.35, margin: 0 }}>{gu ? `"[${d.name.gu}ના એક લાભાર્થી / કારીગર / ખેડૂતના પોતાના શબ્દો]"` : `"[In the words of a beneficiary, artisan or farmer from ${d.name.en}]"`}</p>
            <span className="small muted">{gu ? "[નામ], [વ્યવસાય] · [ગામ], [તાલુકો]" : "[Name], [occupation] · [village], [taluka]"}</span>
          </div>
          <div style={{ flex: "1 1 320px", background: "var(--terracotta)", color: "#fff", borderRadius: 20, padding: 32, display: "flex", flexDirection: "column", gap: 12 }}>
            <span>{gu ? `${d.name.gu}માંથી સંકલ્પ` : `Pledges from ${d.name.en}`}</span>
            <span className="num" style={{ fontSize: 52, lineHeight: 1 }}>[0,000]</span>
            <Link href={`/${L}/pledge`} className="btn" style={{ background: "#fff", color: "var(--terracotta)", alignSelf: "flex-start", marginTop: 8 }}>{gu ? "સંકલ્પ લો →" : "Take the pledge →"}</Link>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 88 }}>
        <div className="wrap row-between" style={{ alignItems: "center" }}>
          <b className="h3">{gu ? (det ? "પડોશી જિલ્લા" : "આ વિસ્તારના બીજા જિલ્લા") : det ? "Neighbouring districts" : "More districts in this region"}</b>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {neighbours.map((n) => <Link key={n} href={`/${L}/districts/${n}`} className="btn btn-ghost" style={{ padding: "10px 16px", fontSize: 15 }}>{getDistrict(n)?.name[L]} →</Link>)}
            <Link href={`/${L}/districts`} className="btn btn-dark" style={{ padding: "10px 16px", fontSize: 15 }}>{gu ? "બધા 33 જિલ્લા" : "All 33 districts"}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
