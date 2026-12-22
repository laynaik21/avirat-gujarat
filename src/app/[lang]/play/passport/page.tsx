import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, isLang } from "@/lib/i18n";
import PassportGame from "@/components/PassportGame";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return lang === "en"
    ? { title: "Gujarat Yatra Passport", description: "Earn a stamp for every district of Gujarat you get to know, and share your passport." }
    : { title: "મેં ફરેલું ગુજરાત: બિંગો", description: "ગુજરાતમાં જ્યાં ફર્યા હો ત્યાં ટિક કરો અને શેર કરો કે તમે કેટલું ગુજરાત ફર્યા." };
}

export default async function PassportPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const gu = lang === "gu";
  return (
    <>
      <section className="section-tight" style={{ background: "var(--ink)", color: "#fff" }}>
        <div className="wrap stack" style={{ gap: 12 }}>
          <a href={`/${lang}/play`} className="breadcrumb">← {gu ? "ગમ્મત સાથે ગુજરાત" : "Gujarat, with fun"}</a>
          <h1 className="h1" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>{gu ? "ગુજરાત યાત્રા પાસપોર્ટ" : "Gujarat Yatra Passport"}</h1>
          <p className="hero-sub">{gu ? "34 જિલ્લા, 34 સ્ટેમ્પ. જિલ્લાને ઓળખો, 5 સવાલની ક્વિઝ જીતો અને સ્ટેમ્પ તમારો." : "34 districts, 34 stamps. Get to know a district, win its 5-question quiz and the stamp is yours."}</p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap" style={{ maxWidth: 1000 }}><PassportGame lang={lang} /></div>
      </section>
    </>
  );
}
