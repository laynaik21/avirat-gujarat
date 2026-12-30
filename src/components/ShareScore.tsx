"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { getDistrict } from "@/content/districts";
import { getProfile, refCode, submit, useProfile, type Profile } from "@/lib/profile";
import { drawShareCard } from "@/lib/shareCard";
import RegisterSheet from "./RegisterSheet";
import ShareModal from "./ShareModal";

type Game = "thennow" | "order" | "passport";

/**
 * "Share with my name" for a game score. Playing never needs sign-up; the name, mobile (OTP)
 * and district are asked only here, once, and then remembered.
 */
export default function ShareScore({
  lang,
  game,
  eyebrow,
  headline,
  big,
  bigLabel,
  text,
  path,
  data,
  disabled,
}: {
  lang: Lang;
  game: Game;
  eyebrow: string;
  headline: string;
  big: string;
  bigLabel: string;
  text: string;
  path: string;
  data: Record<string, unknown>;
  disabled?: boolean;
}) {
  const gu = lang === "gu";
  const profile = useProfile();
  const [sheet, setSheet] = useState(false);
  const [blob, setBlob] = useState<Blob | null>(null);
  const linkFor = (p: Profile) => `${window.location.origin}/${lang}${path}?ref=${refCode(p)}`;

  async function make(p: Profile) {
    await submit(game, p, { lang, data });
    const b = await drawShareCard({
      eyebrow,
      headline,
      big,
      bigLabel,
      name: p.name,
      district: getDistrict(p.district)?.name[lang] ?? "",
      cta: gu ? "તમે પણ અહીં રમો" : "Can you beat me? Play at",
      url: linkFor(p).replace(/^https?:\/\//, ""),
    });
    setBlob(b);
  }

  async function onShare() {
    const p = profile ?? getProfile();
    if (!p) return setSheet(true);
    await make(p);
  }

  return (
    <>
      <button type="button" className="btn btn-red" disabled={disabled} onClick={onShare}>
        {gu ? "મારા નામ સાથે શેર કરો" : "Share with my name"}
      </button>
      {sheet && (
        <RegisterSheet
          lang={lang}
          submitType="register"
          title={gu ? "તમારું નામ ઉમેરી શેર કરો" : "Add your name and share"}
          subtitle={gu ? "30 સેકન્ડ: નામ, મોબાઇલ (OTP), જિલ્લો. પછી ક્યારેય ફરી નહીં પૂછીએ." : "30 seconds: name, mobile (OTP), district. We won't ask again."}
          onDone={async (p) => {
            setSheet(false);
            await make(p);
          }}
          onClose={() => setSheet(false)}
        >
          <div style={{ background: "var(--ink)", color: "#fff", borderRadius: 14, padding: 16, display: "flex", gap: 14, alignItems: "center" }}>
            <span className="num" style={{ fontSize: 40, color: "var(--saffron)" }}>{big}</span>
            <span className="small" style={{ color: "var(--on-dark)" }}>{bigLabel}</span>
          </div>
        </RegisterSheet>
      )}
      {blob && profile && <ShareModal lang={lang} blob={blob} text={text} link={linkFor(profile)} onClose={() => setBlob(null)} />}
    </>
  );
}
