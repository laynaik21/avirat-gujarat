import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, isLang } from "@/lib/i18n";
import GuessGame from "@/components/GuessGame";
import MatchGame from "@/components/MatchGame";
import ThenOrNow from "@/components/ThenOrNow";
import OrderGame from "@/components/OrderGame";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "en" ? "Play: Gujarat's growth, with fun" : "રમો: ગુજરાતનો વિકાસ, ગમ્મત સાથે" };
}

export default async function PlayPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const gu = lang === "gu";
  const more = [
    { href: `/${lang}/play/passport`, icon: "🛂", title: gu ? "વિભાગ પાસપોર્ટ" : "Department passport", text: gu ? "16 વિભાગની ક્વિઝ, 16 સ્ટેમ્પ" : "16 department quizzes, 16 stamps" },
    { href: `/${lang}/play/bingo`, icon: "🎯", title: gu ? "વિકાસ બિંગો" : "Development bingo", text: gu ? "તમે વાપરેલી કે જોયેલી 25 યોજનાઓ અને પ્રોજેક્ટ" : "25 schemes and projects you've used or seen" },
    { href: `/${lang}/play/budget`, icon: "💰", title: gu ? "તમે નાણામંત્રી" : "Be the finance minister", text: gu ? "બજેટ વહેંચો, સરકારના બજેટ સાથે સરખાવો" : "Split the budget, compare with the government's" },
  ];
  return (
    <>
      <section className="section-tight mela">
        <div className="mela-canopy" aria-hidden="true" />
        <div className="mela-glow" aria-hidden="true" />
        <div className="wrap stack" style={{ gap: 14 }}>
          <span className="eyebrow" style={{ color: "var(--gold-soft)" }}>{gu ? "ગમ્મત સાથે ગુજરાત" : "Gujarat, with fun"}</span>
          <h1 className="h1" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>{gu ? "રમો, જાણો, શેર કરો" : "Play, learn, share"}</h1>
          <p className="hero-sub">{gu ? "ગુજરાતના વિકાસ પરની રમતો, દરેક જવાબ સરકારી આંકડા પરથી. કોઈ નોંધણી વગર રમો; નામ સાથે શેર કરવું હોય ત્યારે જ 30 સેકન્ડની નોંધણી." : "Games on Gujarat's growth, every answer from government figures. Play without signing up; a 30-second sign-up only when you share with your name."}</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href="#guess" className="chip chip-dark">{gu ? "અંદાજ લગાવો" : "Guess the number"}</a>
            <a href="#thennow" className="chip chip-dark">{gu ? "ત્યારે કે આજે?" : "Then or now?"}</a>
            <a href="#order" className="chip chip-dark">{gu ? "ક્રમમાં ગોઠવો" : "Put it in order"}</a>
            <a href="#match" className="chip chip-dark">{gu ? "પ્રોજેક્ટ ક્યાં?" : "Which project is where?"}</a>
            <a href={`/${lang}/play/passport`} className="chip chip-dark">{gu ? "વિભાગ પાસપોર્ટ" : "Department passport"}</a>
            <a href={`/${lang}/play/bingo`} className="chip chip-dark">{gu ? "વિકાસ બિંગો" : "Development bingo"}</a>
            <a href={`/${lang}/play/budget`} className="chip chip-dark">{gu ? "તમે નાણામંત્રી" : "Be the finance minister"}</a>
          </div>
        </div>
      </section>
      <section id="guess" className="section-tight">
        <div className="wrap"><GuessGame lang={lang} /></div>
      </section>
      <section id="thennow" className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap game-pair">
          <ThenOrNow lang={lang} />
          <div id="order"><OrderGame lang={lang} /></div>
        </div>
      </section>
      <section id="match" className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap"><MatchGame lang={lang} /></div>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap stack">
          <h2 className="h3">{gu ? "વધુ રમતો" : "More games"}</h2>
          <div className="game-links">
            {more.map((g) => (
              <Link key={g.href} href={g.href} className="game-link">
                <span className="game-link-icon" aria-hidden="true">{g.icon}</span>
                <b>{g.title}</b>
                <span className="small muted">{g.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
