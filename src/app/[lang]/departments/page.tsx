import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLang } from "@/lib/i18n";
import { DEPARTMENTS } from "@/content/departments";
import { DEPT_NAMES } from "@/content/deptNames";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const gu = lang === "gu";
  return {
    title: gu ? "વિભાગો" : "Departments",
    description: gu ? "ગુજરાત સરકારના 16 વિભાગો: 2001 થી આજ સુધીના આંકડા, યોજનાઓ અને સીમાચિહ્નો, સ્ત્રોત સાથે." : "Sixteen Gujarat government departments: figures from 2001 to today, schemes and milestones, with sources.",
  };
}

export default async function DepartmentsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const gu = lang === "gu";
  return (
    <section className="section dept-index">
      <div className="wrap stack-lg">
        <div className="stack" style={{ maxWidth: 760 }}>
          <nav aria-label="Breadcrumb" className="small muted">
            <Link href={`/${lang}`}>{gu ? "હોમ" : "Home"}</Link> › {gu ? "વિભાગો" : "Departments"}
          </nav>
          <span className="eyebrow">{gu ? "વિભાગોનો એટલાસ" : "Department atlas"}</span>
          <h1 className="h2">{gu ? "દરેક વિભાગ, 2001 થી આજ સુધી" : "Every department, 2001 to today"}</h1>
          <p className="lead">
            {gu
              ? "16 વિભાગો, દરેક એક જ રીતે: મુખ્ય આંકડો, વર્ષોવર્ષનો વિકાસ, યોજનાઓ અને સીમાચિહ્નો. દરેક આંકડાની સાથે તેનો સરકારી સ્ત્રોત."
              : "Sixteen departments, each told the same way: the headline figure, growth over the years, schemes and milestones. Every figure names its government source."}
          </p>
        </div>
        <div className="dept-cards">
          {DEPARTMENTS.map((d) => {
            const n = DEPT_NAMES[d.slug];
            return (
              <Link key={d.slug} href={`/${lang}/departments/${d.slug}`} className="dept-card" style={{ ["--dc" as string]: d.color }}>
                <span className="dept-card-name">{n.short[lang]}</span>
                <span className="dept-card-official">{n.official[lang]}</span>
                {d.headline ? (
                  <span className="dept-card-fig">
                    <b className="num">{d.headline.figure[lang]}</b> <span>{d.headline.unit[lang]}</span>
                  </span>
                ) : (
                  <span className="dept-card-fig muted">{gu ? "યોજનાઓ અને સીમાચિહ્નો" : "Schemes and milestones"}</span>
                )}
                <span className="dept-card-go" aria-hidden="true">→</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
