import type { T } from "@/lib/i18n";

export type GuessQuestion = {
  id: string;
  question: T;
  unit: T;
  min: number;
  max: number;
  step: number;
  answer: number;
  /** how the answer is written on the reveal */
  answerLabel: T;
  why: T;
  source: T;
  /** use a log slider for answers spanning several orders of magnitude */
  log?: boolean;
};

/**
 * Question bank. Every answer is a figure from the research sheet, taken from the official
 * government source named in `source`.
 */
export const guessQuestions: GuessQuestion[] = [
  {
    id: "power",
    question: { gu: "2024-25માં ગુજરાતની કુલ વીજળી ઉત્પાદન ક્ષમતા કેટલા મેગાવોટ હતી?", en: "What was Gujarat's total installed power capacity in 2024-25, in MW?" },
    unit: { gu: "મેગાવોટ", en: "MW" },
    min: 5000, max: 100000, step: 100, answer: 55138, log: true,
    answerLabel: { gu: "55,138 મેગાવોટ", en: "55,138 MW" },
    why: { gu: "2001-02માં 8,750 મેગાવોટ હતી: 6.3 ગણી.", en: "It was 8,750 MW in 2001-02: 6.3 times as much." },
    source: { gu: "સામાજિક-આર્થિક સમીક્ષા 2025-26, ગુજરાત સરકાર (સ્ટેટમેન્ટ 8.1)", en: "Socio-Economic Review 2025-26, Govt of Gujarat (statement 8.1)" },
  },
  {
    id: "renewable",
    question: { gu: "2024-25માં સૌર, પવન અને અન્ય પુનઃપ્રાપ્ય ઊર્જાની ક્ષમતા કેટલા મેગાવોટ હતી?", en: "How many MW of solar, wind and other renewable capacity did Gujarat have in 2024-25?" },
    unit: { gu: "મેગાવોટ", en: "MW" },
    min: 50, max: 100000, step: 50, answer: 31403, log: true,
    answerLabel: { gu: "31,403 મેગાવોટ", en: "31,403 MW" },
    why: { gu: "2001-02માં ફક્ત 99 મેગાવોટ હતી.", en: "It was just 99 MW in 2001-02." },
    source: { gu: "સામાજિક-આર્થિક સમીક્ષા 2025-26, ગુજરાત સરકાર (સ્ટેટમેન્ટ 8.1)", en: "Socio-Economic Review 2025-26, Govt of Gujarat (statement 8.1)" },
  },
  {
    id: "milk",
    question: { gu: "2024-25માં ગુજરાતમાં કેટલા લાખ ટન દૂધનું ઉત્પાદન થયું?", en: "How many lakh tonnes of milk did Gujarat produce in 2024-25?" },
    unit: { gu: "લાખ ટન", en: "lakh tonnes" },
    min: 20, max: 400, step: 1, answer: 192.9,
    answerLabel: { gu: "192.9 લાખ ટન", en: "192.9 lakh tonnes" },
    why: { gu: "2001-02માં 58.8 લાખ ટન હતું: 3.3 ગણું.", en: "It was 58.8 lakh tonnes in 2001-02: 3.3 times as much." },
    source: { gu: "સામાજિક-આર્થિક સમીક્ષા 2025-26, ગુજરાત સરકાર (સ્ટેટમેન્ટ 3.7)", en: "Socio-Economic Review 2025-26, Govt of Gujarat (statement 3.7)" },
  },
  {
    id: "imr",
    question: { gu: "2023માં ગુજરાતમાં દર 1,000 જીવિત જન્મે કેટલાં શિશુ મૃત્યુ થયાં?", en: "In 2023, how many infants died for every 1,000 born alive in Gujarat?" },
    unit: { gu: "દર 1,000 જન્મે", en: "per 1,000 births" },
    min: 5, max: 80, step: 1, answer: 20,
    answerLabel: { gu: "20", en: "20" },
    why: { gu: "2001માં 60 હતાં: બે તૃતીયાંશ ઘટાડો.", en: "It was 60 in 2001: down by two-thirds." },
    source: { gu: "સેમ્પલ રજિસ્ટ્રેશન સિસ્ટમ, સામાજિક-આર્થિક સમીક્ષા 2025-26 (સ્ટેટમેન્ટ 12.1)", en: "Sample Registration System, in Socio-Economic Review 2025-26 (statement 12.1)" },
  },
  {
    id: "cargo",
    question: { gu: "2024-25માં ગુજરાત મેરીટાઇમ બોર્ડનાં બંદરોએ કેટલા લાખ ટન માલસામાન સંભાળ્યો?", en: "How many lakh tonnes of cargo did Gujarat Maritime Board ports handle in 2024-25?" },
    unit: { gu: "લાખ ટન", en: "lakh tonnes" },
    min: 300, max: 10000, step: 10, answer: 4877, log: true,
    answerLabel: { gu: "4,877 લાખ ટન", en: "4,877 lakh tonnes" },
    why: { gu: "2001-02માં 825 લાખ ટન હતો: 5.9 ગણો.", en: "It was 825 lakh tonnes in 2001-02: 5.9 times as much." },
    source: { gu: "ગુજરાત મેરીટાઇમ બોર્ડ, સામાજિક-આર્થિક સમીક્ષા 2025-26 (સ્ટેટમેન્ટ 9.8)", en: "Gujarat Maritime Board, in Socio-Economic Review 2025-26 (statement 9.8)" },
  },
  {
    id: "factories",
    question: { gu: "2023-24માં ગુજરાતમાં કેટલાં નોંધાયેલાં કારખાનાં હતાં?", en: "How many registered factories did Gujarat have in 2023-24?" },
    unit: { gu: "કારખાનાં", en: "factories" },
    min: 3000, max: 80000, step: 100, answer: 33311, log: true,
    answerLabel: { gu: "33,311", en: "33,311" },
    why: { gu: "2001-02માં 13,950 હતાં: 2.4 ગણાં.", en: "There were 13,950 in 2001-02: 2.4 times as many." },
    source: { gu: "ઉદ્યોગોનો વાર્ષિક સર્વે, સામાજિક-આર્થિક સમીક્ષા 2025-26", en: "Annual Survey of Industries, in Socio-Economic Review 2025-26" },
  },
  {
    id: "tap",
    question: { gu: "જુલાઈ 2024 સુધીમાં ગુજરાતનાં કેટલા લાખ ગ્રામીણ ઘરોમાં નળ જોડાણ હતું?", en: "By July 2024, how many lakh rural homes in Gujarat had a tap connection?" },
    unit: { gu: "લાખ ઘરો", en: "lakh homes" },
    min: 10, max: 150, step: 1, answer: 91.18,
    answerLabel: { gu: "91.18 લાખ (100%)", en: "91.18 lakh (100%)" },
    why: { gu: "ઑગસ્ટ 2019માં 65.16 લાખ હતાં; હવે ગામડાંનું દરેક ઘર.", en: "It was 65.16 lakh in August 2019; now every rural home." },
    source: { gu: "લોકસભા પ્રશ્ન 638, જળ શક્તિ મંત્રાલય (જુલાઈ 2024)", en: "Lok Sabha Question 638, Ministry of Jal Shakti (July 2024)" },
  },
  {
    id: "he-students",
    question: { gu: "2024-25માં ગુજરાતમાં ઉચ્ચ શિક્ષણમાં કેટલા લાખ વિદ્યાર્થીઓ હતા?", en: "How many lakh students were in higher education in Gujarat in 2024-25?" },
    unit: { gu: "લાખ વિદ્યાર્થીઓ", en: "lakh students" },
    min: 2, max: 50, step: 0.5, answer: 19.57,
    answerLabel: { gu: "19.57 લાખ", en: "19.57 lakh" },
    why: { gu: "2011-12માં 11.75 લાખ હતા.", en: "There were 11.75 lakh in 2011-12." },
    source: { gu: "સામાજિક-આર્થિક સમીક્ષા 2025-26, ગુજરાત સરકાર (સ્ટેટમેન્ટ 11.1)", en: "Socio-Economic Review 2025-26, Govt of Gujarat (statement 11.1)" },
  },
  {
    id: "phc",
    question: { gu: "2024-25માં ગુજરાતમાં કેટલાં પ્રાથમિક આરોગ્ય કેન્દ્રો હતાં?", en: "How many primary health centres did Gujarat have in 2024-25?" },
    unit: { gu: "કેન્દ્રો", en: "centres" },
    min: 200, max: 4000, step: 10, answer: 1539,
    answerLabel: { gu: "1,539", en: "1,539" },
    why: { gu: "2000-01માં 1,001 હતાં.", en: "There were 1,001 in 2000-01." },
    source: { gu: "સામાજિક-આર્થિક સમીક્ષા 2025-26, ગુજરાત સરકાર (સ્ટેટમેન્ટ 12.2)", en: "Socio-Economic Review 2025-26, Govt of Gujarat (statement 12.2)" },
  },
  {
    id: "canal",
    question: { gu: "નવેમ્બર 2025 સુધીમાં નર્મદાનું કેટલા કિલોમીટર નહેર નેટવર્ક પૂરું થયું?", en: "By November 2025, how many km of the Narmada canal network had been completed?" },
    unit: { gu: "કિમી", en: "km" },
    min: 2000, max: 120000, step: 100, answer: 63931, log: true,
    answerLabel: { gu: "63,931 કિમી", en: "63,931 km" },
    why: { gu: "આયોજિત 69,830 કિમીમાંથી.", en: "Out of 69,830 km planned." },
    source: { gu: "સામાજિક-આર્થિક સમીક્ષા 2025-26, ગુજરાત સરકાર (ફકરો 3.52)", en: "Socio-Economic Review 2025-26, Govt of Gujarat (para 3.52)" },
  },
  {
    id: "drip",
    question: { gu: "મે 2005 થી ઑક્ટોબર 2025 સુધી કેટલા લાખ ખેડૂતોએ GGRC મારફતે ટપક કે ફુવારા સિંચાઈ અપનાવી?", en: "From May 2005 to October 2025, how many lakh farmers took up drip or sprinkler irrigation through GGRC?" },
    unit: { gu: "લાખ ખેડૂતો", en: "lakh farmers" },
    min: 1, max: 40, step: 0.5, answer: 16.21,
    answerLabel: { gu: "16.21 લાખ", en: "16.21 lakh" },
    why: { gu: "24.96 લાખ હેક્ટર જમીનમાં.", en: "Covering 24.96 lakh hectares." },
    source: { gu: "સામાજિક-આર્થિક સમીક્ષા 2025-26, ગુજરાત સરકાર (ફકરા 3.39, 3.41)", en: "Socio-Economic Review 2025-26, Govt of Gujarat (paras 3.39, 3.41)" },
  },
  {
    id: "mmr",
    question: { gu: "2021-23માં ગુજરાતમાં દર 1 લાખ જીવિત જન્મે કેટલી માતાઓનાં મૃત્યુ થયાં?", en: "In 2021-23, how many mothers died for every 1 lakh births in Gujarat?" },
    unit: { gu: "દર 1 લાખ જન્મે", en: "per 1 lakh births" },
    min: 10, max: 300, step: 1, answer: 51,
    answerLabel: { gu: "51", en: "51" },
    why: { gu: "2001-03માં 172 હતાં.", en: "It was 172 in 2001-03." },
    source: { gu: "સેમ્પલ રજિસ્ટ્રેશન સિસ્ટમ, રિઝર્વ બેંક ઑફ ઇન્ડિયા હેન્ડબુક 2024-25", en: "Sample Registration System, in RBI Handbook of Statistics on Indian States 2024-25" },
  },
];

/** 0–100 points for how close a guess is (relative error, log-aware). */
export function scoreGuess(q: GuessQuestion, guess: number): number {
  const ratio = q.log ? Math.abs(Math.log(guess / q.answer)) / Math.log(q.max / q.min) : Math.abs(guess - q.answer) / (q.max - q.min);
  const s = Math.round(100 * Math.max(0, 1 - ratio * 2.2));
  return Math.min(100, s);
}

export function verdict(q: GuessQuestion, guess: number): T {
  const rel = (guess - q.answer) / q.answer;
  if (Math.abs(rel) <= 0.1) return { gu: "સટીક! તમે તો આંકડા અધિકારી બનવા લાયક છો.", en: "Spot on! You could be a statistics officer." };
  if (rel < -0.4) return { gu: "ગુજરાતને ઓછું ન આંકો!", en: "Don't underestimate Gujarat!" };
  if (rel < 0) return { gu: "નજીક, પણ ગુજરાત થોડું વધુ આગળ છે.", en: "Close, but Gujarat is a little further ahead." };
  if (rel > 0.4) return { gu: "તમે ગુજરાત પર અમારાથી પણ વધુ વિશ્વાસ રાખો છો!", en: "You believe in Gujarat even more than we do!" };
  return { gu: "નજીક! થોડું ઊંચું અનુમાન.", en: "Close! A little high." };
}
