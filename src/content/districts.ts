import type { T } from "@/lib/i18n";
import mapData from "./gujarat-map.json";

export type Region = "kutch" | "saurashtra" | "north" | "central" | "south";

export type DistrictBase = {
  slug: string;
  /** name as in the map data (2011 census outlines) */
  mapName: string;
  name: T;
  hq: T;
  region: Region;
};

export type DistrictDetail = {
  tagline: T;
  heroImage: string;
  heroAlt: string;
  facts: { value: T; label: T }[];
  talukas: T[];
  economy: { title: T; body: T; stat: T; image?: string; alt?: string; illustrative?: boolean }[];
  economyMore: { title: T; body: T }[];
  heritage: { title: T; body: T; image: string; alt: string; badge?: T }[];
  crafts: T[];
  tourism: { title: T; body: T; image: string; alt: string; tag: T }[];
  tourismMore: T[];
  neighbours: string[];
};

const d = (slug: string, mapName: string, gu: string, en: string, hqGu: string, hqEn: string, region: Region): DistrictBase => ({
  slug,
  mapName,
  name: { gu, en },
  hq: { gu: hqGu, en: hqEn },
  region,
});

/** All 34 districts. Vav-Tharad (carved out of Banaskantha in 2025) has no outline of its own in the 2011 map data yet, so maps show it as a pin. */
export const districts: DistrictBase[] = [
  d("ahmedabad", "Ahmadabad", "અમદાવાદ", "Ahmedabad", "અમદાવાદ", "Ahmedabad", "central"),
  d("amreli", "Amreli", "અમરેલી", "Amreli", "અમરેલી", "Amreli", "saurashtra"),
  d("anand", "Anand", "આણંદ", "Anand", "આણંદ", "Anand", "central"),
  d("aravalli", "Aravalli", "અરવલ્લી", "Aravalli", "મોડાસા", "Modasa", "north"),
  d("banaskantha", "Banas Kantha", "બનાસકાંઠા", "Banaskantha", "પાલનપુર", "Palanpur", "north"),
  d("bharuch", "Bharuch", "ભરૂચ", "Bharuch", "ભરૂચ", "Bharuch", "south"),
  d("bhavnagar", "Bhavnagar", "ભાવનગર", "Bhavnagar", "ભાવનગર", "Bhavnagar", "saurashtra"),
  d("botad", "Botad", "બોટાદ", "Botad", "બોટાદ", "Botad", "saurashtra"),
  d("chhota-udepur", "Chota Udaipur", "છોટા ઉદેપુર", "Chhota Udepur", "છોટા ઉદેપુર", "Chhota Udepur", "central"),
  d("devbhumi-dwarka", "Devbhumi Dwarka", "દેવભૂમિ દ્વારકા", "Devbhumi Dwarka", "ખંભાળિયા", "Khambhalia", "saurashtra"),
  d("dahod", "Dohad", "દાહોદ", "Dahod", "દાહોદ", "Dahod", "central"),
  d("gandhinagar", "Gandhinagar", "ગાંધીનગર", "Gandhinagar", "ગાંધીનગર", "Gandhinagar", "north"),
  d("gir-somnath", "Gir Somnath", "ગીર સોમનાથ", "Gir Somnath", "વેરાવળ", "Veraval", "saurashtra"),
  d("jamnagar", "Jamnagar", "જામનગર", "Jamnagar", "જામનગર", "Jamnagar", "saurashtra"),
  d("junagadh", "Junagadh", "જૂનાગઢ", "Junagadh", "જૂનાગઢ", "Junagadh", "saurashtra"),
  d("kutch", "Kachchh", "કચ્છ", "Kutch", "ભુજ", "Bhuj", "kutch"),
  d("kheda", "Kheda", "ખેડા", "Kheda", "નડિયાદ", "Nadiad", "central"),
  d("mehsana", "Mahesana", "મહેસાણા", "Mehsana", "મહેસાણા", "Mehsana", "north"),
  d("mahisagar", "Mahisagar", "મહીસાગર", "Mahisagar", "લુણાવાડા", "Lunawada", "central"),
  d("morbi", "Morbi", "મોરબી", "Morbi", "મોરબી", "Morbi", "saurashtra"),
  d("narmada", "Narmada", "નર્મદા", "Narmada", "રાજપીપળા", "Rajpipla", "south"),
  d("navsari", "Navsari", "નવસારી", "Navsari", "નવસારી", "Navsari", "south"),
  d("panchmahal", "Panch Mahals", "પંચમહાલ", "Panchmahal", "ગોધરા", "Godhra", "central"),
  d("patan", "Patan", "પાટણ", "Patan", "પાટણ", "Patan", "north"),
  d("porbandar", "Porbandar", "પોરબંદર", "Porbandar", "પોરબંદર", "Porbandar", "saurashtra"),
  d("rajkot", "Rajkot", "રાજકોટ", "Rajkot", "રાજકોટ", "Rajkot", "saurashtra"),
  d("sabarkantha", "Sabar Kantha", "સાબરકાંઠા", "Sabarkantha", "હિંમતનગર", "Himmatnagar", "north"),
  d("surat", "Surat", "સુરત", "Surat", "સુરત", "Surat", "south"),
  d("surendranagar", "Surendranagar", "સુરેન્દ્રનગર", "Surendranagar", "સુરેન્દ્રનગર", "Surendranagar", "saurashtra"),
  d("tapi", "Tapi", "તાપી", "Tapi", "વ્યારા", "Vyara", "south"),
  d("dang", "The Dangs", "ડાંગ", "Dang", "આહવા", "Ahwa", "south"),
  d("vadodara", "Vadodara", "વડોદરા", "Vadodara", "વડોદરા", "Vadodara", "central"),
  d("valsad", "Valsad", "વલસાડ", "Valsad", "વલસાડ", "Valsad", "south"),
  d("vav-tharad", "Vav-Tharad", "વાવ-થરાદ", "Vav-Tharad", "થરાદ", "Tharad", "north"),
];

/** Districts with no outline in the map data, drawn as a pin instead (map coordinates). */
export const mapPins: Record<string, { x: number; y: number }> = { "vav-tharad": { x: 583, y: 66 } };

export function getDistrict(slug: string) {
  return districts.find((x) => x.slug === slug);
}

export const sortedDistricts = (lang: "gu" | "en") =>
  [...districts].sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang === "gu" ? "gu" : "en"));

type MapEntry = { en: string; gu: string; d: string; cx: number; cy: number };
export const gujaratMap = {
  w: (mapData as { w: number }).w,
  h: (mapData as { h: number }).h,
  shapes: (mapData as { districts: MapEntry[] }).districts.map((m) => {
    const base = districts.find((x) => x.mapName === m.en);
    return { slug: base?.slug ?? m.en.toLowerCase(), d: m.d, cx: m.cx, cy: m.cy };
  }),
};

/** Short highlights shown on chips and on the home page district card. */
export const districtHighlights: Record<string, T> = {
  "vav-tharad": { gu: "નડાબેટ સીમા દર્શન અને નર્મદા કેનાલથી લીલો થયેલો રણકાંઠો", en: "The Nadabet border point and a desert edge turned green by Narmada canal water" },
  dang: { gu: "100% પ્રાકૃતિક ખેતી", en: "100% natural farming" },
  patan: { gu: "રાણકી વાવ", en: "Rani ki Vav" },
  kutch: { gu: "સફેદ રણ", en: "White Rann" },
  narmada: { gu: "સ્ટેચ્યુ ઓફ યુનિટી", en: "Statue of Unity" },
  "gir-somnath": { gu: "ગીર અને સોમનાથ", en: "Gir and Somnath" },
  gandhinagar: { gu: "ગિફ્ટ સિટી", en: "GIFT City" },
  mehsana: { gu: "મોઢેરા સૂર્ય મંદિર", en: "Modhera Sun Temple" },
};

const ph = (gu: string, en: string): T => ({ gu: `[${gu}]`, en: `[${en}]` });

/** Fully written district pages. Others use the generic template with placeholders. */
export const districtDetails: Record<string, DistrictDetail> = {
  kutch: {
    tagline: { gu: "રણ, બંદર, ઊર્જા અને કળાનો જિલ્લો.", en: "A district of desert, ports, energy and crafts." },
    heroImage: "/images/k_road.jpg",
    heroAlt: "Khavda to Dholavira road across the Rann of Kutch at sunset",
    facts: [
      { value: { gu: "ભુજ", en: "Bhuj" }, label: { gu: "જિલ્લા મથક", en: "Headquarters" } },
      { value: { gu: "10", en: "10" }, label: { gu: "તાલુકા", en: "Talukas" } },
      { value: { gu: "દેશમાં સૌથી મોટો", en: "India's largest" }, label: { gu: "વિસ્તારમાં જિલ્લો", en: "District by area" } },
      { value: ph("00 લાખ", "00 lakh"), label: { gu: "વસ્તી", en: "Population" } },
    ],
    talukas: [
      { gu: "ભુજ", en: "Bhuj" }, { gu: "અંજાર", en: "Anjar" }, { gu: "ગાંધીધામ", en: "Gandhidham" }, { gu: "મુન્દ્રા", en: "Mundra" }, { gu: "માંડવી", en: "Mandvi" },
      { gu: "ભચાઉ", en: "Bhachau" }, { gu: "રાપર", en: "Rapar" }, { gu: "નખત્રાણા", en: "Nakhatrana" }, { gu: "અબડાસા", en: "Abdasa" }, { gu: "લખપત", en: "Lakhpat" },
    ],
    economy: [
      { title: { gu: "બંદરો", en: "Ports" }, body: { gu: "દીનદયાળ (કંડલા) અને મુન્દ્રા: દેશના વેપારનો મોટો દરવાજો.", en: "Deendayal (Kandla) and Mundra: a major gateway for India's trade." }, stat: ph("000 MT કાર્ગો, 2025-26", "000 MT cargo, 2025-26"), image: "/images/k_port.jpg", alt: "Container ship at a port with cranes", illustrative: true },
      { title: { gu: "પુનઃપ્રાપ્ય ઊર્જા", en: "Renewable energy" }, body: { gu: "ખાવડા રિન્યુએબલ એનર્જી પાર્ક અને પવન-સૌર ઊર્જા.", en: "The Khavda renewable energy park, wind and solar." }, stat: ph("00 GW ક્ષમતા", "00 GW capacity"), image: "/images/k_wind.jpg", alt: "Wind turbines on dry grassland", illustrative: true },
      { title: { gu: "મીઠું", en: "Salt" }, body: { gu: "રણ અને દરિયાકાંઠે મીઠાનું ઉત્પાદન, અગરિયા પરિવારોની આજીવિકા.", en: "Salt from the Rann and the coast, a livelihood for Agariya families." }, stat: ph("રાજ્યના ઉત્પાદનમાં 00%", "00% of state output"), image: "/images/rann.jpg", alt: "White salt desert of the Rann of Kutch" },
    ],
    economyMore: [
      { title: { gu: "ખેતી અને બાગાયત", en: "Farming and horticulture" }, body: { gu: "ખારેક, કેરી, દાડમ અને ટપક સિંચાઈ. [મુખ્ય પાક ઉત્પાદન]", en: "Dates, mango, pomegranate and drip irrigation. [main crop output]" } },
      { title: { gu: "પશુપાલન અને ડેરી", en: "Livestock and dairy" }, body: { gu: "ઊંટ, ભેંસ અને બન્ની ઘાસભૂમિ. [દૂધ સંપાદન]", en: "Camels, buffalo and the Banni grasslands. [milk collection]" } },
      { title: { gu: "MSME અને હસ્તકલા", en: "MSMEs and crafts" }, body: { gu: "કારીગરોના એકમો અને નિકાસ. [ઉદ્યમ નોંધણી]", en: "Artisan units and exports. [Udyam registrations]" } },
      { title: { gu: "ખનિજ અને સિમેન્ટ", en: "Minerals and cement" }, body: ph("મુખ્ય ખનિજ / ઉદ્યોગ એકમો", "main minerals / industrial units") },
    ],
    heritage: [
      { title: { gu: "છતરડી, ભુજ", en: "Chhatardi, Bhuj" }, body: { gu: "કચ્છના રાજવી સ્મારકો: પથ્થરમાં કોતરેલો ઇતિહાસ.", en: "Royal memorials of Kutch: history carved in stone." }, image: "/images/k_chhatardi.jpg", alt: "Carved stone chhatardi memorials in Bhuj" },
      { title: { gu: "ધોળાવીરા", en: "Dholavira" }, body: { gu: "ખદીર બેટ પરનું હડપ્પન નગર, 2021માં વિશ્વ વારસા સ્થળ જાહેર.", en: "A Harappan city on Khadir island, a World Heritage Site since 2021." }, image: "/images/k_dholavira.jpg", alt: "Signboard at the Dholavira Harappan site", badge: { gu: "UNESCO વિશ્વ વારસો", en: "UNESCO World Heritage" } },
    ],
    crafts: [
      { gu: "અજરખ છાપકામ", en: "Ajrakh printing" }, { gu: "રોગાન કળા", en: "Rogan art" }, { gu: "કચ્છી ભરતકામ", en: "Kutchi embroidery" }, { gu: "બાંધણી", en: "Bandhani" },
      { gu: "ભૂંગા (પરંપરાગત ઘર)", en: "Bhunga (traditional homes)" }, { gu: "ચાંદીકામ", en: "Silverwork" }, { gu: "માટીકામ", en: "Pottery" },
    ],
    tourism: [
      { title: { gu: "સફેદ રણ અને રણોત્સવ", en: "White Rann and Rann Utsav" }, body: { gu: "ધોરડો: શ્રેષ્ઠ પ્રવાસન ગામ (UN Tourism, 2023).", en: "Dhordo: Best Tourism Village (UN Tourism, 2023)." }, image: "/images/k_camel.jpg", alt: "Decorated camel on the white salt flat", tag: { gu: "ઉત્સવ", en: "Festival" } },
      { title: { gu: "રોડ ટુ હેવન", en: "Road to Heaven" }, body: { gu: "ખાવડાથી ધોળાવીરા: રણ વચ્ચેનો રસ્તો.", en: "Khavda to Dholavira: a road through the Rann." }, image: "/images/k_road.jpg", alt: "Road across the Rann towards Dholavira", tag: { gu: "ડ્રાઇવ", en: "Drive" } },
      { title: { gu: "ભુજ", en: "Bhuj" }, body: { gu: "છતરડી, આઈના મહેલ, સ્મૃતિવન સ્મારક.", en: "Chhatardi, Aina Mahal, Smritivan memorial." }, image: "/images/k_chhatardi.jpg", alt: "Stone memorials in Bhuj", tag: { gu: "વારસો", en: "Heritage" } },
    ],
    tourismMore: [
      { gu: "માંડવી બીચ", en: "Mandvi beach" }, { gu: "કાળો ડુંગર", en: "Kalo Dungar" }, { gu: "નારાયણ સરોવર", en: "Narayan Sarovar" },
      { gu: "લખપત કિલ્લો", en: "Lakhpat fort" }, { gu: "માતાનો મઢ", en: "Mata no Madh" }, { gu: "કચ્છ મ્યુઝિયમ", en: "Kutch Museum" },
    ],
    neighbours: ["banaskantha", "patan", "surendranagar", "morbi"],
  },
};
