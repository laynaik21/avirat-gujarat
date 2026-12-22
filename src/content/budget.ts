import type { T } from "@/lib/i18n";

/**
 * તમે નાણામંત્રી: the state budget game.
 *
 * All figures are Gujarat Budget 2026-27 (presented 18 Feb 2026), department-wise provisions
 * in ₹ crore. Check against Budget Publication No. 1 before launch.
 * On budget day, replace YEAR, TOTAL and the department figures with the new budget.
 */
export const YEAR = { gu: "2026-27", en: "2026-27" };
export const TOTAL = 408053; // ₹ crore

export type HeadId = "edu" | "farm" | "infra" | "cities" | "health" | "welfare";

export type Head = {
  id: HeadId;
  name: T;
  short: T;
  icon: string;
  color: string;
  departments: T;
  /** ₹ crore in the real budget */
  crore: number;
  persona: T;
};

/** Paid before anything else: interest, pensions and running the state. */
export const LOCKED = {
  crore: 133727,
  name: { gu: "પહેલેથી નક્કી ખર્ચ", en: "Already committed" },
  note: {
    gu: "વ્યાજ, પેન્શન અને રાજ્ય ચલાવવાનો ખર્ચ (નાણાં, ગૃહ, મહેસૂલ, સામાન્ય વહીવટ, કાયદો). દરેક બજેટે આ પહેલાં ચૂકવવું પડે.",
    en: "Interest, pensions and the cost of running the state (Finance, Home, Revenue, General Administration, Legal). Every budget pays this first.",
  },
};

export const HEADS: Head[] = [
  {
    id: "edu", icon: "📚", color: "#E8900C", crore: 70725,
    name: { gu: "શિક્ષણ અને યુવા", en: "Education and youth" },
    short: { gu: "શિક્ષણ", en: "Education" },
    departments: { gu: "શિક્ષણ, રમતગમત-યુવા, શ્રમ-કૌશલ્ય, વિજ્ઞાન-ટેકનોલોજી", en: "Education, Sports and Youth, Labour and Skills, Science and Technology" },
    persona: { gu: "શિક્ષણ પ્રેમી", en: "Education champion" },
  },
  {
    id: "farm", icon: "🌾", color: "#1E5E52", crore: 68829,
    name: { gu: "ખેડૂત, પાણી અને ગામડાં", en: "Farmers, water and villages" },
    short: { gu: "ખેડૂત-પાણી", en: "Farms and water" },
    departments: { gu: "કૃષિ, નર્મદા-જળસંપત્તિ-પાણી પુરવઠો, પંચાયત-ગ્રામ વિકાસ, વન, ક્લાયમેટ ચેન્જ", en: "Agriculture, Narmada and Water, Panchayat and Rural Development, Forest, Climate Change" },
    persona: { gu: "ખેડૂતના મિત્ર", en: "Farmers' friend" },
  },
  {
    id: "infra", icon: "🛣️", color: "#B23A1E", crore: 52808,
    name: { gu: "રસ્તા, ઉદ્યોગ અને ઊર્જા", en: "Roads, industry and energy" },
    short: { gu: "રસ્તા-ઉદ્યોગ", en: "Roads and industry" },
    departments: { gu: "માર્ગ-મકાન, ઉદ્યોગ-ખાણ, ઊર્જા, બંદરો-વાહનવ્યવહાર", en: "Roads and Buildings, Industries and Mines, Energy, Ports and Transport" },
    persona: { gu: "ઇન્ફ્રા બિલ્ડર", en: "Infra builder" },
  },
  {
    id: "cities", icon: "🏙️", color: "#5B1F2B", crore: 33504,
    name: { gu: "શહેરો", en: "Cities" },
    short: { gu: "શહેરો", en: "Cities" },
    departments: { gu: "શહેરી વિકાસ અને શહેરી ગૃહનિર્માણ", en: "Urban Development and Urban Housing" },
    persona: { gu: "શહેરી સપનાવાળા", en: "City dreamer" },
  },
  {
    id: "health", icon: "🏥", color: "#2F7FA8", crore: 25403,
    name: { gu: "આરોગ્ય", en: "Health" },
    short: { gu: "આરોગ્ય", en: "Health" },
    departments: { gu: "આરોગ્ય અને પરિવાર કલ્યાણ", en: "Health and Family Welfare" },
    persona: { gu: "આરોગ્ય રક્ષક", en: "Health guardian" },
  },
  {
    id: "welfare", icon: "🤝", color: "#8A6A2E", crore: 23057,
    name: { gu: "જનકલ્યાણ", en: "People's welfare" },
    short: { gu: "જનકલ્યાણ", en: "Welfare" },
    departments: { gu: "મહિલા-બાળ વિકાસ, સામાજિક ન્યાય, આદિજાતિ વિકાસ, અન્ન-નાગરિક પુરવઠો", en: "Women and Child, Social Justice, Tribal Development, Food and Civil Supplies" },
    persona: { gu: "જનકલ્યાણ ચેમ્પિયન", en: "Welfare champion" },
  },
];

export const PLAYABLE = HEADS.reduce((s, h) => s + h.crore, 0); // 2,74,326

/** The government's split of the player's money, in whole percent that add up to 100. */
export const GOV_SHARE: Record<HeadId, number> = (() => {
  const raw = HEADS.map((h) => (h.crore / PLAYABLE) * 100);
  const floor = raw.map(Math.floor);
  let left = 100 - floor.reduce((a, b) => a + b, 0);
  raw.map((r, i) => [r - floor[i], i] as const).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left-- > 0) floor[i] += 1; });
  return Object.fromEntries(HEADS.map((h, i) => [h.id, floor[i]])) as Record<HeadId, number>;
})();

export const BALANCED_PERSONA: T = { gu: "સંતુલિત CFO", en: "Balanced CFO" };

/** 100 = exactly the government's split; everything in one head scores about 25. */
export function matchScore(shares: Record<HeadId, number>) {
  const gap = HEADS.reduce((s, h) => s + Math.abs(shares[h.id] - GOV_SHARE[h.id]), 0);
  return Math.max(0, Math.round(100 - gap / 2));
}

export function persona(shares: Record<HeadId, number>): T {
  let best: Head | null = null;
  let most = 3;
  for (const h of HEADS) {
    const up = shares[h.id] - GOV_SHARE[h.id];
    if (up > most) { most = up; best = h; }
  }
  return best ? best.persona : BALANCED_PERSONA;
}

type Line = { more: T; less: T; fact: T };

/** First drafts: the Pravaah team writes the final lines. The joke is on the player's imaginary Gujarat, never on a person, party or department. */
export const LINES: Record<HeadId, Line> = {
  edu: {
    more: { gu: "આખું ગુજરાત ભણે છે… પણ કૉલેજ જવા રસ્તો તો જોઈશે ને?", en: "All of Gujarat is studying… but they'll need a road to reach college." },
    less: { gu: "શાળાની ઘંટડી તો વાગી… પણ શિક્ષક ક્યાં?", en: "The school bell rang… but where's the teacher?" },
    fact: { gu: "શિક્ષણ વિભાગ પહેલેથી સૌથી મોટું વિભાગીય બજેટ છે: ₹63,184 કરોડ. ધો. 1-8નો ડ્રોપઆઉટ રેટ 37.22% (2001-02)થી ઘટીને 2.35% (2024-25).", en: "Education is already the largest department budget: ₹63,184 crore. The class 1–8 dropout rate fell from 37.22% (2001-02) to 2.35% (2024-25)." },
  },
  farm: {
    more: { gu: "ખેતરો લીલાંછમ… પણ શહેરમાં ટ્રાફિક જામ!", en: "Fields are lush green… but the city is stuck in traffic!" },
    less: { gu: "ખેડૂત ભાઈઓનો ફોન આવ્યો છે… તેઓ ખુશ નથી.", en: "The farmers are on the phone… they're not happy." },
    fact: { gu: "સિંચાઈને બજેટનો 5.5% મળે છે, રાજ્યોમાં સંયુક્ત બીજા ક્રમે. ડાંગ 100% પ્રાકૃતિક ખેતી કરતો રાજ્યનો પહેલો જિલ્લો.", en: "Irrigation gets 5.5% of the budget, joint second among states. Dang is the state's first district with 100% natural farming." },
  },
  infra: {
    more: { gu: "રસ્તા એવા કે ઍમ્બ્યુલન્સ ઊડીને પહોંચે… પણ હૉસ્પિટલમાં ડૉક્ટર નથી!", en: "Roads so smooth the ambulance flies… but the hospital has no doctor!" },
    less: { gu: "તમારા બજેટમાં ગુજરાતના રસ્તા ફક્ત ઊંટગાડી માટે તૈયાર છે!", en: "In your budget, Gujarat's roads are fit only for camel carts!" },
    fact: { gu: "માર્ગ-મકાન વિભાગ: ₹29,710 કરોડ, 2022-23 પછી 147% વધારો. દેશમાં મંજૂર 6 સેમિકન્ડક્ટર પ્લાન્ટ ગુજરાતમાં.", en: "Roads and Buildings: ₹29,710 crore, up 147% since 2022-23. Gujarat is the only state with 6 semiconductor plants approved." },
  },
  cities: {
    more: { gu: "અમદાવાદમાં મેટ્રો દર 2 મિનિટે, પણ ગામમાં બસ નથી.", en: "A metro every 2 minutes in Ahmedabad, but no bus in the village." },
    less: { gu: "શહેરના ખાડામાં હવે માછલી ઉછેર શરૂ!", en: "The city's potholes now host a fish farm!" },
    fact: { gu: "શહેરી વિકાસને બજેટનો 8.1%, દેશના કોઈ પણ રાજ્ય કરતાં વધુ. અમદાવાદ-સુરત મેટ્રો માટે ₹2,217 કરોડ.", en: "Urban development gets 8.1% of the budget, the highest of any state. ₹2,217 crore goes to the Ahmedabad and Surat metros." },
  },
  health: {
    more: { gu: "દરેક ગલીમાં હૉસ્પિટલ… પણ ત્યાં પહોંચવાનો રસ્તો?", en: "A hospital in every lane… but is there a road to reach it?" },
    less: { gu: "દવાખાનાની લાઇન ગાંધીનગરથી સુરત સુધી પહોંચી!", en: "The clinic queue now stretches from Gandhinagar to Surat!" },
    fact: { gu: "આરોગ્ય વિભાગ: ₹25,403 કરોડ. PMJAY-મા યોજનામાં પરિવાર દીઠ ₹10 લાખ સુધી સારવાર.", en: "Health: ₹25,403 crore. PMJAY-MA covers treatment up to ₹10 lakh per family." },
  },
  welfare: {
    more: { gu: "દિલ મોટું છે… પણ બાકીના વિભાગો રાહ જુએ છે!", en: "A big heart… but the other departments are waiting!" },
    less: { gu: "છેવાડાનો માનવી હજી રાહ જુએ છે…", en: "The last person in the line is still waiting…" },
    fact: { gu: "નમો લક્ષ્મી: 25 લાખથી વધુ વિદ્યાર્થિનીઓને ₹2,110 કરોડથી વધુ સહાય. ગુજરાતમાં 8.39 લાખ લખપતિ દીદી.", en: "Namo Lakshmi: over ₹2,110 crore to more than 25 lakh schoolgirls. Gujarat has 8.39 lakh Lakhpati Didis." },
  },
};

export const SPECIAL = {
  equal: { gu: "તમે દરેકને ખુશ કરવા ગયા… કોઈને પૂરું ન મળ્યું!", en: "You tried to please everyone… no one got enough!" },
  guru: { gu: "તમે તો સચિવાલયમાં બેસવાને લાયક છો!", en: "You're ready for a desk at the Sachivalaya!" },
};

export const SOURCE: T = {
  gu: "ગુજરાત બજેટ 2026-27, વિભાગવાર જોગવાઈ · 4-વર્ષ પુસ્તિકા · CMO ચાર વર્ષના ડેટા પોઇન્ટ્સ",
  en: "Gujarat Budget 2026-27, department-wise provisions · 4-year booklet · CMO four-year data points",
};

/** ₹ crore from a share of the player's money. */
export const croreOf = (share: number) => Math.round((PLAYABLE * share) / 100);
export const fmtCrore = (n: number) => n.toLocaleString("en-IN");
