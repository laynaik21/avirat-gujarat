import type { T } from "@/lib/i18n";

export type DevSquare = { id: string; icon: string; label: T; src: string };

/**
 * "My Gujarat" development bingo: 25 government schemes and projects a person may have used or seen.
 * Every square is a scheme or project in the research sheet, with its source code.
 */
export const DEV_SQUARES: DevSquare[] = [
  { id: "d108", icon: "🚑", label: { gu: "108 એમ્બ્યુલન્સ જોઈ કે બોલાવી", en: "Seen or called a 108 ambulance" }, src: "PB2627" },
  { id: "dmetro", icon: "🚇", label: { gu: "મેટ્રોમાં મુસાફરી કરી", en: "Ridden the metro" }, src: "PMINDIA-METRO" },
  { id: "dsou", icon: "🇮🇳", label: { gu: "સ્ટેચ્યૂ ઑફ યુનિટી જોયું", en: "Seen the Statue of Unity" }, src: "PIB1551416" },
  { id: "dssp", icon: "🌊", label: { gu: "સરદાર સરોવર ડેમ જોયો", en: "Seen Sardar Sarovar Dam" }, src: "SER2526" },
  { id: "dtap", icon: "🚰", label: { gu: "ગામના ઘરમાં નળથી પાણી", en: "Tap water at a village home" }, src: "PIBJJM2022" },
  { id: "dsolar", icon: "☀️", label: { gu: "છત પર સોલાર પેનલ", en: "Rooftop solar on a home" }, src: "SER2526" },
  { id: "dcard", icon: "🏥", label: { gu: "આયુષ્માન / મા કાર્ડ છે", en: "Have an Ayushman / MA card" }, src: "SER2526" },
  { id: "dbus", icon: "🚌", label: { gu: "નવી ST બસમાં મુસાફરી", en: "Travelled in a new ST bus" }, src: "SER2526" },
  { id: "ddigital", icon: "💻", label: { gu: "ડિજિટલ ગુજરાત પર સેવા લીધી", en: "Used Digital Gujarat online" }, src: "SER2122" },
  { id: "dsetu", icon: "🏛️", label: { gu: "પંચાયતમાં ડિજિટલ સેવા સેતુ", en: "Used Digital Seva Setu at the panchayat" }, src: "SER2526" },
  { id: "dswagat", icon: "📨", label: { gu: "સ્વાગતમાં રજૂઆત કરી", en: "Raised a matter on SWAGAT" }, src: "SWAGATSITE" },
  { id: "dcanal", icon: "🏞️", label: { gu: "નર્મદા નહેર જોઈ", en: "Seen a Narmada canal" }, src: "SER2122" },
  { id: "droad", icon: "🛣️", label: { gu: "ગામનો રસ્તો પાકો બન્યો", en: "A village road made pakka" }, src: "SER2526" },
  { id: "dpond", icon: "💧", label: { gu: "ગામનું તળાવ ઊંડું થયું", en: "A village pond deepened" }, src: "SER2526" },
  { id: "ddrip", icon: "🌱", label: { gu: "ખેતરમાં ટપક સિંચાઈ", en: "Drip irrigation on a farm" }, src: "SER2526" },
  { id: "dkrushi", icon: "🌾", label: { gu: "કૃષિ મહોત્સવમાં ગયા", en: "Been to a Krushi Mahotsav" }, src: "SER1617" },
  { id: "dpravesh", icon: "🎒", label: { gu: "શાળા પ્રવેશોત્સવ જોયો", en: "Seen a Shala Praveshotsav" }, src: "SER2526" },
  { id: "dbreakfast", icon: "🥣", label: { gu: "શાળામાં સવારનો નાસ્તો", en: "School breakfast scheme" }, src: "SER2526" },
  { id: "dnamo", icon: "📚", label: { gu: "નમો લક્ષ્મી સહાય", en: "Namo Lakshmi support" }, src: "SER2526" },
  { id: "dkhil", icon: "🚐", label: { gu: "ખિલખિલાટ વાન જોઈ", en: "Seen a Khilkhilat van" }, src: "SER2526" },
  { id: "dsolarpark", icon: "⚡", label: { gu: "સોલાર પાર્ક જોયો", en: "Seen a solar park" }, src: "SER1213" },
  { id: "dvibrant", icon: "🤝", label: { gu: "વાઇબ્રન્ટ ગુજરાત સમિટ વિશે જાણ્યું", en: "Followed a Vibrant Gujarat summit" }, src: "SER2526" },
  { id: "dgift", icon: "🏙️", label: { gu: "ગિફ્ટ સિટી જોયું", en: "Seen GIFT City" }, src: "SER2526" },
  { id: "dproperty", icon: "📜", label: { gu: "સ્વામિત્વ મિલકત કાર્ડ", en: "A SVAMITVA property card" }, src: "SER2526" },
  { id: "djobs", icon: "💼", label: { gu: "રોજગાર મેળામાં ગયા", en: "Been to a rozgar mela" }, src: "SER2526" },
];

export const DEV_SIZE = 5;
