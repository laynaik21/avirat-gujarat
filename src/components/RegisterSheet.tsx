"use client";

import { useEffect, useRef, useState } from "react";
import { sortedDistricts } from "@/content/districts";
import type { Lang } from "@/lib/i18n";
import { AGE_GROUPS, type Profile, getProfile, saveProfile, submit } from "@/lib/profile";

type Props = {
  lang: Lang;
  title: string;
  subtitle?: string;
  /** pledge needs email and consent; game sharing does not */
  withEmail?: boolean;
  submitType: "register" | "pledge";
  onDone: (p: Profile) => void;
  onClose: () => void;
  children?: React.ReactNode;
};

export default function RegisterSheet({ lang, title, subtitle, withEmail, submitType, onDone, onClose, children }: Props) {
  const gu = lang === "gu";
  const prior = typeof window !== "undefined" ? getProfile() : null;
  const [step, setStep] = useState<"form" | "otp">("form");
  const [name, setName] = useState(prior?.name ?? "");
  const [phone, setPhone] = useState(prior?.phone ?? "");
  const [email, setEmail] = useState(prior?.email ?? "");
  const [district, setDistrict] = useState(prior?.district ?? "");
  const [taluka, setTaluka] = useState(prior?.taluka ?? "");
  const [age, setAge] = useState(prior?.age ?? "");
  const [consent, setConsent] = useState(false);
  const [code, setCode] = useState("");
  const [challenge, setChallenge] = useState("");
  const [demoCode, setDemoCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    firstField.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const msg = {
    phone: gu ? "10 અંકનો સાચો મોબાઇલ નંબર લખો." : "Enter a valid 10-digit mobile number.",
    fields: gu ? "નામ અને જિલ્લો જરૂરી છે." : "Name and district are required.",
    email: gu ? "સાચો ઇમેઇલ લખો." : "Enter a valid email.",
    consent: gu ? "આગળ વધવા સંમતિ જરૂરી છે." : "Please tick the consent box to continue.",
    code: gu ? "OTP ખોટો છે અથવા સમય પૂરો થયો." : "That code is wrong or has expired.",
    net: gu ? "કંઈક ખોટું થયું. ફરી પ્રયાસ કરો." : "Something went wrong. Please try again.",
  };

  async function sendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const digits = phone.replace(/\D/g, "").slice(-10);
    if (!name.trim() || !district) return setError(msg.fields);
    if (!/^[6-9]\d{9}$/.test(digits)) return setError(msg.phone);
    if (withEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setError(msg.email);
    if (withEmail && !consent) return setError(msg.consent);
    setBusy(true);
    try {
      const r = await fetch("/api/otp/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phone: digits }) });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error);
      setPhone(digits);
      setChallenge(j.challenge);
      setDemoCode(j.demoCode || "");
      setStep("otp");
    } catch {
      setError(msg.net);
    } finally {
      setBusy(false);
    }
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const r = await fetch("/api/otp/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phone, code, challenge }) });
      const j = await r.json();
      if (!j.ok) {
        setError(msg.code);
        return;
      }
      const p: Profile = { name: name.trim(), phone, district, taluka: taluka.trim() || undefined, age: age || undefined, email: email.trim() || undefined, token: j.token };
      saveProfile(p);
      await submit(submitType, p, { lang, consent: withEmail ? consent : undefined });
      onDone(p);
    } catch {
      setError(msg.net);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="overlay" role="presentation" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="reg-title">
        <div className="row-between" style={{ alignItems: "flex-start" }}>
          <div className="stack" style={{ gap: 4 }}>
            <h2 id="reg-title" className="h3" style={{ fontSize: 24 }}>{title}</h2>
            {subtitle && <p className="small muted" style={{ margin: 0 }}>{subtitle}</p>}
          </div>
          <button type="button" className="btn btn-ghost" style={{ padding: "8px 14px" }} onClick={onClose}>{gu ? "બંધ" : "Close"}</button>
        </div>
        {children}
        {step === "form" ? (
          <form onSubmit={sendOtp} className="stack" style={{ gap: 12 }} noValidate>
            <div className="field">
              <label htmlFor="r-name">{gu ? "નામ" : "Name"}</label>
              <input ref={firstField} id="r-name" className="input" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={gu ? "તમારું નામ" : "Your name"} />
            </div>
            <div className="field">
              <label htmlFor="r-phone">{gu ? "મોબાઇલ નંબર" : "Mobile number"}</label>
              <input id="r-phone" className="input" type="tel" inputMode="numeric" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={gu ? "10 અંકનો નંબર" : "10-digit number"} />
            </div>
            {withEmail && (
              <div className="field">
                <label htmlFor="r-email">{gu ? "ઇમેઇલ" : "Email"}</label>
                <input id="r-email" className="input" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" />
              </div>
            )}
            <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div className="field">
                <label htmlFor="r-dist">{gu ? "જિલ્લો" : "District"}</label>
                <select id="r-dist" className="input" value={district} onChange={(e) => setDistrict(e.target.value)}>
                  <option value="">{gu ? "પસંદ કરો" : "Choose"}</option>
                  {sortedDistricts(lang).map((d) => (
                    <option key={d.slug} value={d.slug}>{d.name[lang]}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="r-tal">{gu ? "તાલુકો" : "Taluka"}</label>
                <input id="r-tal" className="input" value={taluka} onChange={(e) => setTaluka(e.target.value)} placeholder={gu ? "તાલુકાનું નામ" : "Taluka name"} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="r-age">{gu ? "ઉંમર (વૈકલ્પિક)" : "Age group (optional)"}</label>
              <select id="r-age" className="input" value={age} onChange={(e) => setAge(e.target.value)}>
                <option value="">{gu ? "કહેવું નથી" : "Rather not say"}</option>
                {AGE_GROUPS.map((a) => <option key={a} value={a}>{a === "under-18" ? (gu ? "18થી ઓછી" : "Under 18") : a === "60+" ? (gu ? "60થી વધુ" : "Over 60") : a}</option>)}
              </select>
            </div>
            {withEmail && (
              <label className="check">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>{gu ? "હું મારી માહિતી અવિરત ગુજરાતને સંપર્ક અને અપડેટ માટે વાપરવાની સંમતિ આપું છું." : "I agree that Avirat Gujarat may use my details to contact me and send updates."} <a href="#">{gu ? "[ગોપનીયતા નીતિ]" : "[Privacy policy]"}</a></span>
              </label>
            )}
            {error && <p className="error" role="alert" style={{ margin: 0 }}>{error}</p>}
            <button className="btn btn-red" disabled={busy}>{busy ? "…" : gu ? "OTP મોકલો" : "Send OTP"}</button>
            <p className="small muted" style={{ margin: 0 }}>{gu ? "નંબર ક્યારેય જાહેર નહીં થાય. માત્ર જિલ્લાના કુલ આંકડા દેખાશે." : "Your number is never shown publicly. Only district totals are."}</p>
          </form>
        ) : (
          <form onSubmit={verify} className="stack" style={{ gap: 12 }}>
            <p className="small" style={{ margin: 0 }}>{gu ? `+91 ${phone} પર મોકલેલો 6 અંકનો OTP લખો.` : `Enter the 6-digit OTP sent to +91 ${phone}.`}</p>
            {demoCode && <div className="demo-note">{gu ? `ડેમો મોડ: SMS હજી જોડાયેલ નથી. OTP: ${demoCode}` : `Demo mode: SMS is not connected yet. OTP: ${demoCode}`}</div>}
            <label htmlFor="r-otp" className="visually-hidden">OTP</label>
            <input id="r-otp" className="input otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} autoFocus />
            {error && <p className="error" role="alert" style={{ margin: 0 }}>{error}</p>}
            <button className="btn btn-red" disabled={busy || code.length !== 6}>{busy ? "…" : gu ? "ચકાસો અને આગળ વધો" : "Verify and continue"}</button>
            <button type="button" className="btn btn-ghost" onClick={() => setStep("form")}>{gu ? "નંબર બદલો" : "Change number"}</button>
          </form>
        )}
      </div>
    </div>
  );
}
