import Image from "next/image";
import Link from "next/link";
import { type Lang, tr } from "@/lib/i18n";
import { budgetGrowth, getPillar, gsdp, pillars, pulse } from "@/content/pillars";
import { leaders } from "@/content/leaders";

export function Paint({ src, w, h, className = "sec-art drift", alt = "" }: { src: string; w: number; h: number; className?: string; alt?: string }) {
  return <Image src={src} width={w} height={h} alt={alt} aria-hidden={alt ? undefined : true} sizes="(max-width: 900px) 92vw, 540px" className={`paint ${className}`} />;
}

export function Hero({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  return (
    <section className="hero">
      <Image src="/images/hero.jpg" alt="Modhera Sun Temple and its stepped tank" fill priority sizes="100vw" className="hero-img" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <span className="pill-light">{gu ? "4 વર્ષ · અગ્રેસર ગુજરાત" : "4 years · Gujarat leads"}</span>
          <h1 className="h1">{gu ? <>અગ્રેસર ગુજરાત,<br />અવિરત વિકાસ</> : <>Gujarat leads,<br />growth never stops</>}</h1>
          <p className="hero-sub">{gu ? "ગુજરાતના ચાર વર્ષના વિકાસનો હિસાબ — દરેક દાવો, એક પુરાવો." : "Four years of Gujarat's growth, governance and policy — every claim with its proof."}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link href={`/${lang}#pillars`} className="btn btn-saffron">{gu ? "ચાર વર્ષ જુઓ →" : "See the four years →"}</Link>
            <Link href={`/${lang}/districts`} className="btn btn-ghost-light">{gu ? "મારા જિલ્લામાં શું બદલાયું?" : "What changed in my district?"}</Link>
          </div>
        </div>
        <div className="fact-card">
          <span className="eyebrow" style={{ fontSize: 12 }}>{gu ? "આજનો આંકડો" : "Fact of the day"}</span>
          <span className="num" style={{ fontSize: 52, lineHeight: 1.1 }}>0.9%</span>
          <span style={{ fontSize: 15 }}>{gu ? "બેરોજગારી દર, 2025 — દેશનાં તમામ રાજ્યોમાં સૌથી નીચો" : "Unemployment rate, 2025 — the lowest of all states"}</span>
          <span className="src">{gu ? "સ્ત્રોત: 4-વર્ષ પુસ્તિકા · PLFS" : "Source: 4-year booklet · PLFS"}</span>
        </div>
      </div>
      <div className="band" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 8 }} aria-hidden="true" />
    </section>
  );
}

export function Pulse({ lang }: { lang: Lang }) {
  return (
    <section className="pulse weave" aria-label={lang === "gu" ? "મુખ્ય આંકડા" : "Key numbers"}>
      <div className="wrap pulse-grid">
        {pulse.map((s) => (
          <div key={s.label.en} className="pulse-item">
            <span className="num">{tr(s.value, lang)}</span>
            <span>{tr(s.label, lang)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PillarCards({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  return (
    <section id="pillars" className="section has-art">
      <Paint src="/images/craft/mahatma-mandir.webp" w={1200} h={600} />
      <div className="wrap stack-lg">
        <div className="row-between">
          <div className="stack" style={{ maxWidth: 640 }}>
            <span className="eyebrow">{gu ? "વિકાસના ચાર સ્તંભ" : "Four pillars of growth"}</span>
            <h2 className="h2">{gu ? "ચાર વર્ષ, ચાર સ્તંભ" : "Four years, four pillars"}</h2>
            <p className="lead">{gu ? "વિકાસ, જનકલ્યાણ, ભવિષ્યની તૈયારી અને સુશાસન. દરેક સ્તંભમાં તેનાં ક્ષેત્રો, આંકડા, યોજનાઓ અને લોકોની વાતો." : "Growth, welfare, future readiness and good governance — each with its sectors, numbers, schemes and people's stories."}</p>
          </div>
        </div>
        <div className="grid cols-auto-260">
          {pillars.map((p) => (
            <Link key={p.slug} href={`/${lang}/pillars/${p.slug}`} className="pillar-card">
              <div className="pic">
                <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 700px) 100vw, 300px" />
                <span className="badge" style={{ background: p.color, color: p.slug === "growth" ? "var(--ink)" : "#fff" }}>{p.number}</span>
              </div>
              <div className="body">
                <span className="h3" style={{ fontSize: 26 }}>{tr(p.short, lang)}</span>
                <span className="small muted">{tr(p.areas, lang)}</span>
                <span className="small"><b>{tr(p.cardStat, lang)}</b></span>
                <span className="more" style={{ color: p.colorText }}>{gu ? "વધુ જુઓ →" : "See more →"}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarHead({ lang, slug, eyebrowColor, linkBelow }: { lang: Lang; slug: string; eyebrowColor?: string; linkBelow?: boolean }) {
  const p = getPillar(slug)!;
  const gu = lang === "gu";
  const link = (
    <Link href={`/${lang}/pillars/${p.slug}`} style={{ fontWeight: 700, color: eyebrowColor ?? p.colorText }}>
      {gu ? `${tr(p.short, lang)}નાં બધાં ક્ષેત્રો જુઓ →` : `All ${tr(p.short, lang).toLowerCase()} sectors →`}
    </Link>
  );
  return (
    <div className="row-between">
      <div className="stack" style={{ maxWidth: 680 }}>
        <span className="eyebrow" style={{ color: eyebrowColor ?? p.colorText }}>{gu ? "સ્તંભ" : "Pillar"} {p.number}</span>
        <h2 className="h2">{tr(p.title, lang)}</h2>
        <p className="lead">{tr(p.tagline, lang)}</p>
        {linkBelow && link}
      </div>
      {!linkBelow && link}
    </div>
  );
}

export function GsdpChart({ lang }: { lang: Lang }) {
  const max = Math.max(...gsdp.map((g) => g.value));
  const gu = lang === "gu";
  return (
    <figure className="card" style={{ margin: 0, padding: 28, display: "flex", flexDirection: "column", gap: 18, background: "var(--cream)" }}>
      <figcaption className="row-between" style={{ alignItems: "center" }}>
        <b className="h3">{gu ? "GSDP, ₹ લાખ કરોડ" : "GSDP, ₹ lakh crore"}</b>
        <span className="src">{gu ? "* FY26–27: સુધારેલા અંદાજ" : "* FY26–27: revised estimates"}</span>
      </figcaption>
      <div className="vbars" role="img" aria-label={gsdp.map((g) => `${g.year}: ${g.value}`).join(", ")}>
        {gsdp.map((g, i) => (
          <div key={g.year} className="vbar">
            <b style={{ fontSize: 18 }}>{g.value.toFixed(1)}</b>
            <div className={`b${g.projected ? " proj" : ""}${i === 0 ? " first" : ""}`} style={{ height: `${(g.value / max) * 100}%` }} />
            <span>{g.year}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function BudgetBars({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const max = Math.max(...budgetGrowth.map((b) => b.pct));
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "flex-start" }}>
      <div className="stack" style={{ flex: "1 1 300px" }}>
        <b className="h3" style={{ fontSize: 24 }}>{gu ? "મોટું બજેટ, મોટી પ્રાથમિકતાઓ" : "A bigger budget, clear priorities"}</b>
        <span className="muted">{gu ? "રાજ્ય બજેટ ₹2.44 થી ₹4.08 લાખ કરોડ. 2026-27 નું બજેટ કોઈ નવા કરવેરા વિના ₹4 લાખ કરોડથી વધુનું ગુજરાતનું પ્રથમ બજેટ છે." : "The state budget grew from ₹2.44 to ₹4.08 lakh crore. 2026-27 is Gujarat's first budget above ₹4 lakh crore, with no new taxes."}</span>
        <span className="src">{gu ? "વિભાગવાર ફાળવણીમાં વૃદ્ધિ, FY23 → FY27 (બજેટ અંદાજ)" : "Growth in departmental allocation, FY23 → FY27 (budget estimates)"}</span>
      </div>
      <div className="hbars" style={{ flex: "999 1 520px", minWidth: 0 }}>
        {budgetGrowth.map((b) => (
          <div key={b.label.en} className="hrow">
            <span className="hl">{tr(b.label, lang)} <span className="small muted">· {b.amount}</span></span>
            <div className="hb"><div className="hbar" style={{ width: `${(b.pct / max) * 100}%` }} /></div>
            <b className="hv">+{b.pct}%</b>
          </div>
        ))}
        <div className="hrow">
          <span className="hl" style={{ fontWeight: 700 }}>{gu ? "કુલ રાજ્ય બજેટ" : "Total state budget"}</span>
          <div className="hb"><div className="hbar" style={{ width: `${(67 / max) * 100}%`, background: "var(--ink)" }} /></div>
          <b className="hv">+67%</b>
        </div>
      </div>
    </div>
  );
}

export function GrowthSection({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const tiles = [
    [gu ? "સ્ટાર્ટઅપ્સ" : "Startups", "+349%", "5,444 → 19,000+"],
    [gu ? "MSMEs (ઉદ્યમ)" : "MSMEs (Udyam)", "+265%", gu ? "11.3 લાખ → 30 લાખ+" : "11.3 lakh → 30 lakh+"],
    [gu ? "ગિફ્ટ IFSC" : "GIFT IFSC", "+292%", "USD 38 bn → 111 bn"],
    [gu ? "ઔદ્યોગિક ઉત્પાદન" : "Industrial output", "+129%", gu ? "મૂલ્યવર્ધન: દર વર્ષે રાજ્યોમાં સૌથી વધુ" : "Value-added growth: highest of all states each year"],
  ];
  return (
    <section id="growth" className="section has-art" style={{ background: "var(--card)", borderTop: "6px solid var(--saffron)" }}>
      <Paint src="/images/craft/atal-bridge.webp" w={1200} h={600} />
      <Image src="/images/craft/dupatta.webp" width={1200} height={800} alt="" aria-hidden sizes="380px" className="dupatta" />
      <div className="wrap stack-lg" style={{ gap: 48 }}>
        <PillarHead lang={lang} slug="growth" linkBelow />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 32 }}>
          <div style={{ flex: "1 1 460px", minWidth: 0 }}><GsdpChart lang={lang} /></div>
          <div className="grid" style={{ flex: "1 1 420px", minWidth: 0, gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14 }}>
            {tiles.map(([l, n, s]) => (
              <div key={l} className="dark-tile"><span>{l}</span><span className="num">{n}</span><span>{s}</span></div>
            ))}
          </div>
        </div>
        <BudgetBars lang={lang} />
      </div>
    </section>
  );
}

export function WelfareSection({ lang }: { lang: Lang }) {
  const p = getPillar("welfare")!;
  return (
    <section id="welfare" className="section has-art with-warli" style={{ background: "var(--sand)", borderTop: "6px solid var(--terracotta)" }}>
      <div className="wrap stack-lg">
        <PillarHead lang={lang} slug="welfare" />
        <GroupCards lang={lang} groups={p.groups} />
      </div>
      <div className="warli-strip" role="img" aria-label={lang === "gu" ? "વારલી ચિત્ર: ખેતી, નળથી પાણી, શાળા, સૌર ઊર્જા, દૂધ મંડળી અને ગરબો" : "Warli painting: farming, tap water, school, solar power, milk co-operative and a dance circle"} />
    </section>
  );
}

export function GroupCards({ lang, groups }: { lang: Lang; groups: NonNullable<ReturnType<typeof getPillar>>["groups"] }) {
  return (
    <div className="grid cols-auto-300">
      {groups.map((g) => (
        <div key={g.title.en} className="card" style={{ padding: "28px 26px", display: "flex", flexDirection: "column", gap: 14 }}>
          <span className="h3" style={{ color: g.tone }}>{tr(g.title, lang)}</span>
          <span className="num" style={{ fontSize: 44, lineHeight: 1.05 }}>{tr(g.big, lang)}</span>
          <span>{tr(g.bigLabel, lang)}</span>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 15, lineHeight: 1.7 }} className="muted">
            {g.points.map((pt) => <li key={pt.en}>{tr(pt, lang)}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function FutureSection({ lang }: { lang: Lang }) {
  const p = getPillar("future")!;
  const gu = lang === "gu";
  return (
    <section id="future" style={{ background: "var(--card)", borderTop: "6px solid var(--green)" }}>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 480px", minHeight: 520, position: "relative" }}>
          <Image src="/images/school.jpg" alt="Curious girl students in a village government school" fill sizes="(max-width: 960px) 100vw, 50vw" style={{ objectFit: "cover" }} />
        </div>
        <div style={{ flex: "1 1 520px", padding: "80px 48px", display: "flex", flexDirection: "column", gap: 20, justifyContent: "center" }}>
          <span className="eyebrow" style={{ color: "var(--green)" }}>{gu ? "સ્તંભ" : "Pillar"} 03</span>
          <h2 className="h2">{tr(p.title, lang)}</h2>
          <p className="lead">{tr(p.tagline, lang)}</p>
          <div className="grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14 }}>
            {p.heroStats.map((s) => (
              <div key={s.label.en} style={{ background: "#e4eee6", borderRadius: 16, padding: 18 }}>
                <span className="num" style={{ fontSize: 30, display: "block", lineHeight: 1.15 }}>{tr(s.value, lang)}</span>
                <span style={{ fontSize: 14 }}>{tr(s.label, lang)}</span>
              </div>
            ))}
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 15, lineHeight: 1.7 }} className="muted">
            <li>{gu ? "કૌશલ્યા – ધ સ્કિલ યુનિવર્સિટીની સ્થાપના" : "Kaushalya – The Skill University set up"}</li>
            <li>{gu ? "શાળાના વિદ્યાર્થીઓને ડિજિટલ હેલ્થ કાર્ડ આપનારું દેશનું એકમાત્ર રાજ્ય" : "The only state giving school students digital health cards"}</li>
            <li>{gu ? "નમો લક્ષ્મી અને નમો સરસ્વતી વિજ્ઞાન સાધના યોજનાઓ" : "Namo Lakshmi and Namo Saraswati Vigyan Sadhana schemes"}</li>
          </ul>
          <Link href={`/${lang}/pillars/future`} style={{ fontWeight: 700, color: "var(--green)" }}>{gu ? "શિક્ષણ, યુવા અને વન-પર્યાવરણ ક્ષેત્રો જુઓ →" : "Education, youth and environment sectors →"}</Link>
        </div>
      </div>
    </section>
  );
}

export function GovernanceSection({ lang }: { lang: Lang }) {
  const p = getPillar("governance")!;
  return (
    <section id="governance" className="section maroon weave">
      <div className="wrap stack-lg">
        <PillarHead lang={lang} slug="governance" eyebrowColor="#ffd08a" />
        <div className="grid cols-auto-220">
          {p.heroStats.map((s) => (
            <div key={s.label.en} className="glass">
              <span className="num" style={{ fontSize: 38, color: "#ffd08a", lineHeight: 1.1 }}>{tr(s.value, lang)}</span>
              <span>{tr(s.label, lang)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Heritage({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const items: [string, string, string, string][] = [
    ["/images/ranikivav.jpg", "Rani ki Vav stepwell, Patan", gu ? "રાણકી વાવ, પાટણ · યુનેસ્કો વિશ્વ વારસો" : "Rani ki Vav, Patan · UNESCO World Heritage", "patan"],
    ["/images/lion.jpg", "Asiatic lion in Gir", gu ? "ગીર · એશિયાઈ સિંહનું એકમાત્ર ઘર" : "Gir · the only home of the Asiatic lion", "gir-somnath"],
    ["/images/adalaj.jpg", "Adalaj stepwell", gu ? "અડાલજની વાવ" : "Adalaj stepwell", "gandhinagar"],
    ["/images/kites.jpg", "Kites during Uttarayan", gu ? "ઉત્તરાયણ, પતંગોત્સવ" : "Uttarayan kite festival", "ahmedabad"],
    ["/images/rann.jpg", "Camel on the white Rann of Kutch", gu ? "સફેદ રણ, કચ્છ · રણોત્સવ" : "White Rann, Kutch · Rann Utsav", "kutch"],
    ["/images/sou.jpg", "Statue of Unity", gu ? "સ્ટેચ્યુ ઓફ યુનિટી, એકતાનગર" : "Statue of Unity, Ekta Nagar", "narmada"],
  ];
  return (
    <section className="section">
      <div className="wrap stack-lg">
        <div className="row-between">
          <div className="stack">
            <span className="eyebrow">{gu ? "વારસો અને વિકાસ" : "Heritage and growth"}</span>
            <h2 className="h2">{gu ? "વારસો અને પ્રવાસન" : "Heritage and tourism"}</h2>
          </div>
          <Link href={`/${lang}/districts`} style={{ fontWeight: 700 }}>{gu ? "જિલ્લા પ્રમાણે જુઓ →" : "Explore by district →"}</Link>
        </div>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gridAutoRows: 280 }}>
          {items.map(([src, alt, label, slug]) => (
            <Link key={src} href={`/${lang}/districts/${slug}`} className="photo-card" style={{ minHeight: 0 }}>
              <Image src={src} alt={alt} fill sizes="(max-width: 700px) 100vw, 400px" />
              <span className="label-chip">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StoryAndProof({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  return (
    <>
      <section id="stories" className="dark" style={{ display: "flex", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 480px", minHeight: 420, position: "relative" }}>
          <Image src="/images/loom.jpg" alt="A weaver working at his loom" fill sizes="(max-width: 960px) 100vw, 50vw" style={{ objectFit: "cover" }} />
        </div>
        <div style={{ flex: "1 1 480px", padding: "64px 48px", display: "flex", flexDirection: "column", gap: 18, justifyContent: "center" }}>
          <span className="eyebrow">{gu ? "આ અઠવાડિયાની વાત · 30 સેકન્ડ" : "Story of the week · 30 seconds"}</span>
          <p className="h3" style={{ fontSize: 30, lineHeight: 1.35 }}>{gu ? "\"[વણકરના પોતાના શબ્દોમાં: યોજના પછી તેમના કામ અને આવકમાં શું બદલાયું]\"" : "\"[In the weaver's own words: what changed in his work and income after the scheme]\""}</p>
          <span className="small muted">{gu ? "[નામ], વણકર · [ગામ], પાટણ જિલ્લો" : "[Name], weaver · [village], Patan district"}</span>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href="#" className="btn" style={{ background: "#fff", color: "var(--ink)" }}>{gu ? "પૂરી વાર્તા વાંચો" : "Read the full story"}</a>
            <a href="#" className="btn btn-ghost-light">{gu ? "તમારી વાત મોકલો" : "Send your story"}</a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 48, alignItems: "center" }}>
          <div className="stack" style={{ flex: "1 1 380px" }}>
            <span className="eyebrow" style={{ color: "var(--green)" }}>{gu ? "અમારું વચન" : "Our promise"}</span>
            <h2 className="h2">{gu ? <>દરેક દાવો,<br />એક પુરાવો</> : <>Every claim,<br />with proof</>}</h2>
            <p className="lead">{gu ? "સાઇટ પરનો દરેક આંકડો સ્ત્રોત, તારીખ અને સ્વતંત્ર પુષ્ટિ સાથે આવે છે. ડાઉનલોડ કરો, તપાસો, શેર કરો." : "Every number on the site comes with its source, date and independent confirmation. Download it, check it, share it."}</p>
          </div>
          <div className="card" style={{ flex: "1 1 440px", overflow: "hidden", boxShadow: "0 20px 40px rgba(42,27,18,.12)" }}>
            <div className="band" style={{ height: 6 }} />
            <div style={{ padding: 26, display: "flex", flexDirection: "column", gap: 16 }}>
              <span className="small muted">{gu ? "રોજગાર · નમૂનાનું શેર કાર્ડ" : "Jobs · sample share card"}</span>
              <b className="h3" style={{ fontSize: 26 }}>{gu ? "બધાં રાજ્યોની તુલનામાં સૌથી ઓછી બેરોજગારી" : "The lowest unemployment of all states"}</b>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 18 }}>
                <span className="muted">2023<br /><span className="num" style={{ fontSize: 26 }}>1.7%</span></span>
                <span className="muted">→</span>
                <span className="muted">2024<br /><span className="num" style={{ fontSize: 26 }}>1.1%</span></span>
                <span className="muted">→</span>
                <span>2025<br /><span className="num" style={{ fontSize: 36, color: "var(--green)" }}>0.9%</span></span>
              </div>
              <div className="grid" style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: 10, fontSize: 13 }}>
                {[[gu ? "સ્ત્રોત" : "Source", "PLFS"], [gu ? "અપડેટ" : "Updated", gu ? "[તારીખ]" : "[date]"], [gu ? "સ્વતંત્ર પુષ્ટિ" : "Verified by", gu ? "[સંસ્થા]" : "[body]"]].map(([a, b]) => (
                  <div key={a} style={{ background: "var(--sand)", borderRadius: 10, padding: "10px 12px" }}><b>{a}</b><br />{b}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Leadership({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  return (
    <section className="section has-art" style={{ background: "var(--card)" }}>
      <Paint src="/images/craft/statue-of-unity.webp" w={1200} h={509} />
      <div className="wrap stack-lg">
        <div className="stack" style={{ maxWidth: 680 }}>
          <span className="eyebrow">{gu ? "નેતૃત્વનો સંદેશ" : "Message from the leadership"}</span>
          <h2 className="h2">{gu ? "વિકાસનું વિઝન" : "The vision for growth"}</h2>
        </div>
        <div className="grid cols-auto-300">
          {leaders.map((l) => (
            <figure key={l.id} className="card" style={{ margin: 0, overflow: "hidden", display: "flex", flexWrap: "wrap", background: "var(--sand)" }}>
              <div style={{ flex: "1 1 200px", minHeight: 280, position: "relative", background: "#e6d8c0", display: "grid", placeItems: "center" }}>
                {l.photo ? (
                  <Image src={l.photo} alt={`${l.role.en}`} fill sizes="(max-width: 700px) 100vw, 300px" style={{ objectFit: "cover", objectPosition: l.focus ?? "center top" }} />
                ) : (
                  <span className="small muted" style={{ padding: 16, textAlign: "center" }}>{gu ? `[${l.role.gu}નો ફોટો]` : `[${l.role.en} photo]`}</span>
                )}
              </div>
              <div style={{ flex: "1.4 1 240px", padding: 26, display: "flex", flexDirection: "column", gap: 12, justifyContent: "center" }}>
                <blockquote style={{ margin: 0, fontFamily: "var(--font-head)", fontWeight: 600, fontSize: 20, lineHeight: 1.45 }}>“{tr(l.quote, lang)}”</blockquote>
                <figcaption className="stack" style={{ gap: 2 }}>
                  <b>{tr(l.name, lang)}</b>
                  <span className="small muted">{tr(l.role, lang)}</span>
                  <span className="src">{tr(l.source, lang)}</span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
