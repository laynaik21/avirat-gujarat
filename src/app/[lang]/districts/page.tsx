import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, isLang } from "@/lib/i18n";
import DistrictExplorer from "@/components/DistrictExplorer";
import { sortedDistricts, type Region } from "@/content/districts";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "en" ? "Districts" : "જિલ્લા" };
}

const regions: { id: Region; gu: string; en: string }[] = [
  { id: "kutch", gu: "કચ્છ", en: "Kutch" },
  { id: "north", gu: "ઉત્તર ગુજરાત", en: "North Gujarat" },
  { id: "saurashtra", gu: "સૌરાષ્ટ્ર", en: "Saurashtra" },
  { id: "central", gu: "મધ્ય ગુજરાત", en: "Central Gujarat" },
  { id: "south", gu: "દક્ષિણ ગુજરાત", en: "South Gujarat" },
];

export default async function DistrictsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const all = sortedDistricts(lang);
  return (
    <>
      <section className="section-tight"><div className="wrap"><DistrictExplorer lang={lang} /></div></section>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap stack-lg">
          {regions.map((r) => (
            <div key={r.id} className="stack">
              <h2 className="h3">{r[lang]}</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {all.filter((d) => d.region === r.id).map((d) => (
                  <Link key={d.slug} href={`/${lang}/districts/${d.slug}`} className="chip" style={{ background: "var(--card)", border: "1.5px solid var(--line-2)" }}>{d.name[lang]} →</Link>
                ))}
              </div>
            </div>
          ))}
          <p className="small muted" style={{ margin: 0 }}>{lang === "gu" ? "નોંધ: 2025માં બનેલો વાવ-થરાદ જિલ્લો નવી સીમાઓ સાથે ઉમેરાશે." : "Note: Vav-Tharad district (formed 2025) will be added with updated boundaries."}</p>
        </div>
      </section>
    </>
  );
}
