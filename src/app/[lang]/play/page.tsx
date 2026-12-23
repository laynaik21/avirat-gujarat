import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, isLang } from "@/lib/i18n";
import GuessGame from "@/components/GuessGame";
import MatchGame from "@/components/MatchGame";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "en" ? "Play: Gujarat, with fun" : "રમો: ગમ્મત સાથે ગુજરાત" };
}

export default async function PlayPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const gu = lang === "gu";
  return (
    <>
      <section className="section-tight mela">
        <div className="mela-canopy" aria-hidden="true" />
        <div className="mela-glow" aria-hidden="true" />
        <div className="wrap stack" style={{ gap: 14 }}>
          <span className="eyebrow" style={{ color: "var(--gold-soft)" }}>{gu ? "ગમ્મત સાથે ગુજરાત" : "Gujarat, with fun"}</span>
          <h1 className="h1" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>{gu ? "રમો, ઓળખો, શેર કરો" : "Play, learn, share"}</h1>
          <p className="hero-sub">{gu ? "કોઈ નોંધણી વગર રમો. પરિણામ તમારા નામ સાથે શેર કરવું હોય ત્યારે જ 30 સેકન્ડની નોંધણી." : "Play without signing up. A 30-second sign-up only when you want to share your result with your name."}</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href="#guess" className="chip chip-dark">{gu ? "અંદાજ લગાવો" : "Guess the number"}</a>
            <a href="#match" className="chip chip-dark">{gu ? "જિલ્લો ઓળખો" : "Match the district"}</a>
            <a href={`/${lang}/play/passport`} className="chip chip-dark">{gu ? "યાત્રા પાસપોર્ટ" : "Yatra passport"}</a>
            <a href={`/${lang}/play/bingo`} className="chip chip-dark">{gu ? "મેં ફરેલું ગુજરાત" : "My Gujarat bingo"}</a>
            <a href={`/${lang}/play/budget`} className="chip chip-dark">{gu ? "તમે નાણામંત્રી" : "Be the finance minister"}</a>
          </div>
        </div>
      </section>
      <section id="guess" className="section-tight">
        <div className="wrap"><GuessGame lang={lang} /></div>
      </section>
      <section id="match" className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap"><MatchGame lang={lang} /></div>
      </section>
    </>
  );
}
