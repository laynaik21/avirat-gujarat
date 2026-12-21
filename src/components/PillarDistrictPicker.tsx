"use client";

import Link from "next/link";
import { useState } from "react";
import { getDistrict, sortedDistricts } from "@/content/districts";
import type { Lang } from "@/lib/i18n";

export default function PillarDistrictPicker({ lang, pillarName }: { lang: Lang; pillarName: string }) {
  const gu = lang === "gu";
  const [slug, setSlug] = useState("surat");
  const d = getDistrict(slug)!;
  return (
    <div style={{ background: "var(--sand)", borderRadius: 24, padding: 36, display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center" }}>
      <div className="stack" style={{ flex: "1 1 300px" }}>
        <span className="eyebrow">{gu ? "મારા જિલ્લામાં" : "In my district"}</span>
        <h2 className="h2" style={{ fontSize: 32 }}>{gu ? `${pillarName}: તમારા જિલ્લામાં` : `${pillarName}: in your district`}</h2>
        <div className="field">
          <label htmlFor="pp-dist">{gu ? "જિલ્લો" : "District"}</label>
          <select id="pp-dist" className="input" value={slug} onChange={(e) => setSlug(e.target.value)}>
            {sortedDistricts(lang).map((x) => <option key={x.slug} value={x.slug}>{x.name[lang]}</option>)}
          </select>
        </div>
      </div>
      <div className="grid" style={{ flex: "2 1 460px", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }} aria-live="polite">
        {[
          ["[000]", gu ? `મુખ્ય આંકડો, ${d.name.gu}` : `Key number, ${d.name.en}`],
          ["[0.0]", gu ? "બીજો આંકડો" : "Second number"],
          ["[00]", gu ? "પ્રોજેક્ટ" : "Projects"],
          [gu ? "[₹0 કરોડ]" : "[₹0 cr]", gu ? "રોકાણ / ખર્ચ" : "Investment / spend"],
        ].map(([v, l]) => (
          <div key={l} className="card" style={{ padding: "16px 18px" }}>
            <span className="num" style={{ fontSize: 26, display: "block" }}>{v}</span>
            <span className="small muted">{l}</span>
          </div>
        ))}
        <Link href={`/${lang}/districts/${slug}`} className="btn btn-dark" style={{ gridColumn: "1 / -1", justifySelf: "start" }}>{gu ? `${d.name.gu}નું પાનું →` : `Open ${d.name.en} →`}</Link>
      </div>
    </div>
  );
}
