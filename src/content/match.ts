import type { T } from "@/lib/i18n";

export type MatchItem = {
  id: string;
  title: T;
  hint: T;
  /** accepted district slugs */
  answers: string[];
  /** research-sheet source code (see SOURCES in timeMachine.ts) */
  src: string;
};

/**
 * Question bank for "Match the district": development projects, not landmarks.
 * Each project's district and year come from the government source named in `src`.
 */
export const matchItems: MatchItem[] = [
  { id: "charanka", title: { gu: "ચારણકા સોલાર પાર્ક", en: "Charanka Solar Park" }, hint: { gu: "2010માં શરૂ થયેલો સોલાર પાર્ક", en: "A solar park started in 2010" }, answers: ["patan"], src: "SER1213" },
  { id: "dholera", title: { gu: "ધોલેરા SIR", en: "Dholera SIR" }, hint: { gu: "2009માં જાહેર થયેલું સ્પેશિયલ ઇન્વેસ્ટમેન્ટ રીજન", en: "A Special Investment Region notified in 2009" }, answers: ["ahmedabad"], src: "PB2223" },
  { id: "ssp", title: { gu: "સરદાર સરોવર ડેમ", en: "Sardar Sarovar Dam" }, hint: { gu: "2017માં રાષ્ટ્રને સમર્પિત", en: "Dedicated to the nation in 2017" }, answers: ["narmada"], src: "SER2526" },
  { id: "sou", title: { gu: "સ્ટેચ્યૂ ઑફ યુનિટી", en: "Statue of Unity" }, hint: { gu: "2018માં રાષ્ટ્રને સમર્પિત", en: "Dedicated to the nation in 2018" }, answers: ["narmada"], src: "PIB1551416" },
  { id: "metro", title: { gu: "મેટ્રોનો પ્રથમ તબક્કો", en: "Metro, first phase" }, hint: { gu: "માર્ચ 2019માં શરૂ થયેલી મેટ્રો", en: "A metro that opened in March 2019" }, answers: ["ahmedabad"], src: "PMINDIA-METRO" },
  { id: "gift", title: { gu: "ગિફ્ટ સિટી", en: "GIFT City" }, hint: { gu: "જ્યાં 2025માં GCC નીતિ જાહેર થઈ", en: "Where the 2025 GCC policy was unveiled" }, answers: ["gandhinagar"], src: "SER2526" },
  { id: "ets", title: { gu: "એમિશન ટ્રેડિંગ સ્કીમ", en: "Emissions trading scheme" }, hint: { gu: "2019માં 170 ઉદ્યોગો સાથે શરૂ થયેલી, વિશ્વમાં આ પ્રકારની પહેલી", en: "Started in 2019 with 170 industries, the first of its kind in the world" }, answers: ["surat"], src: "SER1920" },
  { id: "sauni", title: { gu: "સૌની યોજના, તબક્કો 1", en: "SAUNI Yojana, Phase 1" }, hint: { gu: "એપ્રિલ 2017માં અહીંથી લિંક 2 રાષ્ટ્રને સમર્પિત", en: "Link 2 was dedicated here in April 2017" }, answers: ["botad"], src: "PMINDIA-SAUNI" },
];

export const ROUND_SIZE = 8;
