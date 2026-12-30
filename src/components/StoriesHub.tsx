"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { DEPARTMENTS } from "@/content/departments";
import { DEPT_NAMES } from "@/content/deptNames";
import { ERA_FILTERS, STORIES, STORY_TYPES } from "@/content/stories";

/** Filter the stories by department, era and type. A department can be preset with ?dept= in the address. */
export default function StoriesHub({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const [dept, setDept] = useState("");
  const [era, setEra] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    const d = new URLSearchParams(window.location.search).get("dept");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the preset once, after the static page loads
    if (d && DEPT_NAMES[d]) setDept(d);
  }, []);

  const eraRange = ERA_FILTERS.find((e) => e.id === era);
  const list = STORIES.filter(
    (s) => (!dept || s.depts.includes(dept)) && (!type || s.type === type) && (!eraRange || (s.year >= eraRange.from && s.year <= eraRange.to)),
  );
  const soonTypes = STORY_TYPES.filter((t) => !type || t.id === type);

  return (
    <div className="stack-lg">
      <div className="hub-filters" role="group" aria-label={gu ? "ફિલ્ટર" : "Filters"}>
        <label className="field">
          <span>{gu ? "વિભાગ" : "Department"}</span>
          <select className="input" value={dept} onChange={(e) => setDept(e.target.value)}>
            <option value="">{gu ? "બધા વિભાગ" : "All departments"}</option>
            {DEPARTMENTS.map((d) => (
              <option key={d.slug} value={d.slug}>{DEPT_NAMES[d.slug].short[lang]}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{gu ? "યુગ" : "Era"}</span>
          <select className="input" value={era} onChange={(e) => setEra(e.target.value)}>
            <option value="">{gu ? "બધાં વર્ષ" : "All years"}</option>
            {ERA_FILTERS.map((e) => (
              <option key={e.id} value={e.id}>{e.name[lang]}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{gu ? "પ્રકાર" : "Type"}</span>
          <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">{gu ? "બધા પ્રકાર" : "All types"}</option>
            {STORY_TYPES.map((t) => (
              <option key={t.id} value={t.id}>{t.name[lang]}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="hub-grid">
        {list.map((s) => {
          const t = STORY_TYPES.find((x) => x.id === s.type)!;
          return (
            <Link key={s.slug} href={`/${lang}/stories/${s.slug}`} className="hub-card">
              <span className="scheme-kind">{t.name[lang]}</span>
              <b className="hub-title">{s.title[lang]}</b>
              <span className="small muted">{s.summary[lang]}</span>
              <span className="tm-dept">{s.depts.map((d) => DEPT_NAMES[d]?.short[lang]).join(" · ")} · {s.publisher[lang]}</span>
            </Link>
          );
        })}
        {soonTypes.map((t) => (
          <div key={t.id} className="hub-card hub-soon" aria-label={`${t.name[lang]}: ${gu ? "ટૂંક સમયમાં" : "coming soon"}`}>
            <span className="scheme-kind">{t.name[lang]}</span>
            <b className="hub-title">{gu ? "ટૂંક સમયમાં" : "Coming soon"}</b>
            <span className="small muted">{t.about[lang]}</span>
            {dept ? <span className="tm-dept">{DEPT_NAMES[dept].short[lang]}</span> : null}
          </div>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="small muted" style={{ margin: 0 }}>
          {gu ? "આ પસંદગી માટે હજી કોઈ લેખ નથી. ટીમ લેખો ઉમેરે તેમ અહીં દેખાશે." : "No stories for this choice yet. They will appear here as the team adds them."}
        </p>
      ) : null}
    </div>
  );
}
