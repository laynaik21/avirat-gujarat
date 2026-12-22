import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, isLang } from "@/lib/i18n";
import BudgetGame from "@/components/BudgetGame";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return lang === "en"
    ? { title: "Be the finance minister", description: "Split Gujarat's ₹4.08 lakh crore budget and see how close you come to the government's." }
    : { title: "તમે નાણામંત્રી", description: "ગુજરાતનું ₹4.08 લાખ કરોડનું બજેટ વહેંચો અને જુઓ સરકારના બજેટ સાથે કેટલું મળે છે." };
}

export default async function BudgetPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const gu = lang === "gu";
  return (
    <>
      <section className="section-tight" style={{ background: "var(--ink)", color: "#fff" }}>
        <div className="wrap stack" style={{ gap: 12 }}>
          <a href={`/${lang}/play`} className="breadcrumb">← {gu ? "ગમ્મત સાથે ગુજરાત" : "Gujarat, with fun"}</a>
          <h1 className="h1" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>{gu ? "તમે નાણામંત્રી" : "Be the finance minister"}</h1>
          <p className="hero-sub">{gu ? "કોઈ નોંધણી વગર રમો. પરિણામ નામ સાથે શેર કરવું હોય ત્યારે જ 30 સેકન્ડની નોંધણી." : "Play without signing up. A 30-second sign-up only when you want to share your result with your name."}</p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap" style={{ maxWidth: 860 }}><BudgetGame lang={lang} /></div>
      </section>
    </>
  );
}
