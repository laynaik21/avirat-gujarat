/**
 * Live "while you were here" cards. Every rate comes from a yearly government figure,
 * spread evenly over the year (365 × 24 × 60 × 60 seconds).
 */
import type { T } from "@/lib/i18n";

export const YEAR_SECONDS = 365 * 24 * 60 * 60;

export type Kind = "units" | "rupees" | "kg" | "litres" | "people";
export type Icon = "sun" | "ship" | "drop" | "pin";

export type LiveCard = {
  id: string;
  icon: Icon;
  kind: Kind;
  perYear: number;
  eyebrow: T;
  /** What the number is, after it: "units of clean power" */
  unit: T;
  /** Sentence before the number. {s} = time on site */
  lead: T;
  eq: T;
  src: T;
  pill: T;
  link?: { href: string; label: T };
  /** Fill a thin bar towards the next round milestone */
  milestone?: number;
};

const t = (gu: string, en: string): T => ({ gu, en });

/* ---------- Site-wide cards ----------
 * SER = Socio-Economic Review 2025-26, Gujarat State (Directorate of Economics & Statistics, gujecostat.gujarat.gov.in)
 * DES = District Statistics pages, Directorate of Economics & Statistics, Govt of Gujarat
 */

export const greenCard: LiveCard = {
  id: "green",
  icon: "sun",
  kind: "units",
  perYear: 52.0e9, // 52.00 billion units from renewable sources, 2024-25 (SER)
  eyebrow: t("તમે વાંચતા હતા ત્યારે…", "While you were reading…"),
  lead: t("તમે અહીં વિતાવેલી {s}માં ગુજરાતના સૂરજ અને પવને બનાવી", "In the {s} you've spent here, Gujarat's sun and wind made"),
  unit: t("યુનિટ સ્વચ્છ વીજળી", "units of clean power"),
  eq: t("ગુજરાતના {p} લોકોના આખા દિવસના વીજ વપરાશ જેટલી.", "Enough for a full day's electricity for {p} people in Gujarat."),
  src: t("2024-25: 52 અબજ યુનિટ ગ્રીન વીજળી · સામાજિક-આર્થિક સમીક્ષા 2025-26, ગુજરાત સરકાર", "2024-25: 52 billion green units · Socio-Economic Review 2025-26, Govt of Gujarat"),
  pill: t("ગ્રીન યુનિટ, તમે આવ્યા ત્યારથી", "green units since you arrived"),
  link: { href: "/pillars/future", label: t("ગ્રીન ગુજરાત →", "Green Gujarat →") },
};

export const portsCard: LiveCard = {
  id: "ports",
  icon: "ship",
  kind: "rupees",
  perYear: 9.83e12, // ₹9.83 lakh crore exports, 2024-25, 26.6% of India's (SER)
  eyebrow: t("ગુજરાતથી દુનિયા સુધી", "From Gujarat to the world"),
  lead: t("તમે અહીં વિતાવેલી {s}માં ગુજરાતમાંથી દુનિયામાં ગયો આટલો માલ", "In the {s} you've spent here, goods worth this left Gujarat for the world"),
  unit: t("ની નિકાસ", "in exports"),
  eq: t("ભારતની કુલ નિકાસમાં ગુજરાતનો હિસ્સો 26.6%, દેશમાં નંબર 1.", "Gujarat sends out 26.6% of India's exports, the most of any state."),
  src: t("2024-25: ₹9.83 લાખ કરોડ · સામાજિક-આર્થિક સમીક્ષા 2025-26, ગુજરાત સરકાર", "2024-25: ₹9.83 lakh crore · Socio-Economic Review 2025-26, Govt of Gujarat"),
  pill: t("ની નિકાસ, તમે આવ્યા ત્યારથી", "in exports since you arrived"),
  link: { href: "/pillars/growth", label: t("વિકાસની વાત →", "Growth story →") },
  milestone: 1e7, // next ₹1 crore
};

export const milkCard: LiveCard = {
  id: "milk",
  icon: "drop",
  kind: "litres",
  perYear: 192.94e8 / 1.03, // 192.94 lakh tonnes, 2024-25 (SER); 1 litre of milk ≈ 1.03 kg
  eyebrow: t("3 પાનાં, અને આટલું દૂધ", "3 pages, and all this milk"),
  lead: t("તમે 3 પાનાં જોયાં, એટલી વારમાં ગુજરાતના પશુપાલકોએ આપ્યું", "While you explored 3 pages, Gujarat's dairy farmers gave"),
  unit: t("લિટર દૂધ", "litres of milk"),
  eq: t("દેશના દૂધ ઉત્પાદનમાં ગુજરાત 7.78% હિસ્સા સાથે ચોથા ક્રમે. ગામેગામ પશુપાલકોની મહેનત.", "Gujarat makes 7.78% of India's milk, 4th in the country, from the work of dairy farmers in every village."),
  src: t("2024-25: 192.94 લાખ ટન · સામાજિક-આર્થિક સમીક્ષા 2025-26 (1 લિટર ≈ 1.03 કિલો)", "2024-25: 192.94 lakh tonnes · Socio-Economic Review 2025-26 (1 litre ≈ 1.03 kg)"),
  pill: t("લિટર દૂધ, તમે આવ્યા ત્યારથી", "litres of milk since you arrived"),
  link: { href: "/pillars/welfare", label: t("અન્નદાતાની વાત →", "Farmers' story →") },
};

/* ---------- District cards: one government figure each ---------- */

type D = Omit<LiveCard, "id" | "pill" | "eyebrow" | "link"> & { name: T; short: T };

const d = (x: D): D => x;

const exportsLead = (gu: string, en: string) => t(`તમે આ સાઇટ પર આવ્યા ત્યારથી, ${gu}થી દુનિયામાં ગયો આટલો માલ`, `Since you arrived, goods worth this have left ${en} for the world`);
const SER_GU = "સામાજિક-આર્થિક સમીક્ષા 2025-26, ગુજરાત સરકાર";
const SER_EN = "Socio-Economic Review 2025-26, Govt of Gujarat";
const DES_GU = "જિલ્લા આંકડા, અર્થશાસ્ત્ર અને આંકડાશાસ્ત્ર નિયામકની કચેરી";
const DES_EN = "District Statistics, Directorate of Economics & Statistics, Gujarat";

export const districtCards: Record<string, D> = {
  jamnagar: d({
    name: t("જામનગર", "Jamnagar"), icon: "ship", kind: "rupees", perYear: 3.63e12,
    lead: exportsLead("જામનગર", "Jamnagar"),
    unit: t("ની નિકાસ, મુખ્યત્વે પેટ્રોલિયમ", "in exports, mainly petroleum"),
    eq: t("ગુજરાતની કુલ નિકાસનો 37% હિસ્સો એકલું જામનગર આપે છે.", "Jamnagar alone sends out 37% of Gujarat's exports."),
    src: t(`2024-25: ₹3.63 લાખ કરોડ · ${SER_GU}`, `2024-25: ₹3.63 lakh crore · ${SER_EN}`),
    short: t("જામનગરની નિકાસ", "Jamnagar exports"),
  }),
  ahmedabad: d({
    name: t("અમદાવાદ", "Ahmedabad"), icon: "ship", kind: "rupees", perYear: 97_754e7,
    lead: exportsLead("અમદાવાદ", "Ahmedabad"),
    unit: t("ની નિકાસ", "in exports"),
    eq: t("દવાઓ, કેમિકલ, એન્જિનિયરિંગ અને કાપડ.", "Pharma, chemicals, engineering and textiles."),
    src: t(`2024-25: ₹97,754 કરોડ · ${SER_GU}`, `2024-25: ₹97,754 crore · ${SER_EN}`),
    short: t("અમદાવાદની નિકાસ", "Ahmedabad exports"),
  }),
  surat: d({
    name: t("સુરત", "Surat"), icon: "ship", kind: "rupees", perYear: 89_293e7,
    lead: exportsLead("સુરત", "Surat"),
    unit: t("ની નિકાસ", "in exports"),
    eq: t("હીરા, કાપડ અને કેમિકલ, સુરતની ઓળખ.", "Diamonds, textiles and chemicals, the things Surat is known for."),
    src: t(`2024-25: ₹89,293 કરોડ · ${SER_GU}`, `2024-25: ₹89,293 crore · ${SER_EN}`),
    short: t("સુરતની નિકાસ", "Surat exports"),
  }),
  bharuch: d({
    name: t("ભરૂચ", "Bharuch"), icon: "ship", kind: "rupees", perYear: 79_958e7,
    lead: exportsLead("ભરૂચ", "Bharuch"),
    unit: t("ની નિકાસ", "in exports"),
    eq: t("કેમિકલ અને પેટ્રોકેમિકલ, દહેજ-ભરૂચનો ઔદ્યોગિક પટ્ટો.", "Chemicals and petrochemicals from the Bharuch-Dahej industrial belt."),
    src: t(`2024-25: ₹79,958 કરોડ · ${SER_GU}`, `2024-25: ₹79,958 crore · ${SER_EN}`),
    short: t("ભરૂચની નિકાસ", "Bharuch exports"),
  }),
  kutch: d({
    name: t("કચ્છ", "Kutch"), icon: "ship", kind: "kg", perYear: 1501.57e8, // 1,501.57 lakh tonnes
    lead: t("તમે આ સાઇટ પર આવ્યા ત્યારથી, કંડલાના દીનદયાળ મહાબંદરે સંભાળ્યો", "Since you arrived, Deendayal Port at Kandla has handled"),
    unit: t("માલસામાન", "of cargo"),
    eq: t("ગુજરાતનું મહાબંદર, વર્ષે 15 કરોડ ટનથી વધુ માલ.", "Gujarat's major port, handling over 15 crore tonnes a year."),
    src: t(`2024-25: 1,501.57 લાખ ટન · ${SER_GU}`, `2024-25: 1,501.57 lakh tonnes · ${SER_EN}`),
    short: t("કંડલા બંદરનો માલ", "cargo at Kandla"),
  }),
  banaskantha: d({
    name: t("બનાસકાંઠા", "Banaskantha"), icon: "drop", kind: "litres", perYear: 3322e6 / 1.03,
    lead: t("તમે આ સાઇટ પર આવ્યા ત્યારથી, બનાસકાંઠાના પશુપાલકોએ આપ્યું", "Since you arrived, Banaskantha's dairy farmers have given"),
    unit: t("લિટર દૂધ", "litres of milk"),
    eq: t("વર્ષે 33 લાખ ટનથી વધુ દૂધ, ગુજરાતનો મોટો દૂધ જિલ્લો.", "Over 33 lakh tonnes of milk a year, one of Gujarat's great dairy districts."),
    src: t(`2023-24: 3,322 હજાર ટન · ${DES_GU} (1 લિટર ≈ 1.03 કિલો)`, `2023-24: 3,322 thousand tonnes · ${DES_EN} (1 litre ≈ 1.03 kg)`),
    short: t("બનાસકાંઠાનું દૂધ", "Banaskantha milk"),
  }),
  sabarkantha: d({
    name: t("સાબરકાંઠા", "Sabarkantha"), icon: "drop", kind: "litres", perYear: 1038.44e6 / 1.03,
    lead: t("તમે આ સાઇટ પર આવ્યા ત્યારથી, સાબરકાંઠાના પશુપાલકોએ આપ્યું", "Since you arrived, Sabarkantha's dairy farmers have given"),
    unit: t("લિટર દૂધ", "litres of milk"),
    eq: t("વર્ષે 10 લાખ ટનથી વધુ દૂધ.", "Over 10 lakh tonnes of milk a year."),
    src: t(`2023-24: 1,038.44 હજાર ટન · ${DES_GU} (1 લિટર ≈ 1.03 કિલો)`, `2023-24: 1,038.44 thousand tonnes · ${DES_EN} (1 litre ≈ 1.03 kg)`),
    short: t("સાબરકાંઠાનું દૂધ", "Sabarkantha milk"),
  }),
  porbandar: d({
    name: t("પોરબંદર", "Porbandar"), icon: "ship", kind: "kg", perYear: 93_451e3,
    lead: t("તમે આ સાઇટ પર આવ્યા ત્યારથી, પોરબંદરના માછીમારો દરિયામાંથી લાવ્યા", "Since you arrived, Porbandar's fishers have brought in"),
    unit: t("માછલી", "of sea fish"),
    eq: t("ગુજરાતના કુલ દરિયાઈ મત્સ્ય ઉત્પાદનનો આશરે આઠમો ભાગ.", "About one-eighth of Gujarat's entire marine catch."),
    src: t(`2024-25: 93,451 ટન · ${DES_GU}`, `2024-25: 93,451 tonnes · ${DES_EN}`),
    short: t("પોરબંદરની માછલી", "Porbandar fish"),
  }),
};

export function districtCard(slug: string): LiveCard | null {
  const x = districtCards[slug];
  if (!x) return null;
  return {
    ...x,
    id: `d-${slug}`,
    eyebrow: { gu: `${x.name.gu}, અત્યારે`, en: `${x.name.en}, right now` },
    pill: { gu: `· ${x.short.gu}`, en: `· ${x.short.en}` },
    link: { href: `/districts/${slug}#quiz`, label: { gu: "5 સવાલ, 1 સ્ટેમ્પ →", en: "5 questions, 1 stamp →" } },
  };
}

/** Per-person electricity use, 2,502 units in 2024-25 (SER) */
export const PERSON_DAY_UNITS = 2502 / 365;
