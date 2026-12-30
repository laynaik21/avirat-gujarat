export const LANGS = ["gu", "en"] as const;
export type Lang = (typeof LANGS)[number];

/** A piece of text in both site languages. */
export type T = { gu: string; en: string };

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

export function tr(text: T, lang: Lang): string {
  return text[lang];
}

/** Interface strings used across the site. */
export const ui = {
  siteName: { gu: "અવિરત ગુજરાત", en: "Avirat Gujarat" },
  siteTagline: {
    gu: "ગુજરાતના વિકાસ, સુશાસન અને નીતિઓની વાત — સ્ત્રોત સાથે.",
    en: "Gujarat's growth, governance and policy — with sources.",
  },
  navPillars: { gu: "ચાર સ્તંભ", en: "Four pillars" },
  navDepartments: { gu: "વિભાગો", en: "Departments" },
  navDistricts: { gu: "મારો જિલ્લો", en: "My district" },
  navPlay: { gu: "રમો", en: "Play" },
  navStories: { gu: "લોકોની વાત", en: "Stories" },
  navJoin: { gu: "જોડાઓ", en: "Join" },
  whatsapp: { gu: "WhatsApp પર જોડાઓ", en: "Join on WhatsApp" },
  seeMore: { gu: "વધુ જુઓ →", en: "See more →" },
  pillar: { gu: "સ્તંભ", en: "Pillar" },
  source: { gu: "સ્ત્રોત", en: "Source" },
  menu: { gu: "મેનુ", en: "Menu" },
  close: { gu: "બંધ કરો", en: "Close" },
  home: { gu: "હોમ", en: "Home" },
  districts: { gu: "જિલ્લા", en: "Districts" },
  placeholderNote: {
    gu: "[ ] કૌંસમાંની વિગત હજી ઉમેરવાની બાકી છે.",
    en: "Details in [ ] brackets are still to be added.",
  },
} satisfies Record<string, T>;

export function otherLang(lang: Lang): Lang {
  return lang === "gu" ? "en" : "gu";
}

/** Format a number with Indian digit grouping. */
export function inr(n: number): string {
  return n.toLocaleString("en-IN");
}
