"use client";

import { useState } from "react";
import { Cluster } from "@/components/Craft";
import type { Lang } from "@/lib/i18n";
import { getDistrict } from "@/content/districts";
import { refCode, useProfile, type Profile } from "@/lib/profile";
import { drawShareCard } from "@/lib/shareCard";
import RegisterSheet from "./RegisterSheet";
import ShareModal from "./ShareModal";

export const pledgeText = {
  gu: "હું ગુજરાતના વિકાસ, સુશાસન અને વારસાને જાણીશ, સાચી માહિતી સ્ત્રોત સાથે ફેલાવીશ અને મારા જિલ્લાના વિકાસમાં ભાગીદાર બનીશ.",
  en: "I will learn about Gujarat's growth, governance and heritage, share true information with its source, and take part in my district's progress.",
};

export default function PledgeSection({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const [sheet, setSheet] = useState(false);
  const [done, setDone] = useState<Profile | null>(null);
  const [card, setCard] = useState<Blob | null>(null);
  const [show, setShow] = useState(false);
  const profile = useProfile();

  async function onDone(p: Profile) {
    setSheet(false);
    setDone(p);
    const blob = await drawShareCard({
      eyebrow: gu ? "સંકલ્પ પત્ર" : "Pledge certificate",
      headline: gu ? "મેં અવિરત ગુજરાતનો સંકલ્પ લીધો" : "I took the Avirat Gujarat pledge",
      big: gu ? "સંકલ્પ" : "Pledged",
      bigLabel: pledgeText[lang],
      name: p.name,
      district: getDistrict(p.district)?.name[lang] ?? "",
      cta: gu ? "તમે પણ અહીં સંકલ્પ લો" : "Take the pledge too at",
      url: `${window.location.host}/${lang}/pledge?ref=${refCode(p)}`,
      accent: "#F2B65A",
    });
    setCard(blob);
    setShow(true);
  }

  return (
    <section id="pledge" className="section has-cluster" style={{ background: "var(--sand)" }}>
      <div className="cluster-wrap"><Cluster /></div>
      <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 48, alignItems: "center" }}>
        <div className="dark-tile" style={{ flex: "1 1 380px", padding: 36, gap: 14, borderRadius: 22 }}>
          <span style={{ fontSize: 15, color: "var(--on-dark-2)" }}>{gu ? "અત્યાર સુધી સંકલ્પ લીધો" : "Pledges so far"}</span>
          <span className="num" style={{ fontSize: 64 }}>[00,000]</span>
          <span style={{ fontSize: 15 }}>{gu ? "ગુજરાતીઓ · [00] જિલ્લામાંથી" : "Gujaratis · from [00] districts"}</span>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
            {["ahmedabad", "surat", "rajkot"].map((s) => (
              <span key={s} className="chip chip-dark">{getDistrict(s)?.name[lang]} [0,000]</span>
            ))}
          </div>
        </div>
        <div className="stack" style={{ flex: "1 1 420px", gap: 16 }}>
          <span className="eyebrow" style={{ color: "var(--terracotta)" }}>{gu ? "સંકલ્પ" : "Pledge"}</span>
          <h2 className="h2">{gu ? "અવિરત ગુજરાતનો સંકલ્પ" : "The Avirat Gujarat pledge"}</h2>
          <blockquote style={{ margin: 0, fontFamily: "var(--font-head)", fontWeight: 600, fontSize: 21, lineHeight: 1.5, borderLeft: "4px solid var(--saffron)", paddingLeft: 18 }}>
            “{pledgeText[lang]}”
          </blockquote>
          {done ? (
            <div className="card pad stack">
              <b className="h3">{gu ? `આભાર, ${done.name}!` : `Thank you, ${done.name}!`}</b>
              <span className="muted">{gu ? "તમારો સંકલ્પ નોંધાયો. તમારું પ્રમાણપત્ર શેર કરો અને મિત્રોને જોડો." : "Your pledge is recorded. Share your certificate and bring friends along."}</span>
              {card && <button className="btn btn-saffron" style={{ alignSelf: "flex-start" }} onClick={() => setShow(true)}>{gu ? "પ્રમાણપત્ર જુઓ" : "View certificate"}</button>}
            </div>
          ) : (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <button className="btn btn-red" onClick={() => setSheet(true)}>{gu ? "સંકલ્પ લો" : "Take the pledge"}</button>
              <a className="btn btn-ghost" href="#">{gu ? "WhatsApp ચેનલમાં જોડાઓ" : "Join the WhatsApp channel"}</a>
            </div>
          )}
          <span className="small muted">{gu ? "નામ, મોબાઇલ, ઇમેઇલ, જિલ્લો અને તાલુકો. નંબર અને ઇમેઇલ ક્યારેય જાહેર નહીં થાય." : "Name, mobile, email, district and taluka. Your number and email are never made public."}</span>
        </div>
      </div>
      {sheet && (
        <RegisterSheet lang={lang} withEmail submitType="pledge" title={gu ? "સંકલ્પ લો" : "Take the pledge"} subtitle={gu ? "મોબાઇલ OTP થી ચકાસણી, પછી તમારું પ્રમાણપત્ર." : "Verify with a mobile OTP, then get your certificate."} onDone={onDone} onClose={() => setSheet(false)} />
      )}
      {show && card && done && profile && (
        <ShareModal
          lang={lang}
          blob={card}
          text={gu ? "મેં અવિરત ગુજરાતનો સંકલ્પ લીધો. તમે પણ જોડાઓ:" : "I took the Avirat Gujarat pledge. Join me:"}
          link={`${window.location.origin}/${lang}/pledge?ref=${refCode(profile)}`}
          onClose={() => setShow(false)}
        />
      )}
    </section>
  );
}
