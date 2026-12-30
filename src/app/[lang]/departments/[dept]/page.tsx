import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, isLang } from "@/lib/i18n";
import { DEPARTMENTS, getDepartment } from "@/content/departments";
import { DEPT_NAMES } from "@/content/deptNames";
import { MILESTONES } from "@/content/timeMachine";
import DeptGrowth from "@/components/DeptGrowth";
import SourceLinks from "@/components/SourceLinks";
import { STORIES, STORY_TYPES } from "@/content/stories";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => DEPARTMENTS.map((d) => ({ lang, dept: d.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; dept: string }> }): Promise<Metadata> {
  const { lang, dept } = await params;
  const d = getDepartment(dept);
  if (!d || !isLang(lang)) return {};
  return { title: DEPT_NAMES[d.slug].short[lang], description: d.intro[lang] };
}

const ERAS = [
  { from: 2001, to: 2010, label: { gu: "2001–2011 · પાયો", en: "2001–2011 · Foundations" } },
  { from: 2011, to: 2015, label: { gu: "2011–2016 · વિસ્તાર", en: "2011–2016 · Scale" } },
  { from: 2016, to: 2020, label: { gu: "2016–2021 · પહોંચ", en: "2016–2021 · Reach" } },
  { from: 2021, to: 2026, label: { gu: "2021–2026 · નવું અર્થતંત્ર", en: "2021–2026 · New economy" } },
];

export default async function DepartmentPage({ params }: { params: Promise<{ lang: string; dept: string }> }) {
  const { lang, dept } = await params;
  const d = getDepartment(dept);
  if (!d || !isLang(lang)) notFound();
  const gu = lang === "gu";
  const name = DEPT_NAMES[d.slug];
  const milestones = MILESTONES.filter((m) => m.dept === d.slug);
  const stories = STORIES.filter((st) => st.depts.includes(d.slug));
  const idx = DEPARTMENTS.findIndex((x) => x.slug === d.slug);
  const prev = DEPARTMENTS[(idx - 1 + DEPARTMENTS.length) % DEPARTMENTS.length];
  const next = DEPARTMENTS[(idx + 1) % DEPARTMENTS.length];
  let block = 0;
  const num = () => String(++block).padStart(2, "0");

  return (
    <div className="dept" style={{ ["--dc" as string]: d.color }}>
      <section className="dept-hero">
        <div className="wrap stack">
          <nav aria-label="Breadcrumb" className="dept-crumb">
            <Link href={`/${lang}`}>{gu ? "હોમ" : "Home"}</Link> › <Link href={`/${lang}/departments`}>{gu ? "વિભાગો" : "Departments"}</Link> › {name.short[lang]}
          </nav>
          <h1 className="h1 dept-title">{name.short[lang]}</h1>
          <p className="dept-official">{name.official[lang]}</p>
          <p className="hero-sub">{d.intro[lang]}</p>
        </div>
      </section>

      {d.headline ? (
        <section className="section-tight">
          <div className="wrap">
            <div className="dept-headline">
              <span className="dept-step">{num()} · {gu ? "મુખ્ય આંકડો" : "The headline figure"}</span>
              <p className="dept-hl-fig">
                <span className="num">{d.headline.figure[lang]}</span> <span className="dept-hl-unit">{d.headline.unit[lang]}</span>
              </p>
              <p className="dept-hl-label">{d.headline.label[lang]}</p>
              {d.headline.note ? <p className="tm-note">{d.headline.note[lang]}</p> : null}
              <SourceLinks lang={lang} items={d.headline.sources} />
            </div>
          </div>
        </section>
      ) : null}

      {d.indicators.length ? (
        <section className="section-tight">
          <div className="wrap stack-lg">
            <div className="stack">
              <span className="dept-step">{num()} · {gu ? "વર્ષોવર્ષ વિકાસ" : "Growth over the years"}</span>
              <h2 className="h2">{gu ? "2001 થી આજ સુધીના આંકડા" : "The figures, 2001 to today"}</h2>
              <p className="lead">
                {gu
                  ? "દરેક પટ્ટી એક સત્તાવાર આંકડો છે. વચ્ચેનાં વર્ષો અંદાજથી ભર્યાં નથી. સમયગાળો બદલીને જુઓ કે કેટલો ફેરફાર થયો."
                  : "Each bar is one official figure; the years in between are not filled in by estimate. Switch the time span to see how much changed."}
              </p>
            </div>
            <DeptGrowth lang={lang} indicators={d.indicators} color={d.color} />
          </div>
        </section>
      ) : null}

      {d.schemes.length ? (
        <section className="section-tight">
          <div className="wrap stack-lg">
            <div className="stack">
              <span className="dept-step">{num()} · {gu ? "યોજનાઓ અને લાભ" : "Schemes and benefits"}</span>
              <h2 className="h2">{gu ? "કોના માટે, શું મળે, કેટલાને મળ્યું" : "Who it is for, what they get, how many got it"}</h2>
            </div>
            <div className="scheme-grid">
              {d.schemes.map((s) => (
                <article key={s.name.en} className="scheme-card">
                  <div className="scheme-top">
                    <span className="scheme-kind">{s.kind[lang]}</span>
                    {s.since ? <span className="scheme-since">{gu ? "શરૂ: " : "Since "}{s.since[lang]}</span> : null}
                  </div>
                  <h3 className="h3">{s.name[lang]}</h3>
                  <dl className="scheme-dl">
                    <dt>{gu ? "કોના માટે" : "For"}</dt>
                    <dd>{s.who[lang]}</dd>
                    <dt>{gu ? "શું મળે" : "What they get"}</dt>
                    <dd>{s.what[lang]}</dd>
                    {s.reach ? (
                      <>
                        <dt>{gu ? "પહોંચ" : "Reach"}</dt>
                        <dd>
                          <b>{s.reach[lang]}</b>
                          {s.asOf ? <span className="muted"> ({s.asOf})</span> : null}
                        </dd>
                      </>
                    ) : null}
                  </dl>
                  {s.note ? <p className="tm-note">{s.note[lang]}</p> : null}
                  <SourceLinks lang={lang} items={[{ src: s.src, ref: s.ref }]} />
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {milestones.length ? (
        <section className="section-tight">
          <div className="wrap stack-lg">
            <div className="stack">
              <span className="dept-step">{num()} · {gu ? "સીમાચિહ્નો" : "Milestones"}</span>
              <h2 className="h2">{gu ? "યુગ પ્રમાણે શરૂઆતો અને સિદ્ધિઓ" : "Launches and firsts, era by era"}</h2>
            </div>
            <div className="era-list">
              {ERAS.map((era) => {
                const items = milestones.filter((m) => m.year >= era.from && m.year <= era.to);
                if (!items.length) return null;
                return (
                  <div key={era.from} className="era">
                    <h3 className="era-label">{era.label[lang]}</h3>
                    <ol className="era-stitch">
                      {items.map((m) => (
                        <li key={m.title.en}>
                          <span className="tm-when">{m.when[lang]}</span>
                          <p className="tm-title">{m.title[lang]}</p>
                          <SourceLinks lang={lang} items={m.src.map((src) => ({ src }))} />
                        </li>
                      ))}
                    </ol>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-tight">
        <div className="wrap stack-lg">
          <div className="stack">
            <span className="dept-step">{num()} · {gu ? "સફળતાની વાતો" : "Success stories"}</span>
            <h2 className="h2">{gu ? "ઊંડાણમાં: કેસ સ્ટડી અને સંશોધન" : "In depth: case studies and research"}</h2>
          </div>
          <div className="hub-grid">
            {stories.map((st) => (
              <Link key={st.slug} href={`/${lang}/stories/${st.slug}`} className="hub-card">
                <span className="scheme-kind">{STORY_TYPES.find((x) => x.id === st.type)?.name[lang]}</span>
                <b className="hub-title">{st.title[lang]}</b>
                <span className="small muted">{st.summary[lang]}</span>
              </Link>
            ))}
            <div className="hub-card hub-soon">
              <span className="scheme-kind">{gu ? "કેસ સ્ટડી અને સંશોધન" : "Case studies and research"}</span>
              <b className="hub-title">{gu ? "ટૂંક સમયમાં" : "Coming soon"}</b>
              <span className="small muted">
                {gu ? `${name.short.gu} પરની વાતો અને અભ્યાસ અહીં આવશે.` : `Stories and studies on ${name.short.en.toLowerCase()} will appear here.`}
              </span>
              <Link href={`/${lang}/stories?dept=${d.slug}`} className="small">{gu ? "સફળતાની વાતો જુઓ →" : "See success stories →"}</Link>
            </div>
          </div>
          <p className="small muted" style={{ margin: 0 }}>
            {gu ? "જિલ્લાવાર નકશો, જિલ્લાવાર સરકારી આંકડા મળે ત્યારે ઉમેરાશે." : "A district map will be added once district-wise government figures are in."}
          </p>
        </div>
      </section>

      <nav className="section-tight dept-pager" aria-label={gu ? "અન્ય વિભાગો" : "Other departments"}>
        <div className="wrap dept-pager-row">
          <Link href={`/${lang}/departments/${prev.slug}`} className="dept-pager-link">
            <span className="small muted">← {gu ? "પાછલો" : "Previous"}</span>
            <b>{DEPT_NAMES[prev.slug].short[lang]}</b>
          </Link>
          <Link href={`/${lang}/departments`} className="btn btn-ghost">{gu ? "બધા વિભાગો" : "All departments"}</Link>
          <Link href={`/${lang}/departments/${next.slug}`} className="dept-pager-link" style={{ textAlign: "right" }}>
            <span className="small muted">{gu ? "આગળનો" : "Next"} →</span>
            <b>{DEPT_NAMES[next.slug].short[lang]}</b>
          </Link>
        </div>
      </nav>
    </div>
  );
}
