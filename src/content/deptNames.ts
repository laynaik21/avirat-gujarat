import type { T } from "@/lib/i18n";

/**
 * Department names, shared by the time machine, milestones and department pages.
 * `page: true` marks the 16 departments that have their own page. Official names follow
 * General Administration Department, Govt of Gujarat, "Secretaries to the Government of Gujarat".
 */
export type DeptName = { short: T; official: T; page: boolean };

export const DEPT_NAMES: Record<string, DeptName> = {
  agriculture: { page: true, short: { gu: "કૃષિ અને ખેડૂત", en: "Agriculture and farmers" }, official: { gu: "કૃષિ, ખેડૂત કલ્યાણ અને સહકાર વિભાગ", en: "Agriculture, Farmers Welfare & Co-operation" } },
  water: { page: true, short: { gu: "પાણી અને નર્મદા", en: "Water and Narmada" }, official: { gu: "નર્મદા, જળ સંપત્તિ, પાણી પુરવઠો અને કલ્પસર વિભાગ", en: "Narmada, Water Resources, Water Supply & Kalpasar" } },
  energy: { page: true, short: { gu: "ઊર્જા", en: "Energy" }, official: { gu: "ઊર્જા અને પેટ્રોકેમિકલ્સ વિભાગ", en: "Energy & Petrochemicals" } },
  industries: { page: true, short: { gu: "ઉદ્યોગ અને ખાણ", en: "Industry and mines" }, official: { gu: "ઉદ્યોગ અને ખાણ વિભાગ", en: "Industries & Mines" } },
  ports: { page: true, short: { gu: "બંદરો અને વાહનવ્યવહાર", en: "Ports and transport" }, official: { gu: "બંદરો અને વાહનવ્યવહાર વિભાગ", en: "Ports & Transport" } },
  roads: { page: true, short: { gu: "માર્ગ અને મકાન", en: "Roads and buildings" }, official: { gu: "માર્ગ અને મકાન વિભાગ", en: "Roads & Building" } },
  urban: { page: true, short: { gu: "શહેરી વિકાસ", en: "Urban development" }, official: { gu: "શહેરી વિકાસ અને શહેરી ગૃહનિર્માણ વિભાગ", en: "Urban Development & Urban Housing" } },
  rural: { page: true, short: { gu: "ગ્રામ વિકાસ", en: "Rural development" }, official: { gu: "પંચાયત, ગ્રામ ગૃહનિર્માણ અને ગ્રામ વિકાસ વિભાગ", en: "Panchayat, Rural Housing & Rural Development" } },
  education: { page: true, short: { gu: "શિક્ષણ", en: "Education" }, official: { gu: "શિક્ષણ વિભાગ", en: "Education" } },
  health: { page: true, short: { gu: "આરોગ્ય", en: "Health" }, official: { gu: "આરોગ્ય અને પરિવાર કલ્યાણ વિભાગ", en: "Health & Family Welfare" } },
  "women-children": { page: true, short: { gu: "મહિલા અને બાળ", en: "Women and children" }, official: { gu: "મહિલા અને બાળ વિકાસ વિભાગ", en: "Women & Child Development" } },
  tribal: { page: true, short: { gu: "આદિજાતિ વિકાસ", en: "Tribal development" }, official: { gu: "આદિજાતિ વિકાસ વિભાગ", en: "Tribal Development" } },
  "social-justice": { page: true, short: { gu: "સામાજિક ન્યાય", en: "Social justice" }, official: { gu: "સામાજિક ન્યાય અને અધિકારિતા વિભાગ", en: "Social Justice & Empowerment" } },
  "science-technology": { page: true, short: { gu: "વિજ્ઞાન અને ટેક્નોલોજી", en: "Science and technology" }, official: { gu: "વિજ્ઞાન અને પ્રૌદ્યોગિકી વિભાગ", en: "Science & Technology" } },
  "climate-environment": { page: true, short: { gu: "આબોહવા અને પર્યાવરણ", en: "Climate and environment" }, official: { gu: "ક્લાઇમેટ ચેન્જ વિભાગ અને વન અને પર્યાવરણ વિભાગ", en: "Climate Change + Forests & Environment" } },
  tourism: { page: true, short: { gu: "પ્રવાસન", en: "Tourism" }, official: { gu: "ઉદ્યોગ અને ખાણ વિભાગ (પ્રવાસન)", en: "Industries & Mines (Tourism wing)" } },
  revenue: { page: false, short: { gu: "મહેસૂલ", en: "Revenue" }, official: { gu: "મહેસૂલ વિભાગ", en: "Revenue" } },
  gad: { page: false, short: { gu: "સામાન્ય વહીવટ", en: "General Administration" }, official: { gu: "સામાન્ય વહીવટ વિભાગ", en: "General Administration" } },
};
