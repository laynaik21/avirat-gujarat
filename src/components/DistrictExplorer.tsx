"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import GujaratMap from "./GujaratMap";
import { districtHighlights, getDistrict, sortedDistricts } from "@/content/districts";
import { districtPages } from "@/content/districtPages";
import type { Lang } from "@/lib/i18n";

const regionImage: Record<string, { src: string; alt: string }> = {
  kutch: { src: "/images/rann.jpg", alt: "White Rann of Kutch" },
  saurashtra: { src: "/images/lion.jpg", alt: "Asiatic lion, Gir" },
  north: { src: "/images/ranikivav.jpg", alt: "Rani ki Vav, Patan" },
  central: { src: "/images/adalaj.jpg", alt: "Adalaj stepwell" },
  south: { src: "/images/sou.jpg", alt: "Statue of Unity" },
};

export default function DistrictExplorer({ lang, initial = "kutch" }: { lang: Lang; initial?: string }) {
  const [slug, setSlug] = useState(initial);
  const gu = lang === "gu";
  const dist = getDistrict(slug)!;
  const detail = districtPages[slug];
  const img = detail ? { src: detail.heroImage, alt: detail.heroAlt } : regionImage[dist.region];
  const chips = Object.entries(districtHighlights).slice(0, 4);
  return (
    <div className="stack-lg">
      <div className="row-between">
        <div className="stack" style={{ maxWidth: 640 }}>
          <span className="eyebrow">{gu ? "જિલ્લા પ્રમાણે" : "District by district"}</span>
          <h2 className="h2">{gu ? "મારા જિલ્લામાં શું બદલાયું?" : "What changed in my district?"}</h2>
          <p className="lead">{gu ? "નકશા પર તમારો જિલ્લો પસંદ કરો: મુખ્ય પ્રોજેક્ટ, આંકડા અને લોકોની વાતો." : "Pick your district on the map: key projects, numbers and people's stories."}</p>
        </div>
        <div className="field" style={{ flex: "0 1 300px" }}>
          <label htmlFor="district-pick">{gu ? "અથવા જિલ્લો શોધો" : "Or find your district"}</label>
          <select id="district-pick" className="input" value={slug} onChange={(e) => setSlug(e.target.value)}>
            {sortedDistricts(lang).map((x) => (
              <option key={x.slug} value={x.slug}>{x.name[lang]}</option>
            ))}
          </select>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "stretch" }}>
        <div className="card" style={{ flex: "1.5 1 520px", minWidth: 0, padding: 24, display: "flex", flexDirection: "column", gap: 14 }}>
          <GujaratMap lang={lang} selected={slug} onSelect={setSlug} label={gu ? "ગુજરાતના 33 જિલ્લાનો નકશો" : "Map of Gujarat's 33 districts"} />
          <div className="row-between" style={{ alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {chips.map(([s, t]) => (
                <button key={s} type="button" className="chip" style={{ border: 0, cursor: "pointer" }} onClick={() => setSlug(s)}>
                  {getDistrict(s)?.name[lang]} · {t[lang]}
                </button>
              ))}
            </div>
            <span className="src">{gu ? "33 જિલ્લા · ઉપર માઉસ લઈ જાઓ, ક્લિક કરી ખોલો" : "33 districts · hover, then click to open"}</span>
          </div>
        </div>
        <div className="card" style={{ flex: "1 1 340px", minWidth: 0, overflow: "hidden", display: "flex", flexDirection: "column" }} aria-live="polite">
          <div style={{ position: "relative", height: 200 }}>
            <Image src={img.src} alt={img.alt} fill sizes="(max-width: 900px) 100vw, 480px" style={{ objectFit: "cover" }} />
            <span className="badge" style={{ position: "absolute", left: 16, top: 16, background: "var(--terracotta)", color: "#fff" }}>{gu ? "પસંદ કરેલ જિલ્લો" : "Selected district"}</span>
          </div>
          <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
            <div className="row-between" style={{ alignItems: "baseline" }}>
              <span className="h2" style={{ fontSize: 36 }}>{dist.name[lang]}</span>
              <span className="small muted">{gu ? "મથક" : "HQ"}: {dist.hq[lang]}</span>
            </div>
            {districtHighlights[slug] && <span className="chip" style={{ alignSelf: "flex-start" }}>{districtHighlights[slug][lang]}</span>}
            <div className="grid" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }}>
              {[
                [gu ? "પૂર્ણ પ્રોજેક્ટ" : "Projects done", "[000]"],
                [gu ? "જિલ્લામાં રોકાણ" : "Investment", gu ? "[₹ કરોડ]" : "[₹ cr]"],
                [gu ? "સંકલ્પ લીધો" : "Pledges", "[0,000]"],
              ].map(([l, v]) => (
                <div key={l} style={{ background: "var(--sand)", borderRadius: 12, padding: "12px 14px" }}>
                  <span className="num" style={{ fontSize: 20, display: "block" }}>{v}</span>
                  <span style={{ fontSize: 13 }} className="muted">{l}</span>
                </div>
              ))}
            </div>
            <Link href={`/${lang}/districts/${slug}`} className="btn btn-dark" style={{ alignSelf: "flex-start", marginTop: "auto" }}>
              {gu ? `${dist.name.gu}નું પૂરું પાનું →` : `Open ${dist.name.en} →`}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
