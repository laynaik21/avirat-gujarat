import type { T } from "@/lib/i18n";

/**
 * Leadership photos and messages. The team holds the rights to these photos.
 * Add the files to public/images/leaders and set `photo` (e.g. "/images/leaders/cm-portrait.jpg").
 * Quotes must be the leader's own published words, with the source and date.
 */
export type Leader = { id: "cm" | "pm"; role: T; name: T; photo: string | null; focus?: string; quote: T; source: T };

export const leaders: Leader[] = [
  {
    id: "pm",
    role: { gu: "પ્રધાનમંત્રી", en: "Prime Minister" },
    name: { gu: "નરેન્દ્ર મોદી", en: "Narendra Modi" },
    photo: "/images/leaders/pm-speech.jpg",
    focus: "62% 45%",
    // Original Gujarati and the official English rendering, both on pmindia.gov.in (address at Vav-Tharad, 31 March 2026)
    quote: {
      gu: "ગુજરાતની સૌથી મોટી તાકાત છે કે તેણે સતત 25 વર્ષથી વિકાસના મહાઅભિયાનને અટકવા દીધું નથી.",
      en: "The biggest strength of Gujarat is that it has not let the grand campaign of development stop continuously for 25 years.",
    },
    source: { gu: "વાવ-થરાદ, 31 માર્ચ 2026 · pmindia.gov.in", en: "Vav-Tharad, 31 March 2026 · pmindia.gov.in" },
  },
  {
    id: "cm",
    role: { gu: "મુખ્યમંત્રી, ગુજરાત", en: "Chief Minister of Gujarat" },
    name: { gu: "ભૂપેન્દ્ર પટેલ", en: "Bhupendra Patel" },
    photo: "/images/leaders/cm.jpg",
    focus: "center 75%",
    // English as reported by PTI (Vikas Saptah, Gandhinagar, 14 Oct 2024). Gujarati is our rendering until the CMO original is confirmed.
    quote: {
      gu: "મને વિશ્વાસ છે કે 2047 સુધીમાં આપણે વિકસિત ગુજરાત થકી વિકસિત ભારત સિદ્ધ કરીશું, અને ભારતને વિકસિત બનાવવામાં ગુજરાત અગ્રેસર રહેશે.",
      en: "I am certain that by 2047, we will achieve Viksit Bharat through Viksit Gujarat, and Gujarat will be at the forefront of making India developed.",
    },
    source: { gu: "વિકાસ સપ્તાહ, ગાંધીનગર, 14 ઑક્ટોબર 2024", en: "Vikas Saptah, Gandhinagar, 14 October 2024" },
  },
];
