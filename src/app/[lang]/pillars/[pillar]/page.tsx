import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, isLang, tr } from "@/lib/i18n";
import { getPillar, pillars } from "@/content/pillars";
import { BudgetBars, GroupCards } from "@/components/HomeSections";
import PillarDistrictPicker from "@/components/PillarDistrictPicker";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => pillars.map((p) => ({ lang, pillar: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; pillar: string }> }): Promise<Metadata> {
  const { lang, pillar } = await params;
  const p = getPillar(pillar);
  if (!p || !isLang(lang)) return {};
  return { title: tr(p.title, lang), description: tr(p.tagline, lang) };
}

export default async function PillarPage({ params }: { params: Promise<{ lang: string; pillar: string }> }) {
  const { lang, pillar } = await params;
  const p = getPillar(pillar);
  if (!p || !isLang(lang)) notFound();
  const gu = lang === "gu";
  const idx = pillars.findIndex((x) => x.slug === p.slug);
  const next = pillars[(idx + 1) % pillars.length];
  const dark = p.slug !== "growth";

  return (
    <>
      <section className="hero" style={{ minHeight: 600 }}>
        <Image src={p.image} alt={p.imageAlt} fill priority sizes="100vw" className="hero-img" />
        <div className="hero-shade-bottom" aria-hidden="true" />
        <div className="wrap hero-inner" style={{ flexDirection: "column", flexWrap: "nowrap", alignItems: "stretch", gap: 20 }}>
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href={`/${lang}`}>{gu ? "હોમ" : "Home"}</Link> › <Link href={`/${lang}#pillars`}>{gu ? "ચાર સ્તંભ" : "Four pillars"}</Link> › {tr(p.short, lang)}
          </nav>
          <span className="badge" style={{ background: p.color, color: dark ? "#fff" : "var(--ink)", fontSize: 14, padding: "6px 12px" }}>{gu ? "સ્તંભ" : "Pillar"} {p.number}</span>
          <h1 className="h1" style={{ fontSize: "clamp(42px, 6vw, 80px)", maxWidth: 900 }}>{tr(p.title, lang)}</h1>
          <p className="hero-sub">{tr(p.tagline, lang)}</p>
          <div className="grid cols-auto-220" style={{ gap: 12, marginTop: 8, alignItems: "start", alignContent: "start" }}>
            {p.heroStats.map((s) => (
              <div key={s.label.en} style={{ padding: "18px 20px", background: "rgba(250,243,230,0.12)", border: "1px solid rgba(255,255,255,0.22)", borderRadius: 16 }}>
                <span className="num" style={{ fontSize: 30, color: "var(--gold-soft)", lineHeight: 1.15, display: "block" }}>{tr(s.value, lang)}</span>
                <span style={{ fontSize: 14, color: "var(--on-dark)" }}>{tr(s.label, lang)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack-lg">
          <div className="stack" style={{ maxWidth: 720 }}>
            <span className="eyebrow" style={{ color: p.colorText }}>{p.sectors.length} {gu ? "ક્ષેત્રો" : "sectors"}</span>
            <h2 className="h2">{gu ? "ક્ષેત્ર પસંદ કરો" : "Choose a sector"}</h2>
            <p className="lead">{gu ? "દરેક ક્ષેત્રનું પોતાનું પાનું: આંકડા, યોજનાઓ, જિલ્લાવાર વિગત અને લોકોની વાતો." : "Each sector has its own page: numbers, schemes, district detail and people's stories."}</p>
          </div>
          <div className="grid cols-auto-260">
            {p.sectors.map((s, i) => (
              <article key={s.title.en} className="pillar-card" style={{ cursor: "default" }}>
                <div className="pic" style={{ height: 160 }}>
                  <Image src={s.image} alt={s.alt} fill sizes="(max-width: 700px) 100vw, 300px" />
                  <span className="badge" style={{ background: p.color, color: dark ? "#fff" : "var(--ink)" }}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="body">
                  <h3 className="h3">{tr(s.title, lang)}</h3>
                  <span className="small muted">{tr(s.desc, lang)}</span>
                  <span className="more" style={{ color: p.colorText }}>{tr(s.stat, lang)}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="small muted" style={{ margin: 0 }}>{gu ? "ક્ષેત્રનાં વિગતવાર પાનાં આગલા તબક્કામાં ઉમેરાશે." : "Detailed sector pages are coming in the next phase."}</p>
        </div>
      </section>

      {p.groups.length > 0 && (
        <section className="section" style={{ background: "var(--sand)" }}>
          <div className="wrap stack-lg">
            <div className="stack"><span className="eyebrow" style={{ color: p.colorText }}>{gu ? "કોના માટે શું" : "Who gained what"}</span><h2 className="h2">{gu ? "મુખ્ય આંકડા" : "Key numbers"}</h2></div>
            <GroupCards lang={lang} groups={p.groups} />
          </div>
        </section>
      )}

      {p.beforeAfter.length > 0 && (
        <section className="section" style={{ background: "var(--card)" }}>
          <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 48 }}>
            <div className="stack" style={{ flex: "1 1 300px" }}>
              <span className="eyebrow" style={{ color: p.colorText }}>{gu ? "પહેલાં અને હવે" : "Then and now"}</span>
              <h2 className="h2">{gu ? "4 વર્ષમાં શું બદલાયું" : "What changed in 4 years"}</h2>
              <p className="lead">{gu ? "દરેક આંકડા સાથે તેનો સ્ત્રોત અને સમયગાળો." : "Every number with its source and period."}</p>
              <div style={{ display: "flex", gap: 16, fontSize: 14 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 18, height: 10, borderRadius: 5, background: "#cdbba3" }} />{gu ? "પહેલાં" : "Before"}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 18, height: 10, borderRadius: 5, background: p.color }} />{gu ? "હવે" : "Now"}</span>
              </div>
            </div>
            <div style={{ flex: "2.2 1 600px", minWidth: 0 }}>
              {p.beforeAfter.map((b) => (
                <div key={b.label.en} className="ba-row">
                  <div className="stack" style={{ gap: 2 }}><b>{tr(b.label, lang)}</b><span className="small muted">{b.source}</span></div>
                  <div className="stack" style={{ gap: 6 }}>
                    <div className="ba-line"><div className="ba-bar" style={{ width: `${b.beforeW}%`, background: "#cdbba3" }} /><span className="muted" style={{ whiteSpace: "nowrap" }}>{tr(b.before, lang)}</span></div>
                    <div className="ba-line"><div className="ba-bar" style={{ width: `${b.afterW}%`, background: p.color }} /><b style={{ whiteSpace: "nowrap" }}>{tr(b.after, lang)}</b></div>
                  </div>
                  <span className="ba-change">{b.change}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.slug === "growth" && (
        <>
          <section className="section dark">
            <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 48, alignItems: "center" }}>
              <div className="stack" style={{ flex: "1 1 380px", gap: 14 }}>
                <span className="eyebrow">{gu ? "નિકાસ · FY2026" : "Exports · FY2026"}</span>
                <h2 className="h2">{gu ? "ભારતના દર 4 ડોલરની નિકાસમાંથી 1 ગુજરાતનો" : "One of every 4 dollars India exports is Gujarat's"}</h2>
                <p className="lead">{gu ? "USD 110.6 બિલિયનની નિકાસ સાથે ગુજરાત દેશમાં પ્રથમ." : "Gujarat is first in India with USD 110.6 billion in exports."}</p>
                <div style={{ display: "flex", gap: 10 }} aria-hidden="true">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className="num" style={{ width: 60, height: 60, borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 26, background: i === 0 ? "var(--saffron)" : "transparent", border: i === 0 ? 0 : "2px solid #6e5c4f", color: i === 0 ? "var(--ink)" : "#8a7663" }}>$</span>
                  ))}
                </div>
              </div>
              <div className="stack" style={{ flex: "1 1 420px", gap: 18 }}>
                <div className="stack" style={{ gap: 8 }}><div className="row-between"><b>1. {gu ? "ગુજરાત" : "Gujarat"}</b><b style={{ color: "var(--gold-soft)" }}>USD 110.6 bn</b></div><div style={{ height: 18, background: "var(--saffron)", borderRadius: 9 }} /></div>
                <div className="stack" style={{ gap: 8 }}><div className="row-between"><span>2. {gu ? "મહારાષ્ટ્ર" : "Maharashtra"}</span><span>USD 70 bn</span></div><div style={{ height: 18, width: "63%", background: "#6e5c4f", borderRadius: 9 }} /></div>
                <span className="src" style={{ color: "#bfae98" }}>{gu ? "સ્ત્રોત: DGCI&S, વાણિજ્ય અને ઉદ્યોગ મંત્રાલય, FY2025-26" : "Source: DGCI&S, Ministry of Commerce & Industry, FY2025-26"}</span>
              </div>
            </div>
          </section>
          <section className="section" style={{ background: "var(--card)" }}>
            <div className="wrap"><BudgetBars lang={lang} /></div>
          </section>
        </>
      )}

      {p.schemes.length > 0 && (
        <section className="section">
          <div className="wrap stack-lg">
            <div className="stack" style={{ maxWidth: 720 }}>
              <span className="eyebrow" style={{ color: p.colorText }}>{gu ? "યોજનાઓ અને નીતિઓ" : "Schemes and policies"}</span>
              <h2 className="h2">{gu ? "તમારા માટે શું છે" : "What's in it for you"}</h2>
              <p className="lead">{gu ? "મુખ્ય યોજનાઓ: સીધી સત્તાવાર અરજી લિંક સાથે." : "Key schemes, with a direct link to apply officially."}</p>
            </div>
            <div className="grid cols-auto-300">
              {p.schemes.map((s) => (
                <div key={s.title.en} className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
                  <h3 className="h3">{tr(s.title, lang)}</h3>
                  <div className="stack" style={{ gap: 2 }}><span className="small muted" style={{ fontWeight: 700 }}>{gu ? "શું મળે" : "What you get"}</span><span>{tr(s.what, lang)}</span></div>
                  <div className="stack" style={{ gap: 2 }}><span className="small muted" style={{ fontWeight: 700 }}>{gu ? "કોને" : "Who for"}</span><span>{tr(s.who, lang)}</span></div>
                  <div className="row-between" style={{ alignItems: "center", paddingTop: 10, borderTop: "1px solid var(--line)", marginTop: "auto" }}>
                    <span className="small"><b>{s.beneficiaries}</b> {gu ? "લાભાર્થી" : "beneficiaries"}</span>
                    <a href="#" className="small" style={{ fontWeight: 700 }}>{gu ? "[સત્તાવાર પોર્ટલ] ↗" : "[Official portal] ↗"}</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-tight">
        <div className="wrap"><PillarDistrictPicker lang={lang} pillarName={tr(p.short, lang)} /></div>
      </section>

      <section style={{ paddingBottom: 88 }}>
        <div className="wrap">
          <Link href={`/${lang}/pillars/${next.slug}`} style={{ textDecoration: "none", color: "#fff", background: next.color, borderRadius: 22, padding: "32px 36px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
            <div className="stack" style={{ gap: 4 }}>
              <span style={{ fontSize: 14, opacity: 0.85, color: next.slug === "growth" ? "var(--ink)" : "#fff" }}>{gu ? "આગળનો સ્તંભ" : "Next pillar"} · {next.number}</span>
              <span className="h2" style={{ fontSize: 34, color: next.slug === "growth" ? "var(--ink)" : "#fff" }}>{tr(next.short, lang)}</span>
            </div>
            <span className="num" aria-hidden="true" style={{ fontSize: 40, color: next.slug === "growth" ? "var(--ink)" : "#fff" }}>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
