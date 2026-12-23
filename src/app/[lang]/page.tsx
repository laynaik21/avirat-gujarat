import Link from "next/link";
import { notFound } from "next/navigation";
import { isLang } from "@/lib/i18n";
import { FutureSection, GovernanceSection, GrowthSection, Heritage, Leadership, Paint, PillarCards, Pulse, StoryAndProof, WelfareSection } from "@/components/HomeSections";
import SeasonLayer from "@/components/SeasonLayer";
import DistrictExplorer from "@/components/DistrictExplorer";
import GuessGame from "@/components/GuessGame";
import PledgeSection from "@/components/PledgeSection";
import HeroCarousel from "@/components/HeroCarousel";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const gu = lang === "gu";
  return (
    <>
      <SeasonLayer lang={lang} />
      <HeroCarousel lang={lang} />
      <Pulse lang={lang} />
      <Leadership lang={lang} />
      <PillarCards lang={lang} />
      <GrowthSection lang={lang} />
      <WelfareSection lang={lang} />
      <FutureSection lang={lang} />
      <GovernanceSection lang={lang} />
      <section className="section">
        <div className="wrap"><DistrictExplorer lang={lang} /></div>
      </section>
      <section className="section" style={{ background: "var(--sand)" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
          <div className="stack" style={{ flex: "1 1 340px" }}>
            <span className="eyebrow">{gu ? "ગમ્મત સાથે ગુજરાત" : "Gujarat, with fun"}</span>
            <h2 className="h2">{gu ? "અંદાજ લગાવો" : "Guess the number"}</h2>
            <p className="lead">{gu ? "રોજ એક સવાલ, 20 સેકન્ડ. ગુજરાતને તમે કેટલું ઓળખો છો? મિત્રોને પડકાર આપો." : "One question a day, 20 seconds. How well do you know Gujarat? Challenge your friends."}</p>
            <Link href={`/${lang}/play`} style={{ fontWeight: 700 }}>{gu ? "બધા સવાલ રમો →" : "Play all questions →"}</Link>
            <Paint src="/images/craft/rani-ki-vav.webp" w={1200} h={600} className="drift" />
          </div>
          <div style={{ flex: "1.4 1 520px", minWidth: 0 }}><GuessGame lang={lang} compact /></div>
        </div>
      </section>
      <Heritage lang={lang} />
      <StoryAndProof lang={lang} />
      <PledgeSection lang={lang} />
    </>
  );
}
