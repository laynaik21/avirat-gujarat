import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, isLang } from "@/lib/i18n";
import DeptPassport from "@/components/DeptPassport";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return lang === "en"
    ? { title: "Department passport", description: "Win a stamp for each of 16 Gujarat government departments with a short quiz on how it grew." }
    : { title: "વિભાગ પાસપોર્ટ", description: "ગુજરાત સરકારના 16 વિભાગ: દરેકના વિકાસ પર નાની ક્વિઝ જીતો અને સ્ટેમ્પ મેળવો." };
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
          <h1 className="h1" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>{gu ? "વિભાગ પાસપોર્ટ" : "Department passport"}</h1>
          <p className="hero-sub">{gu ? "16 વિભાગ, 16 સ્ટેમ્પ. દરેક વિભાગના વિકાસ વિશે 3 સવાલ જીતો." : "16 departments, 16 stamps. Win three questions on each department's growth."}</p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap" style={{ maxWidth: 1000 }}><DeptPassport lang={lang} /></div>
      </section>
    </>
  );
}
