import type { T } from "@/lib/i18n";
import { northPages } from "./districtPages.north";
import { centralPages } from "./districtPages.central";
import { saurashtraPages } from "./districtPages.saurashtra";
import { southPages } from "./districtPages.south";

/**
 * District pages, one entry per district, following the agreed template
 * (district pages concept doc). Pilot districts: Kutch, Dang, Surat.
 * Any district without an entry gets the same page with the parts that
 * come from shared data (map, places, CMO state figures) and a "coming soon" note.
 */

export type IdentityKind = "heritage" | "industry" | "nature" | "culture" | "craft" | "farming";
export type Identity = { kind: IdentityKind; title: T; body: T; image?: string; alt?: string };
export type Project = { title: T; body: T; status: "done" | "ongoing" | "planned"; source: string };
export type QuizQ = { q: T; options: T[]; answer: number; why: T };
export type Taluka = { name: T; line?: T };

export type DistrictPage = {
  tagline: T;
  heroImage: string;
  heroAlt: string;
  facts: { value: T; label: T }[];
  identity: Identity[];
  /** district numbers for "4 years of change"; empty until the data mining fills them */
  changes: { value: T; label: T; source: string }[];
  projects: Project[];
  economy: { title: T; body: T }[];
  crafts: T[];
  fairs: T[];
  food: T[];
  talukas: Taluka[];
  quiz: QuizQ[];
  neighbours: string[];
};

export const t = (gu: string, en: string): T => ({ gu, en });

export const KIND_LABEL: Record<IdentityKind, T> = {
  heritage: t("વારસો", "Heritage"),
  industry: t("ઉદ્યોગ", "Industry"),
  nature: t("કુદરત", "Nature"),
  culture: t("સંસ્કૃતિ", "Culture"),
  craft: t("કળા", "Craft"),
  farming: t("ખેતી", "Farming"),
};

/** State-wide headline figures from the CMO's four-year data points (2022–2026), shown on every district page. */
export const STATE_STRIP: { value: T; label: T }[] = [
  { value: t("₹4.08 લાખ કરોડ", "₹4.08 lakh crore"), label: t("રાજ્યનું અત્યાર સુધીનું સૌથી મોટું બજેટ", "The state's largest budget ever") },
  { value: t("37.22% → 2.35%", "37.22% → 2.35%"), label: t("ધો. 1-8 ડ્રોપઆઉટ રેટ (2001-02 → 2024-25)", "Class 1–8 dropout rate (2001-02 → 2024-25)") },
  { value: t("8.39 લાખ", "8.39 lakh"), label: t("લખપતિ દીદી", "Lakhpati Didis") },
  { value: t("6", "6"), label: t("મંજૂર સેમિકન્ડક્ટર પ્લાન્ટ, દેશમાં સૌથી વધુ", "Semiconductor plants approved, the most of any state") },
  { value: t("2,649", "2,649"), label: t("અમૃત સરોવર પૂર્ણ (લક્ષ્યાંકના 107%)", "Amrit Sarovars completed (107% of target)") },
];
export const STATE_SOURCE = "CMO Gujarat, ચાર વર્ષ, એક વિઝન (2022–2026)";

const pilotPages: Record<string, DistrictPage> = {
  kutch: {
    tagline: t("સફેદ રણ અને સૂર્ય ઊર્જાનો જિલ્લો", "The land of the White Rann and the sun's energy"),
    heroImage: "/images/k_road.jpg",
    heroAlt: "Khavda to Dholavira road across the Rann of Kutch at sunset",
    facts: [
      { value: t("ભુજ", "Bhuj"), label: t("જિલ્લા મથક", "Headquarters") },
      { value: t("10", "10"), label: t("તાલુકા", "Talukas") },
      { value: t("20.92 લાખ", "20.92 lakh"), label: t("વસ્તી (2011)", "Population (2011)") },
      { value: t("45,674 ચો.કિ.મી.", "45,674 sq km"), label: t("દેશનો સૌથી મોટો જિલ્લો", "India's largest district") },
    ],
    identity: [
      { kind: "heritage", title: t("ધોળાવીરા", "Dholavira"), body: t("ખદીર બેટ પરનું હડપ્પન નગર, 2021માં યુનેસ્કો વિશ્વ વારસો.", "A Harappan city on Khadir Bet, a UNESCO World Heritage Site since 2021."), image: "/places/p061.webp", alt: "Dholavira ruins" },
      { kind: "nature", title: t("સફેદ રણ", "The White Rann"), body: t("ધોરડો: UN Tourismનું શ્રેષ્ઠ પ્રવાસન ગામ (2023).", "Dhordo: UN Tourism's Best Tourism Village (2023)."), image: "/places/p141.webp", alt: "The White Rann of Kutch" },
      { kind: "industry", title: t("બંદરો અને ઊર્જા", "Ports and energy"), body: t("દીનદયાળ (કંડલા) અને મુન્દ્રા બંદર, ખાવડા રિન્યુએબલ એનર્જી પાર્ક.", "Deendayal (Kandla) and Mundra ports, and the Khavda renewable energy park."), image: "/images/k_port.jpg", alt: "Port cranes in Kutch" },
      { kind: "nature", title: t("છારી-ઢંઢ", "Chhari-Dhand"), body: t("બન્ની ઘાસભૂમિ પાસેનું વેટલેન્ડ, ગુજરાતની પાંચમી રામસર સાઇટ.", "A wetland at the edge of Banni grassland, Gujarat's fifth Ramsar site."), image: "/places/p114.webp", alt: "Chhari-Dhand wetland" },
      { kind: "craft", title: t("અજરખ અને રોગાન", "Ajrakh and Rogan"), body: t("અજરખપુરનું છાપકામ અને નિરોણાની રોગાન કળા.", "Ajrakh block printing from Ajrakhpur and Rogan art from Nirona."), image: "/places/p097.webp", alt: "LLDC crafts museum, Ajrakhpur" },
    ],
    changes: [],
    projects: [
      { title: t("ખાવડા રિન્યુએબલ એનર્જી પાર્ક", "Khavda renewable energy park"), body: t("રણમાં સૌર અને પવન ઊર્જાનો મોટો પાર્ક.", "A large solar and wind energy park in the Rann."), status: "ongoing", source: "Energy & Petrochemicals Dept., Gujarat" },
      { title: t("છારી-ઢંઢ રામસર સાઇટ", "Chhari-Dhand Ramsar site"), body: t("ગુજરાતની પાંચમી રામસર સાઇટ તરીકે જાહેર.", "Declared Gujarat's fifth Ramsar site."), status: "done", source: STATE_SOURCE },
      { title: t("વલસાડથી કચ્છ કોસ્ટલ હાઇવે", "Valsad to Kutch coastal highway"), body: t("દરિયાકાંઠાના જિલ્લાઓને જોડતો હાઇવે; ₹1,018 કરોડનાં કામ પ્રગતિમાં.", "A highway linking the coastal districts; ₹1,018 crore of works under way."), status: "ongoing", source: STATE_SOURCE },
    ],
    economy: [
      { title: t("બંદરો", "Ports"), body: t("દીનદયાળ (કંડલા) અને મુન્દ્રા: દેશના વેપારનો મોટો દરવાજો.", "Deendayal (Kandla) and Mundra: a major gateway for India's trade.") },
      { title: t("પુનઃપ્રાપ્ય ઊર્જા", "Renewable energy"), body: t("ખાવડા પાર્ક અને પવનચક્કીઓ.", "The Khavda park and wind farms.") },
      { title: t("મીઠું", "Salt"), body: t("રણ અને દરિયાકાંઠે મીઠું; અગરિયા પરિવારોની આજીવિકા.", "Salt from the Rann and the coast; the livelihood of Agariya families.") },
      { title: t("ખેતી અને પશુપાલન", "Farming and livestock"), body: t("ખારેક, કેરી, દાડમ; ઊંટ અને બન્નીની ભેંસ.", "Dates, mangoes and pomegranates; camels and Banni buffaloes.") },
    ],
    crafts: [t("અજરખ છાપકામ", "Ajrakh printing"), t("રોગાન કળા", "Rogan art"), t("કચ્છી ભરતકામ", "Kutchi embroidery"), t("બાંધણી", "Bandhani"), t("ભૂંગા", "Bhunga homes"), t("ચાંદીકામ", "Silverwork")],
    fairs: [t("રણોત્સવ", "Rann Utsav")],
    food: [t("દાબેલી", "Dabeli"), t("કચ્છી ખારેક", "Kutchi dates")],
    talukas: [
      { name: t("ભુજ", "Bhuj"), line: t("જિલ્લા મથક; ધોરડો અને સફેદ રણ", "District HQ; Dhordo and the White Rann") },
      { name: t("અંજાર", "Anjar") },
      { name: t("ગાંધીધામ", "Gandhidham"), line: t("દીનદયાળ (કંડલા) બંદર", "Deendayal (Kandla) port") },
      { name: t("મુન્દ્રા", "Mundra"), line: t("મુન્દ્રા બંદર", "Mundra port") },
      { name: t("માંડવી", "Mandvi"), line: t("બીચ અને વહાણવટું", "Beach and boat-building") },
      { name: t("ભચાઉ", "Bhachau"), line: t("ધોળાવીરા (ખદીર બેટ)", "Dholavira (Khadir Bet)") },
      { name: t("રાપર", "Rapar"), line: t("વાગડ પ્રદેશ", "The Vagad region") },
      { name: t("નખત્રાણા", "Nakhatrana"), line: t("નિરોણાની રોગાન કળા", "Rogan art of Nirona") },
      { name: t("અબડાસા", "Abdasa"), line: t("નલિયા ઘોરાડ અભયારણ્ય", "Naliya bustard sanctuary") },
      { name: t("લખપત", "Lakhpat"), line: t("લખપત કિલ્લો, નારાયણ સરોવર, કોટેશ્વર", "Lakhpat fort, Narayan Sarovar, Koteshwar") },
    ],
    quiz: [
      { q: t("ધોળાવીરાને યુનેસ્કો વિશ્વ વારસો ક્યારે જાહેર કરાયું?", "When was Dholavira declared a UNESCO World Heritage Site?"), options: [t("2014", "2014"), t("2021", "2021"), t("2004", "2004"), t("2017", "2017")], answer: 1, why: t("2021માં: ગુજરાતનું ચોથું વિશ્વ વારસા સ્થળ.", "In 2021: Gujarat's fourth World Heritage Site.") },
      { q: t("UN Tourismએ 2023માં કચ્છના કયા ગામને શ્રેષ્ઠ પ્રવાસન ગામ જાહેર કર્યું?", "Which Kutch village did UN Tourism name a Best Tourism Village in 2023?"), options: [t("ધોરડો", "Dhordo"), t("નિરોણા", "Nirona"), t("હોડકા", "Hodka"), t("ખાવડા", "Khavda")], answer: 0, why: t("ધોરડો, સફેદ રણના કાંઠે, જ્યાં રણોત્સવ થાય છે.", "Dhordo, on the edge of the White Rann, where the Rann Utsav is held.") },
      { q: t("રોગાન કળા માટે જાણીતું ગામ કયું?", "Which village is known for Rogan art?"), options: [t("અજરખપુર", "Ajrakhpur"), t("ભુજોડી", "Bhujodi"), t("નિરોણા", "Nirona"), t("માંડવી", "Mandvi")], answer: 2, why: t("નિરોણા (નખત્રાણા તાલુકો): દિવેલના તેલમાંથી બનતા રંગથી કાપડ પર ચિત્ર.", "Nirona (Nakhatrana taluka): painting on cloth with a paint made from castor oil.") },
    ],
    neighbours: ["vav-tharad", "banaskantha", "patan", "surendranagar", "morbi"],
  },

  dang: {
    tagline: t("ડુંગર, જંગલ અને પ્રાકૃતિક ખેતીનો જિલ્લો", "The land of hills, forests and natural farming"),
    heroImage: "/images/d_dang.jpg",
    heroAlt: "Saputara hills",
    facts: [
      { value: t("આહવા", "Ahwa"), label: t("જિલ્લા મથક", "Headquarters") },
      { value: t("3", "3"), label: t("તાલુકા", "Talukas") },
      { value: t("2.28 લાખ", "2.28 lakh"), label: t("વસ્તી (2011)", "Population (2011)") },
      { value: t("100%", "100%"), label: t("પ્રાકૃતિક ખેતી", "Natural farming") },
    ],
    identity: [
      { kind: "farming", title: t("100% પ્રાકૃતિક ખેતી", "100% natural farming"), body: t("રાજ્યનો સૌપ્રથમ 100% પ્રાકૃતિક ખેતી કરતો જિલ્લો.", "The state's first district to farm 100% naturally.") },
      { kind: "nature", title: t("સાપુતારા", "Saputara"), body: t("ગુજરાતનું હિલ સ્ટેશન: તળાવ, ટેબલ પોઇન્ટ અને સનસેટ પોઇન્ટ.", "Gujarat's hill station: the lake, Table Point and Sunset Point."), image: "/places/p144.webp", alt: "Saputara" },
      { kind: "nature", title: t("ગીરા ધોધ", "Gira Falls"), body: t("ચોમાસામાં ઝગમગતો ધોધ, વઘઈ પાસે.", "A waterfall at its best in the monsoon, near Waghai."), image: "/places/p145.webp", alt: "Gira waterfalls" },
      { kind: "culture", title: t("ડાંગ દરબાર", "Dang Darbar"), body: t("હોળી પહેલાં આહવામાં ભરાતો આદિવાસી મેળો.", "A tribal fair held in Ahwa before Holi."), image: "/places/p176.webp", alt: "Dang Darbar" },
      { kind: "nature", title: t("પૂર્ણા અભયારણ્ય", "Purna Sanctuary"), body: t("ગાઢ સાગ અને વાંસનાં જંગલ.", "Dense teak and bamboo forests."), image: "/places/p117.webp", alt: "Purna Wildlife Sanctuary" },
    ],
    changes: [
      { value: t("100%", "100%"), label: t("પ્રાકૃતિક ખેતી કરતો જિલ્લો", "District farming naturally"), source: STATE_SOURCE },
    ],
    projects: [
      { title: t("સૌપ્રથમ 100% પ્રાકૃતિક ખેતી જિલ્લો", "First 100% natural farming district"), body: t("ડાંગના બધા ખેડૂતો રસાયણ વગરની ખેતી તરફ.", "Every farmer in Dang moved to chemical-free farming."), status: "done", source: STATE_SOURCE },
      { title: t("પોષણ સુધા યોજના", "Poshan Sudha scheme"), body: t("ગુજરાતના તમામ 14 આદિજાતિ જિલ્લાઓમાં અમલી.", "Running in all 14 tribal districts of Gujarat."), status: "done", source: STATE_SOURCE },
    ],
    economy: [
      { title: t("પ્રાકૃતિક ખેતી", "Natural farming"), body: t("ડાંગર, નાગલી (રાગી) અને કઠોળ, રસાયણ વગર.", "Rice, nagli (finger millet) and pulses, grown without chemicals.") },
      { title: t("વન પેદાશ", "Forest produce"), body: t("વાંસ, મધ અને ઔષધીય વનસ્પતિ.", "Bamboo, honey and medicinal plants.") },
      { title: t("પ્રવાસન", "Tourism"), body: t("સાપુતારા અને ધોધ: ચોમાસાનું મુખ્ય પ્રવાસ સ્થળ.", "Saputara and the waterfalls: a monsoon favourite.") },
    ],
    crafts: [t("વાંસકામ", "Bamboo craft"), t("આદિવાસી નૃત્ય", "Tribal dance")],
    fairs: [t("ડાંગ દરબાર", "Dang Darbar"), t("સાપુતારા મોન્સૂન ફેસ્ટિવલ", "Saputara Monsoon Festival")],
    food: [t("નાગલીના રોટલા", "Nagli rotla")],
    talukas: [
      { name: t("આહવા", "Ahwa"), line: t("જિલ્લા મથક; ડાંગ દરબાર", "District HQ; Dang Darbar") },
      { name: t("વઘઈ", "Waghai"), line: t("વઘઈ બોટનિકલ ગાર્ડન, ગીરા ધોધ", "Waghai Botanical Garden, Gira Falls") },
      { name: t("સુબીર", "Subir"), line: t("શબરી ધામ", "Shabari Dham") },
    ],
    quiz: [
      { q: t("ડાંગ રાજ્યનો સૌપ્રથમ કયો જિલ્લો બન્યો?", "Dang became the state's first district to do what?"), options: [t("100% સોલર ગામો", "100% solar villages"), t("100% પ્રાકૃતિક ખેતી", "100% natural farming"), t("100% નળ જોડાણ", "100% tap connections"), t("100% ડિજિટલ શાળાઓ", "100% digital schools")], answer: 1, why: t("ડાંગ 100% પ્રાકૃતિક ખેતી કરતો રાજ્યનો સૌપ્રથમ જિલ્લો બન્યો.", "Dang became the state's first district to farm 100% naturally.") },
      { q: t("ગુજરાતનું હિલ સ્ટેશન સાપુતારા કયા જિલ્લામાં છે?", "Which district is Gujarat's hill station Saputara in?"), options: [t("વલસાડ", "Valsad"), t("તાપી", "Tapi"), t("ડાંગ", "Dang"), t("નવસારી", "Navsari")], answer: 2, why: t("સાપુતારા ડાંગ જિલ્લામાં, સહ્યાદ્રિની ટેકરીઓ પર છે.", "Saputara is in Dang, in the Sahyadri hills.") },
      { q: t("ડાંગ દરબાર કયા તહેવાર પહેલાં ભરાય છે?", "Dang Darbar is held before which festival?"), options: [t("દિવાળી", "Diwali"), t("ઉત્તરાયણ", "Uttarayan"), t("નવરાત્રિ", "Navratri"), t("હોળી", "Holi")], answer: 3, why: t("હોળી પહેલાં આહવામાં ભરાતો આ મેળો ડાંગની આદિવાસી સંસ્કૃતિની ઉજવણી છે.", "Held in Ahwa before Holi, it celebrates Dang's tribal culture.") },
    ],
    neighbours: ["tapi", "navsari", "valsad"],
  },

  surat: {
    tagline: t("હીરા, કાપડ અને ઉદ્યમનો જિલ્લો", "The land of diamonds, textiles and enterprise"),
    heroImage: "/images/d_surat.jpg",
    heroAlt: "Dumas beach, Surat",
    facts: [
      { value: t("સુરત", "Surat"), label: t("જિલ્લા મથક", "Headquarters") },
      { value: t("12", "12"), label: t("તાલુકા", "Talukas") },
      { value: t("60.81 લાખ", "60.81 lakh"), label: t("વસ્તી (2011)", "Population (2011)") },
      { value: t("ડાયમંડ સિટી", "Diamond City"), label: t("ઓળખ", "Known as") },
    ],
    identity: [
      { kind: "industry", title: t("હીરા", "Diamonds"), body: t("દુનિયાના હીરા ઘસવા અને પોલિશ કરવાનું મોટું કેન્દ્ર.", "One of the world's great centres for cutting and polishing diamonds.") },
      { kind: "industry", title: t("કાપડ", "Textiles"), body: t("સિન્થેટિક કાપડ અને વણાટનું દેશનું મોટું કેન્દ્ર.", "One of India's biggest hubs for synthetic textiles and weaving."), image: "/images/loom.jpg", alt: "A weaver at a loom" },
      { kind: "craft", title: t("સુરતી જરી", "Surat zari"), body: t("સોના-ચાંદી જેવા દોરાનું જરીકામ, GI ટેગ સાથે.", "Gold and silver-thread zari work, with a GI tag.") },
      { kind: "heritage", title: t("સુરતનો કિલ્લો", "Surat Castle"), body: t("તાપી કાંઠે 16મી સદીનો કિલ્લો.", "A 16th-century fort on the Tapi."), image: "/places/p057.webp", alt: "Surat Castle" },
      { kind: "nature", title: t("ડુમસ અને સુવાલી", "Dumas and Suvali"), body: t("અરબી સમુદ્રના કાંઠા, શહેરથી થોડી મિનિટો.", "Arabian Sea beaches a short drive from the city."), image: "/places/p137.webp", alt: "Dumas beach" },
    ],
    changes: [
      { value: t("~2 લાખ", "~2 lakh"), label: t("અન્ન સુરક્ષા અભિયાનમાં લાભાર્થીઓ (માર્ચ 2025)", "Beneficiaries reached in the food security drive (March 2025)"), source: STATE_SOURCE },
      { value: t("₹550 કરોડ", "₹550 crore"), label: t("પૂર પછી કામદારો, નાના ઉદ્યોગો અને વેપારીઓ માટે પેકેજ", "Package after the floods for workers, small industries and traders"), source: STATE_SOURCE },
    ],
    projects: [
      { title: t("સુરત મેટ્રો", "Surat Metro"), body: t("2026-27ના બજેટમાં અમદાવાદ અને સુરત મેટ્રો માટે ₹2,217 કરોડ.", "₹2,217 crore for the Ahmedabad and Surat metros in the 2026-27 budget."), status: "ongoing", source: "Gujarat Budget 2026-27" },
      { title: t("અન્ન સુરક્ષા સંતૃપ્તિ અભિયાન", "Food security saturation drive"), body: t("લગભગ 2,00,000 પાત્ર લાભાર્થીઓ સુધી લાભ.", "Benefits delivered to about 2,00,000 eligible people."), status: "done", source: STATE_SOURCE },
      { title: t("બારડોલી સેટેલાઇટ ટાઉન", "Bardoli satellite town"), body: t("સુરત પરનું દબાણ ઘટાડવા નવું સેટેલાઇટ ટાઉન.", "A new satellite town to ease the pressure on Surat."), status: "planned", source: STATE_SOURCE },
    ],
    economy: [
      { title: t("હીરા ઉદ્યોગ", "Diamond industry"), body: t("ઘસાઈ, પોલિશ અને વેપાર; સુરત ડાયમંડ બુર્સ.", "Cutting, polishing and trading; the Surat Diamond Bourse.") },
      { title: t("કાપડ ઉદ્યોગ", "Textile industry"), body: t("વણાટ, પ્રોસેસિંગ અને કાપડ બજાર.", "Weaving, processing and the textile markets.") },
      { title: t("હજીરા", "Hazira"), body: t("બંદર, સ્ટીલ, પેટ્રોકેમિકલ અને ઊર્જા એકમો.", "Port, steel, petrochemical and energy units.") },
      { title: t("ખેતી", "Farming"), body: t("શેરડી અને ડાંગર; સહકારી ખાંડ મિલો.", "Sugarcane and rice; cooperative sugar mills.") },
    ],
    crafts: [t("સુરતી જરી", "Surat zari"), t("હીરા કારીગરી", "Diamond craftsmanship")],
    fairs: [],
    food: [t("લોચો", "Locho"), t("ઘારી", "Ghari"), t("ઉંધિયું", "Undhiyu")],
    talukas: [
      { name: t("સુરત શહેર", "Surat City"), line: t("હીરા અને કાપડ", "Diamonds and textiles") },
      { name: t("ચોર્યાસી", "Choryasi"), line: t("હજીરા બંદર અને ઉદ્યોગ", "Hazira port and industry") },
      { name: t("ઓલપાડ", "Olpad") },
      { name: t("કામરેજ", "Kamrej") },
      { name: t("પલસાણા", "Palsana") },
      { name: t("બારડોલી", "Bardoli"), line: t("બારડોલી સત્યાગ્રહ (1928)", "The Bardoli Satyagraha (1928)") },
      { name: t("મહુવા", "Mahuva") },
      { name: t("માંડવી", "Mandvi") },
      { name: t("માંગરોળ", "Mangrol") },
      { name: t("ઉમરપાડા", "Umarpada") },
      { name: t("અરેઠ", "Areth"), line: t("2025માં માંડવીમાંથી બનેલો નવો તાલુકો", "A new taluka carved out of Mandvi in 2025") },
      { name: t("અંબિકા", "Ambika"), line: t("2025માં મહુવામાંથી બનેલો નવો તાલુકો; મથક વાલવડા", "A new taluka carved out of Mahuva in 2025; HQ Valvada") },
    ],
    quiz: [
      { q: t("સુરત દુનિયામાં શેના માટે જાણીતું છે?", "What is Surat known for around the world?"), options: [t("ચા", "Tea"), t("હીરા ઘસવા અને પોલિશ", "Cutting and polishing diamonds"), t("કાજુ", "Cashews"), t("ચોખા", "Rice")], answer: 1, why: t("સુરત હીરા ઘસવા-પોલિશ કરવાનું દુનિયાનું મોટું કેન્દ્ર છે.", "Surat is one of the world's great diamond-cutting and polishing centres.") },
      { q: t("બારડોલી સત્યાગ્રહ (1928) પછી વલ્લભભાઈ પટેલને કયું બિરુદ મળ્યું?", "After the Bardoli Satyagraha (1928), what title did Vallabhbhai Patel get?"), options: [t("લોકમાન્ય", "Lokmanya"), t("બાપુ", "Bapu"), t("સરદાર", "Sardar"), t("દેશબંધુ", "Deshbandhu")], answer: 2, why: t("બારડોલીના ખેડૂતોએ તેમને 'સરદાર' કહ્યા.", "The farmers of Bardoli called him 'Sardar'.") },
      { q: t("2026-27ના બજેટમાં સુરત સાથે કયા શહેરની મેટ્રો માટે ₹2,217 કરોડ છે?", "In the 2026-27 budget, ₹2,217 crore goes to the metro in Surat and which other city?"), options: [t("રાજકોટ", "Rajkot"), t("વડોદરા", "Vadodara"), t("અમદાવાદ", "Ahmedabad"), t("ગાંધીનગર", "Gandhinagar")], answer: 2, why: t("અમદાવાદ અને સુરત મેટ્રો માટે ₹2,217 કરોડની જોગવાઈ.", "₹2,217 crore is provided for the Ahmedabad and Surat metros.") },
    ],
    neighbours: ["bharuch", "narmada", "tapi", "navsari"],
  },
};

export const districtPages: Record<string, DistrictPage> = { ...pilotPages, ...northPages, ...centralPages, ...saurashtraPages, ...southPages };
