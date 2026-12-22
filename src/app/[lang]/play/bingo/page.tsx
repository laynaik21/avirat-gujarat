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
    ? { title: "My Gujarat: travel bingo", description: "Tick the places of Gujarat you've been to and share how much of Gujarat you have seen." }
    : { title: "મેં ફરેલું ગુજરાત: બિંગો", description: "ગુજરાતમાં જ્યાં ફર્યા હો ત્યાં ટિક કરો અને શેર કરો કે તમે કેટલું ગુજરાત ફર્યા." };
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
          <h1 className="h1" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>{gu ? "મેં ફરેલું ગુજરાત" : "My Gujarat"}</h1>
          <p className="hero-sub">{gu ? "ગુજરાતની ટોપ 25 જગ્યાઓનું બિંગો. જ્યાં ગયા હો ત્યાં ટિક કરો અને મિત્રોને પૂછો: તમે કેટલું ફર્યા?" : "A bingo of Gujarat's top 25 places. Tick where you've been and ask your friends: how much have you seen?"}</p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap" style={{ maxWidth: 900 }}><BingoGame lang={lang} /></div>
      </section>
    </>
  );
}
