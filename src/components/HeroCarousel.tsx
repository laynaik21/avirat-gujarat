"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Lang, T } from "@/lib/i18n";

/** Home banner: a cross-fading, slowly zooming slideshow of Gujarat, with a rotating fact card. */

type Slide = { src: string; alt: string; place: T; line: T; href: string; kx: string; ky: string };

const SLIDES: Slide[] = [
  { src: "/images/hero.jpg", alt: "Modhera Sun Temple", place: { gu: "મોઢેરા સૂર્ય મંદિર, મહેસાણા", en: "Modhera Sun Temple, Mehsana" }, line: { gu: "દેશનું પહેલું 24x7 સૌર ગામ", en: "India's first 24x7 solar village" }, href: "districts/mehsana", kx: "-2%", ky: "-1%" },
  { src: "/images/d_narmada.jpg", alt: "Statue of Unity", place: { gu: "સ્ટેચ્યુ ઓફ યુનિટી, નર્મદા", en: "Statue of Unity, Narmada" }, line: { gu: "દુનિયાની સૌથી ઊંચી પ્રતિમા, 182 મીટર", en: "The world's tallest statue, 182 m" }, href: "districts/narmada", kx: "2%", ky: "-2%" },
  { src: "/images/rann.jpg", alt: "White Rann of Kutch", place: { gu: "સફેદ રણ, કચ્છ", en: "The White Rann, Kutch" }, line: { gu: "રણોત્સવ અને દુનિયાનો મોટો ઊર્જા પાર્ક", en: "Rann Utsav and one of the world's largest energy parks" }, href: "districts/kutch", kx: "-2%", ky: "1%" },
  { src: "/images/d_gir-somnath.jpg", alt: "Somnath temple", place: { gu: "સોમનાથ, ગીર સોમનાથ", en: "Somnath, Gir Somnath" }, line: { gu: "પહેલું જ્યોતિર્લિંગ", en: "The first jyotirlinga" }, href: "districts/gir-somnath", kx: "1%", ky: "-2%" },
  { src: "/images/atal.jpg", alt: "Atal Bridge, Sabarmati Riverfront", place: { gu: "અટલ બ્રિજ, અમદાવાદ", en: "Atal Bridge, Ahmedabad" }, line: { gu: "2030 કોમનવેલ્થ ગેમ્સનું યજમાન શહેર", en: "Host city of the 2030 Commonwealth Games" }, href: "districts/ahmedabad", kx: "-1%", ky: "-2%" },
  { src: "/images/d_devbhumi-dwarka.jpg", alt: "Dwarkadhish temple", place: { gu: "દ્વારકાધીશ, દેવભૂમિ દ્વારકા", en: "Dwarkadhish, Devbhumi Dwarka" }, line: { gu: "સુદર્શન સેતુથી બેટ દ્વારકા સુધી", en: "Linked to Bet Dwarka by Sudarshan Setu" }, href: "districts/devbhumi-dwarka", kx: "2%", ky: "1%" },
  { src: "/images/d_patan.jpg", alt: "Rani ki Vav", place: { gu: "રાણકી વાવ, પાટણ", en: "Rani ki Vav, Patan" }, line: { gu: "યુનેસ્કો વિશ્વ ધરોહર, ₹100ની નોટ પર", en: "A UNESCO site, on the ₹100 note" }, href: "districts/patan", kx: "-2%", ky: "-1%" },
  { src: "/images/d_dang.jpg", alt: "Saputara hills", place: { gu: "સાપુતારા, ડાંગ", en: "Saputara, Dang" }, line: { gu: "100% પ્રાકૃતિક ખેતીનો જિલ્લો", en: "A 100% natural-farming district" }, href: "districts/dang", kx: "1%", ky: "2%" },
  { src: "/images/d_vadodara.jpg", alt: "Laxmi Vilas Palace", place: { gu: "લક્ષ્મી વિલાસ પેલેસ, વડોદરા", en: "Laxmi Vilas Palace, Vadodara" }, line: { gu: "જ્યાં હવે વિમાન પણ બને છે", en: "Where aircraft are now built too" }, href: "districts/vadodara", kx: "-1%", ky: "1%" },
];

type Fact = { value: T; label: T; src: string };
const FACTS: Fact[] = [
  { value: { gu: "0.9%", en: "0.9%" }, label: { gu: "બેરોજગારી દર, 2025: દેશનાં રાજ્યોમાં સૌથી નીચો", en: "Unemployment rate, 2025: the lowest of all states" }, src: "4-year booklet · PLFS" },
  { value: { gu: "25.6%", en: "25.6%" }, label: { gu: "ભારતની નિકાસમાં ગુજરાતનો હિસ્સો, FY26", en: "Gujarat's share of India's exports, FY26" }, src: "4-year booklet" },
  { value: { gu: "100%", en: "100%" }, label: { gu: "ગામડાંનાં ઘરોમાં નળથી પાણી, તમામ જિલ્લામાં", en: "Rural homes with tap water, in every district" }, src: "Jal Jeevan Mission dashboard" },
  { value: { gu: "₹4.08 લાખ કરોડ", en: "₹4.08 lakh cr" }, label: { gu: "રાજ્ય બજેટ 2026-27, કોઈ નવો કર નહીં", en: "State budget 2026-27, with no new taxes" }, src: "Gujarat Budget 2026-27" },
  { value: { gu: "19,000+", en: "19,000+" }, label: { gu: "DPIIT સ્ટાર્ટઅપ્સ, જૂન 2026", en: "DPIIT start-ups, June 2026" }, src: "4-year booklet" },
  { value: { gu: "8.39 લાખ", en: "8.39 lakh" }, label: { gu: "લખપતિ દીદી", en: "Lakhpati Didis" }, src: "CMO Gujarat" },
  { value: { gu: "891", en: "891" }, label: { gu: "એશિયાઈ સિંહ, 2025ની ગણતરી", en: "Asiatic lions, 2025 count" }, src: "Lion census 2025" },
  { value: { gu: "30 લાખ+", en: "30 lakh+" }, label: { gu: "ઉદ્યમ પર નોંધાયેલા MSME, એપ્રિલ 2026", en: "MSMEs registered on Udyam, April 2026" }, src: "4-year booklet" },
  { value: { gu: "2,649", en: "2,649" }, label: { gu: "અમૃત સરોવર પૂર્ણ", en: "Amrit Sarovars completed" }, src: "CMO Gujarat" },
];

const SLIDE_MS = 6400;
const FACT_MS = SLIDE_MS / 2; // facts change on the half-beat of the photos, so the two land together

/** Counts the first number in a string up from zero, keeping what comes before and after it. */
function CountUp({ text, run }: { text: string; run: number }) {
  const m = text.match(/^(.*?)(\d[\d,]*\.?\d*)(.*)$/);
  const [shown, setShown] = useState(text);
  useEffect(() => {
    if (!m) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num.replace(/,/g, ""));
    const dec = num.includes(".") ? num.split(".")[1].length : 0;
    const commas = num.includes(",");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const fmt = (v: number) => {
      const s = v.toFixed(dec);
      if (!commas) return s;
      const [i, f] = s.split(".");
      const last3 = i.slice(-3);
      const rest = i.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
      return (rest ? `${rest},${last3}` : last3) + (f ? `.${f}` : "");
    };
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 900);
      const e = 1 - Math.pow(1 - p, 3);
      setShown(`${pre}${fmt(target * e)}${post}`);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- restart only when the fact changes
  }, [text, run]);
  return <>{shown}</>;
}

export default function HeroCarousel({ lang }: { lang: Lang }) {
  const gu = lang === "gu";
  const [slide, setSlide] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [fact, setFact] = useState(0);
  const [paused, setPaused] = useState(false);
  const [factHold, setFactHold] = useState(false);
  const bgRef = useRef<HTMLDivElement>(null);

  const go = useCallback((n: number) => {
    setSlide((cur) => {
      setPrev(cur);
      return (n + SLIDES.length) % SLIDES.length;
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => go(slide + 1), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [slide, paused, go]);

  useEffect(() => {
    if (paused || factHold) return;
    const t = window.setTimeout(() => setFact((f) => (f + 1) % FACTS.length), FACT_MS);
    return () => window.clearTimeout(t);
  }, [fact, paused, factHold]);

  // gentle parallax: the photos drift slower than the page
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        if (bgRef.current) bgRef.current.style.transform = `translate3d(0, ${y * 0.3}px, 0)`;
      });
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  const s = SLIDES[slide];
  const f = FACTS[fact];
  const near = (i: number) => i === slide || i === prev || i === (slide + 1) % SLIDES.length;

  return (
    <section className="hero hero-fx" aria-roledescription="carousel" aria-label={gu ? "ગુજરાતની ઝલક" : "Glimpses of Gujarat"}>
      <div className="hero-slides" ref={bgRef} aria-hidden="true">
        {SLIDES.map((sl, i) =>
          near(i) ? (
            <div key={sl.src} className={`hero-slide ${i === slide ? "on" : i === prev ? "off" : ""}`} style={{ ["--kx" as string]: sl.kx, ["--ky" as string]: sl.ky }}>
              <Image src={sl.src} alt="" fill priority={i === 0} sizes="100vw" className="hero-img" />
            </div>
          ) : null,
        )}
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <span className="pill-light fx-up" style={{ ["--d" as string]: 0 }}>{gu ? "4 વર્ષ · અગ્રેસર ગુજરાત" : "4 years · Gujarat leads"}</span>
          <h1 className="h1 hero-title">
            {(gu ? ["અગ્રેસર", "ગુજરાત,", "\n", "અવિરત", "વિકાસ"] : ["Gujarat", "leads,", "\n", "growth", "never", "stops"]).map((w, i) =>
              w === "\n" ? <br key={i} /> : <span key={i}><span className="word" style={{ ["--d" as string]: i + 1 }}>{w}</span>{" "}</span>,
            )}
          </h1>
          <p className="hero-sub fx-up" style={{ ["--d" as string]: 6 }}>{gu ? "ગુજરાતના ચાર વર્ષના વિકાસનો હિસાબ — દરેક દાવો, એક પુરાવો." : "Four years of Gujarat's growth, governance and policy — every claim with its proof."}</p>
          <div className="fx-up" style={{ display: "flex", flexWrap: "wrap", gap: 12, ["--d" as string]: 7 }}>
            <Link href={`/${lang}#pillars`} className="btn btn-saffron">{gu ? "ચાર વર્ષ જુઓ →" : "See the four years →"}</Link>
            <Link href={`/${lang}/districts`} className="btn btn-ghost-light">{gu ? "મારા જિલ્લામાં શું બદલાયું?" : "What changed in my district?"}</Link>
          </div>
        </div>

        <div className="fact-card fact-rotator fx-up" style={{ ["--d" as string]: 8 }} onMouseEnter={() => setFactHold(true)} onMouseLeave={() => setFactHold(false)} onFocus={() => setFactHold(true)} onBlur={() => setFactHold(false)} aria-live="polite">
          <span className="eyebrow" style={{ fontSize: 12 }}>{gu ? "ગુજરાત એક નજરે" : "Gujarat at a glance"}</span>
          <div key={fact} className="fact-body">
            <span className="num fact-num"><CountUp text={f.value[lang]} run={fact} /></span>
            <span style={{ fontSize: 15 }}>{f.label[lang]}</span>
            <span className="src">{f.src}</span>
          </div>
          <div className="fact-dots" role="tablist" aria-label={gu ? "આંકડા" : "Facts"}>
            {FACTS.map((x, i) => (
              <button key={i} type="button" role="tab" aria-selected={i === fact} aria-label={x.label[lang]} className={i === fact ? "on" : ""} onClick={() => setFact(i)}>
                {i === fact && !paused && !factHold && <i style={{ animationDuration: `${FACT_MS}ms` }} />}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap hero-foot">
        <Link key={slide} href={`/${lang}/${s.href}`} className="hero-place">
          <span className="hero-place-pin" aria-hidden="true">◉</span>
          <span><b>{s.place[lang]}</b><span className="hero-place-line">{s.line[lang]}</span></span>
        </Link>
        <div className="hero-progress">
          {SLIDES.map((sl, i) => (
            <button key={sl.src} type="button" aria-label={sl.place[lang]} aria-current={i === slide} onClick={() => go(i)} className={i < slide ? "done" : i === slide ? "on" : ""}>
              {i === slide && <i style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }} />}
            </button>
          ))}
          <button type="button" className="hero-pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? (gu ? "ચલાવો" : "Play") : gu ? "થોભાવો" : "Pause"}>
            {paused ? "▶" : "❚❚"}
          </button>
        </div>
      </div>
      <div className="band" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 8 }} aria-hidden="true" />
    </section>
  );
}
