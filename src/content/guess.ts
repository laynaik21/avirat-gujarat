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

/** Starter question bank. Every answer is from the 4-year booklet. */
export const guessQuestions: GuessQuestion[] = [
  {
    id: "startups",
    question: { gu: "ગુજરાતમાં આજે કેટલા DPIIT માન્ય સ્ટાર્ટઅપ્સ છે?", en: "How many DPIIT-recognised startups does Gujarat have today?" },
    unit: { gu: "સ્ટાર્ટઅપ્સ", en: "startups" },
    min: 500, max: 50000, step: 100, answer: 19000, log: true,
    answerLabel: { gu: "19,000+", en: "19,000+" },
    why: { gu: "ફેબ્રુઆરી 2023માં 5,444 હતા: સાડા ત્રણ વર્ષમાં +349%.", en: "There were 5,444 in February 2023: +349% in three and a half years." },
    source: { gu: "DPIIT, જૂન 2026 · 4-વર્ષ પુસ્તિકા", en: "DPIIT, June 2026 · 4-year booklet" },
  },
  {
    id: "msme",
    question: { gu: "ગુજરાતમાં ઉદ્યમ પર કેટલા લાખ MSME નોંધાયેલા છે?", en: "How many lakh MSMEs are registered on Udyam in Gujarat?" },
    unit: { gu: "લાખ MSME", en: "lakh MSMEs" },
    min: 1, max: 60, step: 1, answer: 30,
    answerLabel: { gu: "30 લાખ+", en: "30 lakh+" },
    why: { gu: "માર્ચ 2023માં 11.3 લાખ હતા: +265%.", en: "There were 11.3 lakh in March 2023: +265%." },
    source: { gu: "ઉદ્યમ પોર્ટલ, એપ્રિલ 2026 · 4-વર્ષ પુસ્તિકા", en: "Udyam portal, April 2026 · 4-year booklet" },
  },
  {
    id: "exports",
    question: { gu: "ભારતની કુલ નિકાસમાં ગુજરાતનો હિસ્સો કેટલા ટકા છે?", en: "What percentage of India's exports come from Gujarat?" },
    unit: { gu: "%", en: "%" },
    min: 1, max: 50, step: 0.5, answer: 25.6,
    answerLabel: { gu: "25.6%", en: "25.6%" },
    why: { gu: "દર 4 ડોલરની નિકાસમાંથી 1 ગુજરાતનો: USD 110.6 બિલિયન, દેશમાં પ્રથમ.", en: "One of every 4 export dollars: USD 110.6 billion, first in India." },
    source: { gu: "FY2026 · 4-વર્ષ પુસ્તિકા", en: "FY2026 · 4-year booklet" },
  },
  {
    id: "budget",
    question: { gu: "ગુજરાતનું 2026-27નું બજેટ કેટલા લાખ કરોડ રૂપિયાનું છે?", en: "How many lakh crore rupees is Gujarat's 2026-27 budget?" },
    unit: { gu: "લાખ કરોડ ₹", en: "lakh crore ₹" },
    min: 1, max: 8, step: 0.01, answer: 4.08,
    answerLabel: { gu: "₹4.08 લાખ કરોડ", en: "₹4.08 lakh crore" },
    why: { gu: "₹4 લાખ કરોડ પાર કરનારું ગુજરાતનું પ્રથમ બજેટ, કોઈ નવા કરવેરા વિના.", en: "Gujarat's first budget above ₹4 lakh crore, with no new taxes." },
    source: { gu: "રાજ્ય બજેટ 2026-27 · 4-વર્ષ પુસ્તિકા", en: "State budget 2026-27 · 4-year booklet" },
  },
  {
    id: "pmjay",
    question: { gu: "PMJAY-MA હેઠળ પરિવાર દીઠ કેટલા લાખ રૂપિયાની મફત સારવાર મળે છે?", en: "How many lakh rupees of free treatment does PMJAY-MA give each family?" },
    unit: { gu: "લાખ ₹", en: "lakh ₹" },
    min: 1, max: 25, step: 1, answer: 10,
    answerLabel: { gu: "₹10 લાખ", en: "₹10 lakh" },
    why: { gu: "કવચ ₹5 લાખથી વધારીને ₹10 લાખ કરાયું. 3 કરોડથી વધુ આયુષ્માન કાર્ડ.", en: "Cover was raised from ₹5 lakh to ₹10 lakh. Over 3 crore Ayushman cards." },
    source: { gu: "4-વર્ષ પુસ્તિકા", en: "4-year booklet" },
  },
  {
    id: "scholarships",
    question: { gu: "કેટલા કરોડ વિદ્યાર્થીઓને શિષ્યવૃત્તિ મળી?", en: "How many crore students received scholarships?" },
    unit: { gu: "કરોડ વિદ્યાર્થીઓ", en: "crore students" },
    min: 0.1, max: 5, step: 0.01, answer: 1.86,
    answerLabel: { gu: "1.86 કરોડ+", en: "1.86 crore+" },
    why: { gu: "કુલ ₹1,278 કરોડથી વધુની શિષ્યવૃત્તિ.", en: "Over ₹1,278 crore in scholarships in total." },
    source: { gu: "4-વર્ષ પુસ્તિકા", en: "4-year booklet" },
  },
  {
    id: "drip",
    question: { gu: "કેટલા લાખ ખેડૂતો ટપક / ફુવારા (માઇક્રો) સિંચાઈ વાપરે છે?", en: "How many lakh farmers use micro-irrigation (drip / sprinkler)?" },
    unit: { gu: "લાખ ખેડૂતો", en: "lakh farmers" },
    min: 1, max: 40, step: 0.1, answer: 16.88,
    answerLabel: { gu: "16.88 લાખ", en: "16.88 lakh" },
    why: { gu: "25.81 લાખ હેક્ટર જમીન માઇક્રો ઇરિગેશન હેઠળ.", en: "25.81 lakh hectares under micro-irrigation." },
    source: { gu: "4-વર્ષ પુસ્તિકા", en: "4-year booklet" },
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
