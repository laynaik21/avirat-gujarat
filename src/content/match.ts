import type { T } from "@/lib/i18n";

export type MatchItem = {
  id: string;
  title: T;
  hint: T;
  /** accepted district slugs (some places span districts) */
  answers: string[];
  kind: "industry" | "heritage" | "faith" | "nature" | "history";
};

/** Question bank for "જિલ્લો ઓળખો". Each round draws 8 at random. */
export const matchItems: MatchItem[] = [
  { id: "c295", kind: "industry", title: { gu: "C-295 વિમાન", en: "C-295 aircraft" }, hint: { gu: "ભારતની પ્રથમ ખાનગી લશ્કરી વિમાન એસેમ્બલી લાઇન", en: "India's first private military aircraft assembly line" }, answers: ["vadodara"] },
  { id: "diamond", kind: "industry", title: { gu: "હીરા ઉદ્યોગ", en: "Diamond industry" }, hint: { gu: "દુનિયાના મોટા ભાગના હીરા અહીં કપાય છે", en: "Most of the world's diamonds are cut here" }, answers: ["surat"] },
  { id: "ceramic", kind: "industry", title: { gu: "સિરામિક ટાઇલ્સ", en: "Ceramic tiles" }, hint: { gu: "દેશનું સિરામિક હબ", en: "India's ceramic hub" }, answers: ["morbi"] },
  { id: "refinery", kind: "industry", title: { gu: "વિશાળ ઓઇલ રિફાઇનરી", en: "Giant oil refinery" }, hint: { gu: "દુનિયાના સૌથી મોટા રિફાઇનરી સંકુલોમાંનું એક", en: "One of the world's largest refinery complexes" }, answers: ["jamnagar"] },
  { id: "alang", kind: "industry", title: { gu: "અલંગ શિપ યાર્ડ", en: "Alang ship-recycling yard" }, hint: { gu: "દુનિયાનું મોટું જહાજ રિસાયકલિંગ કેન્દ્ર", en: "A major ship-recycling centre" }, answers: ["bhavnagar"] },
  { id: "gift", kind: "industry", title: { gu: "ગિફ્ટ સિટી", en: "GIFT City" }, hint: { gu: "દેશનું પ્રથમ IFSC", en: "India's first IFSC" }, answers: ["gandhinagar"] },
  { id: "amul", kind: "industry", title: { gu: "અમૂલ અને શ્વેત ક્રાંતિ", en: "Amul and the White Revolution" }, hint: { gu: "દૂધ સહકારી ચળવળનું જન્મસ્થાન", en: "Birthplace of the dairy cooperative movement" }, answers: ["anand"] },
  { id: "semicon", kind: "industry", title: { gu: "સેમિકન્ડક્ટર પ્લાન્ટ, સાણંદ", en: "Semiconductor plant, Sanand" }, hint: { gu: "ચિપ ઉત્પાદનનું નવું કેન્દ્ર", en: "A new chip-making centre" }, answers: ["ahmedabad"] },
  { id: "ranikivav", kind: "heritage", title: { gu: "રાણકી વાવ", en: "Rani ki Vav" }, hint: { gu: "UNESCO વિશ્વ વારસો, ₹100ની નોટ પર", en: "UNESCO World Heritage, on the ₹100 note" }, answers: ["patan"] },
  { id: "dholavira", kind: "heritage", title: { gu: "ધોળાવીરા", en: "Dholavira" }, hint: { gu: "હડપ્પન નગર, UNESCO વિશ્વ વારસો", en: "Harappan city, UNESCO World Heritage" }, answers: ["kutch"] },
  { id: "champaner", kind: "heritage", title: { gu: "ચાંપાનેર-પાવાગઢ", en: "Champaner-Pavagadh" }, hint: { gu: "UNESCO વિશ્વ વારસો પુરાતત્વ ઉદ્યાન", en: "UNESCO World Heritage archaeological park" }, answers: ["panchmahal"] },
  { id: "heritagecity", kind: "heritage", title: { gu: "ભારતનું પ્રથમ વિશ્વ વારસા શહેર", en: "India's first World Heritage City" }, hint: { gu: "પોળ અને ઐતિહાસિક દરવાજા", en: "Pols and historic gates" }, answers: ["ahmedabad"] },
  { id: "modhera", kind: "heritage", title: { gu: "મોઢેરા સૂર્ય મંદિર", en: "Modhera Sun Temple" }, hint: { gu: "દેશનું પ્રથમ સોલાર ગામ પણ અહીં", en: "Also home to India's first solar village" }, answers: ["mehsana"] },
  { id: "somnath", kind: "faith", title: { gu: "સોમનાથ મંદિર", en: "Somnath temple" }, hint: { gu: "પ્રથમ જ્યોતિર્લિંગ", en: "The first Jyotirlinga" }, answers: ["gir-somnath"] },
  { id: "dwarka", kind: "faith", title: { gu: "દ્વારકાધીશ મંદિર", en: "Dwarkadhish temple" }, hint: { gu: "ચાર ધામમાંનું એક", en: "One of the Char Dham" }, answers: ["devbhumi-dwarka"] },
  { id: "ambaji", kind: "faith", title: { gu: "અંબાજી મંદિર", en: "Ambaji temple" }, hint: { gu: "શક્તિપીઠ", en: "A Shaktipeeth" }, answers: ["banaskantha"] },
  { id: "palitana", kind: "faith", title: { gu: "પાલિતાણા જૈન દેરાસરો", en: "Palitana Jain temples" }, hint: { gu: "શેત્રુંજય પર્વત પર 800થી વધુ દેરાસરો", en: "Over 800 temples on Shatrunjaya hill" }, answers: ["bhavnagar"] },
  { id: "sou", kind: "history", title: { gu: "સ્ટેચ્યુ ઓફ યુનિટી", en: "Statue of Unity" }, hint: { gu: "દુનિયાની સૌથી ઊંચી પ્રતિમા", en: "The world's tallest statue" }, answers: ["narmada"] },
  { id: "gandhi", kind: "history", title: { gu: "ગાંધીજીનું જન્મસ્થાન", en: "Gandhiji's birthplace" }, hint: { gu: "કીર્તિ મંદિર", en: "Kirti Mandir" }, answers: ["porbandar"] },
  { id: "dandi", kind: "history", title: { gu: "દાંડી", en: "Dandi" }, hint: { gu: "મીઠાનો સત્યાગ્રહ અહીં પૂરો થયો", en: "Where the Salt March ended" }, answers: ["navsari"] },
  { id: "lions", kind: "nature", title: { gu: "એશિયાઈ સિંહ", en: "Asiatic lions" }, hint: { gu: "ગીર જંગલ", en: "The Gir forest" }, answers: ["junagadh", "gir-somnath", "amreli"] },
  { id: "saputara", kind: "nature", title: { gu: "સાપુતારા", en: "Saputara" }, hint: { gu: "ગુજરાતનું હિલ સ્ટેશન", en: "Gujarat's hill station" }, answers: ["dang"] },
  { id: "whiterann", kind: "nature", title: { gu: "સફેદ રણ", en: "The White Rann" }, hint: { gu: "રણોત્સવ", en: "Rann Utsav" }, answers: ["kutch"] },
  { id: "blackbuck", kind: "nature", title: { gu: "કાળિયાર રાષ્ટ્રીય ઉદ્યાન", en: "Blackbuck National Park" }, hint: { gu: "વેળાવદર", en: "Velavadar" }, answers: ["bhavnagar"] },
  { id: "shivrajpur", kind: "nature", title: { gu: "શિવરાજપુર બીચ", en: "Shivrajpur beach" }, hint: { gu: "બ્લુ ફ્લેગ બીચ", en: "A Blue Flag beach" }, answers: ["devbhumi-dwarka"] },
  { id: "tarnetar", kind: "history", title: { gu: "તરણેતરનો મેળો", en: "Tarnetar fair" }, hint: { gu: "રંગબેરંગી છત્રીઓનો મેળો", en: "The fair of embroidered umbrellas" }, answers: ["surendranagar"] },
];

export const ROUND_SIZE = 8;
