import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, isLang } from "@/lib/i18n";
import BingoGame from "@/components/BingoGame";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return lang === "en"
    ? { title: "Development bingo", description: "Tick the Gujarat schemes and projects you have used or seen, and share your card." }
    : { title: "વિકાસ બિંગો", description: "તમે વાપરેલી કે જોયેલી ગુજરાતની યોજનાઓ અને પ્રોજેક્ટ પર ટિક કરો અને શેર કરો." };
}

export default async function BingoPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const gu = lang === "gu";
  return (
    <>
      <section className="section-tight" style={{ background: "var(--ink)", color: "#fff" }}>
        <div className="wrap stack" style={{ gap: 12 }}>
          <a href={`/${lang}/play`} className="breadcrumb">← {gu ? "ગમ્મત સાથે ગુજરાત" : "Gujarat, with fun"}</a>
          <h1 className="h1" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>{gu ? "વિકાસ બિંગો" : "Development bingo"}</h1>
          <p className="hero-sub">{gu ? "25 યોજનાઓ અને પ્રોજેક્ટ. તમે કેટલાં વાપર્યાં કે જોયાં? ટિક કરો અને મિત્રોને પૂછો." : "25 schemes and projects. How many have you used or seen? Tick them and ask your friends."}</p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap" style={{ maxWidth: 900 }}><BingoGame lang={lang} /></div>
      </section>
    </>
  );
}
