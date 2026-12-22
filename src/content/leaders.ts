import type { T } from "@/lib/i18n";

/**
 * Leadership photos and messages. The team holds the rights to these photos.
 * Add the files to public/images/leaders and set `photo` (e.g. "/images/leaders/cm-portrait.jpg").
 * Quotes must be the leader's own published words, with the source and date.
 */
export type Leader = { id: "cm" | "pm"; role: T; name: T; photo: string | null; quote: T; source: T };

export const leaders: Leader[] = [
  {
    id: "pm",
    role: { gu: "પ્રધાનમંત્રી", en: "Prime Minister" },
    name: { gu: "[નામ]", en: "[Name]" },
    photo: null,
    quote: { gu: "[પ્રધાનમંત્રીનું ગુજરાતના વિકાસ વિશેનું પ્રકાશિત વિધાન]", en: "[The Prime Minister's published words on Gujarat's growth]" },
    source: { gu: "[સ્ત્રોત, તારીખ]", en: "[Source, date]" },
  },
  {
    id: "cm",
    role: { gu: "મુખ્યમંત્રી, ગુજરાત", en: "Chief Minister of Gujarat" },
    name: { gu: "ભૂપેન્દ્ર પટેલ", en: "Bhupendra Patel" },
    photo: "/images/leaders/cm.jpg",
    quote: { gu: "[મુખ્યમંત્રીનું ચાર વર્ષના વિકાસ વિશેનું પ્રકાશિત વિધાન]", en: "[The Chief Minister's published words on four years of growth]" },
    source: { gu: "[સ્ત્રોત, તારીખ]", en: "[Source, date]" },
  },
];
