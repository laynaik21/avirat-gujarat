import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, isLang } from "@/lib/i18n";
import { STORIES, STORY_TYPES, getStory } from "@/content/stories";
import { DEPT_NAMES } from "@/content/deptNames";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => STORIES.map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const s = getStory(slug);
  if (!s || !isLang(lang)) return {};
  return { title: s.title[lang], description: s.summary[lang] };
}

/** The reading page for one story: title, who published it, the text, a PDF if there is one, and its sources. */
export default async function StoryPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const s = getStory(slug);
  if (!s || !isLang(lang)) notFound();
  const gu = lang === "gu";
  const type = STORY_TYPES.find((t) => t.id === s.type)!;
  return (
    <article className="section">
      <div className="wrap stack-lg" style={{ maxWidth: 820 }}>
        <nav aria-label="Breadcrumb" className="small muted">
          <Link href={`/${lang}`}>{gu ? "હોમ" : "Home"}</Link> › <Link href={`/${lang}/stories`}>{gu ? "સફળતાની વાતો" : "Success stories"}</Link> › {type.name[lang]}
        </nav>
        <div className="stack">
          <span className="scheme-kind" style={{ alignSelf: "flex-start" }}>{type.name[lang]}</span>
          <h1 className="h2">{s.title[lang]}</h1>
          <p className="lead">{s.summary[lang]}</p>
          <span className="small muted">
            {s.publisher[lang]} · {s.published} · {s.depts.map((d) => DEPT_NAMES[d]?.short[lang]).join(", ")}
          </span>
          {s.pdf ? (
            <a className="btn btn-dark" style={{ alignSelf: "flex-start" }} href={s.pdf} target="_blank" rel="noopener noreferrer">
              {gu ? "PDF ડાઉનલોડ કરો" : "Download the PDF"}
            </a>
          ) : null}
        </div>
        <div className="stack story-body">
          {s.body.map((p, i) => (
            <p key={i}>{p[lang]}</p>
          ))}
        </div>
        {s.sources.length ? (
          <div className="stack">
            <h2 className="h3">{gu ? "સ્ત્રોત" : "Sources"}</h2>
            <ul className="small">
              {s.sources.map((src, i) => (
                <li key={i}>{src.url ? <a href={src.url} target="_blank" rel="noopener noreferrer">{src.name[lang]}</a> : src.name[lang]}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}
