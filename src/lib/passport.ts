"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { T } from "@/lib/i18n";
import { districts } from "@/content/districts";

/** Passport state kept on this phone: earned stamps (with the date) and the home district. */
const STAMPS = "ag_quiz_stamps";
const DATES = "ag_stamp_dates";
const HOME = "ag_home_district";
const EV = "ag-district";

export const TOTAL = districts.length;

export const MILESTONES: { n: number; title: T }[] = [
  { n: 5, title: { gu: "યાત્રી", en: "Traveller" } },
  { n: 12, title: { gu: "પ્રવાસી", en: "Explorer" } },
  { n: 24, title: { gu: "ગુજરાત જાણકાર", en: "Gujarat Expert" } },
  { n: TOTAL, title: { gu: "ગુજરાત દૂત", en: "Gujarat Ambassador" } },
];

export const REGION_SET: Record<string, T> = {
  kutch: { gu: "કચ્છ", en: "Kutch" },
  saurashtra: { gu: "સૌરાષ્ટ્ર પરિક્રમા", en: "Saurashtra circuit" },
  north: { gu: "ઉત્તર ગુજરાત યાત્રા", en: "North Gujarat trail" },
  central: { gu: "મધ્ય ગુજરાત યાત્રા", en: "Central Gujarat trail" },
  south: { gu: "દક્ષિણ ગુજરાત યાત્રા", en: "South Gujarat trail" },
};

/** Ink colour of each region's stamps. */
export const REGION_INK: Record<string, string> = {
  kutch: "#B23A1E",
  saurashtra: "#5B1F2B",
  north: "#A2580A",
  central: "#1E5E52",
  south: "#24618A",
};

function read(key: string) {
  try {
    return localStorage.getItem(key) || "";
  } catch {
    return "";
  }
}
export function write(key: string, v: string) {
  try {
    localStorage.setItem(key, v);
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(EV));
}
export function subscribe(cb: () => void) {
  window.addEventListener(EV, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EV, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useHome() {
  return useSyncExternalStore(subscribe, () => read(HOME), () => "");
}
export function setHome(slug: string) {
  write(HOME, slug);
}

export type Stamps = { list: string[]; has: (slug: string) => boolean; date: (slug: string) => string | undefined };

export function useStamps(): Stamps {
  const raw = useSyncExternalStore(subscribe, () => read(STAMPS), () => "");
  const rawDates = useSyncExternalStore(subscribe, () => read(DATES), () => "");
  return useMemo(() => {
    const list = raw.split(",").filter((s) => districts.some((d) => d.slug === s));
    let dates: Record<string, string> = {};
    try {
      dates = rawDates ? JSON.parse(rawDates) : {};
    } catch {
      dates = {};
    }
    return { list, has: (s) => list.includes(s), date: (s) => dates[s] };
  }, [raw, rawDates]);
}

export function earnStamp(slug: string) {
  const list = read(STAMPS).split(",").filter(Boolean);
  if (list.includes(slug)) return;
  let dates: Record<string, string> = {};
  try {
    dates = JSON.parse(read(DATES) || "{}");
  } catch {
    dates = {};
  }
  dates[slug] = new Date().toISOString().slice(0, 10);
  try {
    localStorage.setItem(DATES, JSON.stringify(dates));
  } catch {
    /* storage unavailable */
  }
  write(STAMPS, [...list, slug].join(","));
}

export function titleFor(count: number) {
  return [...MILESTONES].reverse().find((m) => count >= m.n);
}
export function nextMilestone(count: number) {
  return MILESTONES.find((m) => count < m.n);
}

export function fmtDate(iso: string | undefined, lang: "gu" | "en") {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString(lang === "gu" ? "gu-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" });
}

/** The place whose photo is inked into each district's stamp. */
export const STAMP_PLACE: Record<string, string> = {
  ahmedabad: "p034", amreli: "p107", anand: "p166", aravalli: "p010", banaskantha: "p006", bharuch: "p029",
  bhavnagar: "p009", botad: "p020", "chhota-udepur": "p055", "devbhumi-dwarka": "p002", dahod: "p119",
  gandhinagar: "p032", "gir-somnath": "p001", jamnagar: "p110", junagadh: "p008", kutch: "p141", kheda: "p011",
  mehsana: "p041", mahisagar: "p073", morbi: "p054", narmada: "p074", navsari: "p081", panchmahal: "p060",
  patan: "p059", porbandar: "p079", rajkot: "p165", sabarkantha: "p122", surat: "p057", surendranagar: "p109",
  tapi: "p150", dang: "p144", vadodara: "p039", valsad: "p148", "vav-tharad": "p167",
};
export const stampImage = (slug: string) => `/places/${STAMP_PLACE[slug] ?? "p074"}.webp`;
