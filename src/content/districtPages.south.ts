import type { T } from "@/lib/i18n";
import type { DistrictPage } from "./districtPages";

/** South Gujarat district pages (drafted Dec 2026, for team review). */
const t = (gu: string, en: string): T => ({ gu, en });
const REV = "Revenue Dept notification, Sept 2025";
const PIB = "PIB";
const hq = (gu: string, en: string) => ({ value: t(gu, en), label: t("જિલ્લા મથક", "Headquarters") });
const tk = (n: number) => ({ value: t(String(n), String(n)), label: t("તાલુકા", "Talukas") });
const nm = (gu: string, en: string, lgu?: string, len?: string) => (lgu ? { name: t(gu, en), line: t(lgu, len!) } : { name: t(gu, en) });

export const southPages: Record<string, DistrictPage> = {
  bharuch: {
    tagline: t("નર્મદા કાંઠાનું પ્રાચીન ભૃગુકચ્છ અને દહેજનો ઉદ્યોગ", "Ancient Bhrigukachchha on the Narmada and the industry of Dahej"),
    heroImage: "/images/d_bharuch.jpg",
    heroAlt: "Kabirvad, Bharuch",
    facts: [hq("ભરૂચ", "Bharuch"), tk(9), { value: t("દહેજ", "Dahej"), label: t("PCPIR અને બંદર", "PCPIR and port") }, { value: t("GI ટેગ", "GI tag"), label: t("સુજની વણાટ", "Sujani weaving") }],
    identity: [
      { kind: "heritage", title: t("ભૃગુકચ્છ", "Bhrigukachchha"), body: t("2,000 વર્ષથી વધુ જૂનું બંદર-નગર.", "A port town more than 2,000 years old.") },
      { kind: "nature", title: t("કબીરવડ", "Kabirvad"), body: t("નર્મદાના ટાપુ પર વિશાળ વડ.", "A giant banyan on a Narmada island."), image: "/places/p029.webp", alt: "Kabirvad" },
      { kind: "industry", title: t("દહેજ અને અંકલેશ્વર", "Dahej and Ankleshwar"), body: t("રસાયણ, પેટ્રોકેમિકલ્સ અને બંદર.", "Chemicals, petrochemicals and ports.") },
      { kind: "craft", title: t("સુજની", "Sujani"), body: t("ભરૂચની હાથવણાટની રજાઈ, GI ટેગ સાથે.", "Bharuch's handwoven quilts, with a GI tag.") },
      { kind: "heritage", title: t("ગોલ્ડન બ્રિજ", "Golden Bridge"), body: t("1881નો નર્મદા પરનો લોખંડી પુલ.", "The 1881 iron bridge over the Narmada.") },
    ],
    changes: [],
    projects: [
      { title: t("ભાડભૂત બેરેજ", "Bhadbhut barrage"), body: t("નર્મદા પર મીઠું પાણી બચાવવા બેરેજ.", "A barrage on the Narmada to save fresh water."), status: "ongoing", source: "Narmada Water Resources Dept" },
      { title: t("જંબુસર બલ્ક ડ્રગ પાર્ક", "Jambusar bulk drug park"), body: t("દવાના કાચા માલ માટેનો પાર્ક.", "A park for medicine raw materials."), status: "ongoing", source: PIB },
    ],
    economy: [
      { title: t("રસાયણ", "Chemicals"), body: t("અંકલેશ્વર, ઝઘડિયા અને દહેજ.", "Ankleshwar, Jhagadia and Dahej.") },
      { title: t("બંદર", "Ports"), body: t("દહેજનાં બંદરો અને LNG ટર્મિનલ.", "Dahej's ports and LNG terminal.") },
      { title: t("ખેતી", "Farming"), body: t("કપાસ, કેળાં અને શેરડી.", "Cotton, bananas and sugarcane.") },
    ],
    crafts: [t("સુજની વણાટ", "Sujani weaving")],
    fairs: [t("ભાડભૂતનો મેળો", "Bhadbhut fair")],
    food: [t("ભરૂચની ખારી શિંગ", "Bharuch's salted peanuts")],
    talukas: [
      nm("ભરૂચ", "Bharuch", "જિલ્લા મથક", "District HQ"), nm("અંકલેશ્વર", "Ankleshwar", "રસાયણ ઉદ્યોગ", "Chemical industry"), nm("આમોદ", "Amod"), nm("હાંસોટ", "Hansot"),
      nm("જંબુસર", "Jambusar", "બલ્ક ડ્રગ પાર્ક", "Bulk drug park"), nm("ઝઘડિયા", "Jhagadia"), nm("વાગરા", "Vagra", "દહેજ", "Dahej"), nm("વાલિયા", "Valia"), nm("નેત્રંગ", "Netrang"),
    ],
    quiz: [
      { q: t("ભરૂચનું પ્રાચીન નામ શું?", "What was Bharuch's ancient name?"), options: [t("ભૃગુકચ્છ", "Bhrigukachchha"), t("કર્ણાવતી", "Karnavati"), t("અણહિલવાડ", "Anhilwad"), t("સુદામાપુરી", "Sudamapuri")], answer: 0, why: t("ભૃગુ ઋષિ પરથી ભૃગુકચ્છ.", "Bhrigukachchha, after the sage Bhrigu.") },
      { q: t("કબીરવડ શું છે?", "What is Kabirvad?"), options: [t("વિશાળ વડનું ઝાડ", "A giant banyan tree"), t("કિલ્લો", "A fort"), t("ધોધ", "A waterfall"), t("બંદર", "A port")], answer: 0, why: t("નર્મદાના ટાપુ પરનો વિશાળ વડ.", "A huge banyan on a Narmada island.") },
      { q: t("ભરૂચ કઈ નદીના કાંઠે છે?", "Bharuch stands on which river?"), options: [t("નર્મદા", "Narmada"), t("તાપી", "Tapi"), t("મહી", "Mahi"), t("સાબરમતી", "Sabarmati")], answer: 0, why: t("ભરૂચ નર્મદાના કાંઠે છે.", "Bharuch is on the Narmada.") },
      { q: t("દહેજ કયા તાલુકામાં છે?", "Dahej is in which taluka?"), options: [t("વાગરા", "Vagra"), t("જંબુસર", "Jambusar"), t("હાંસોટ", "Hansot"), t("આમોદ", "Amod")], answer: 0, why: t("દહેજ વાગરા તાલુકામાં છે.", "Dahej is in Vagra taluka.") },
      { q: t("ગોલ્ડન બ્રિજ કયા વર્ષે બન્યો?", "When was the Golden Bridge built?"), options: [t("1881", "1881"), t("1931", "1931"), t("1961", "1961"), t("2001", "2001")], answer: 0, why: t("નર્મદા પરનો ગોલ્ડન બ્રિજ 1881માં બન્યો.", "The Golden Bridge over the Narmada was built in 1881.") },
      { q: t("સુજની શું છે?", "What is Sujani?"), options: [t("હાથવણાટની રજાઈ", "A handwoven quilt"), t("મીઠાઈ", "A sweet"), t("નૃત્ય", "A dance"), t("હોડી", "A boat")], answer: 0, why: t("સુજની ભરૂચની GI ટેગવાળી વણાટ કળા છે.", "Sujani is Bharuch's GI-tagged weaving.") },
    ],
    neighbours: ["surat", "narmada", "vadodara", "anand"],
  },

  narmada: {
    tagline: t("સ્ટેચ્યુ ઓફ યુનિટી અને સરદાર સરોવરની ધરતી", "Home of the Statue of Unity and Sardar Sarovar"),
    heroImage: "/images/d_narmada.jpg",
    heroAlt: "Statue of Unity",
    facts: [hq("રાજપીપળા", "Rajpipla"), tk(6), { value: t("182 મી.", "182 m"), label: t("દુનિયાની સૌથી ઊંચી પ્રતિમા", "World's tallest statue") }, { value: t("એકતા નગર", "Ekta Nagar"), label: t("પ્રવાસન નગર", "Tourism town") }],
    identity: [
      { kind: "heritage", title: t("સ્ટેચ્યુ ઓફ યુનિટી", "Statue of Unity"), body: t("સરદાર પટેલની 182 મીટર ઊંચી પ્રતિમા.", "Sardar Patel's 182-metre statue."), image: "/places/p074.webp", alt: "Statue of Unity" },
      { kind: "nature", title: t("સરદાર સરોવર ડેમ", "Sardar Sarovar Dam"), body: t("નર્મદાનાં નીર ગુજરાતનાં ગામેગામ.", "Narmada water to villages across Gujarat."), image: "/places/p153.webp", alt: "Sardar Sarovar Dam" },
      { kind: "nature", title: t("એકતા નગર", "Ekta Nagar"), body: t("જંગલ સફારી, વેલી ઓફ ફ્લાવર્સ, આરોગ્ય વન.", "Jungle Safari, Valley of Flowers, Arogya Van."), image: "/places/p163.webp", alt: "Ekta Nagar" },
      { kind: "nature", title: t("ઝરવાણી ધોધ", "Zarwani Falls"), body: t("શૂલપાણેશ્વર અભયારણ્યમાં ધોધ.", "A waterfall in the Shoolpaneshwar sanctuary."), image: "/places/p151.webp", alt: "Zarwani Waterfall" },
      { kind: "culture", title: t("આદિવાસી સંસ્કૃતિ", "Tribal culture"), body: t("વસાવા અને તડવી સમાજની પરંપરા.", "The traditions of the Vasava and Tadvi communities.") },
    ],
    changes: [],
    projects: [
      { title: t("એકતા નગર પ્રવાસન", "Ekta Nagar tourism"), body: t("સ્ટેચ્યુ આસપાસ 30થી વધુ આકર્ષણો.", "More than 30 attractions around the statue."), status: "done", source: "SoUADTGA" },
      { title: t("નવો તાલુકો: ચીકદા", "New taluka: Chikda"), body: t("ડેડિયાપાડામાંથી, 2025.", "Carved from Dediapada, 2025."), status: "done", source: REV },
    ],
    economy: [
      { title: t("પ્રવાસન", "Tourism"), body: t("સ્ટેચ્યુ ઓફ યુનિટી અને એકતા નગર.", "The Statue of Unity and Ekta Nagar.") },
      { title: t("જળ અને વીજળી", "Water and power"), body: t("સરદાર સરોવર ડેમ અને જળવિદ્યુત.", "The Sardar Sarovar dam and hydropower.") },
      { title: t("ખેતી અને વન પેદાશ", "Farming and forest produce"), body: t("કેળાં, કપાસ અને વાંસ.", "Bananas, cotton and bamboo.") },
    ],
    crafts: [t("વાંસકામ", "Bamboo craft")],
    fairs: [t("રાષ્ટ્રીય એકતા દિવસ (31 ઑક્ટોબર)", "National Unity Day (31 October)")],
    food: [],
    talukas: [
      nm("નાંદોદ", "Nandod", "જિલ્લા મથક રાજપીપળા", "Rajpipla, the district HQ"), nm("ગરુડેશ્વર", "Garudeshwar", "સ્ટેચ્યુ ઓફ યુનિટી", "Statue of Unity"), nm("ડેડિયાપાડા", "Dediapada"),
      nm("સાગબારા", "Sagbara"), nm("તિલકવાડા", "Tilakwada"), { name: t("ચીકદા", "Chikda"), line: t("2025માં ડેડિયાપાડામાંથી બનેલો નવો તાલુકો", "New taluka carved out of Dediapada in 2025") },
    ],
    quiz: [
      { q: t("સ્ટેચ્યુ ઓફ યુનિટીની ઊંચાઈ કેટલી?", "How tall is the Statue of Unity?"), options: [t("93 મી.", "93 m"), t("128 મી.", "128 m"), t("182 મી.", "182 m"), t("240 મી.", "240 m")], answer: 2, why: t("182 મીટર, દુનિયાની સૌથી ઊંચી પ્રતિમા.", "182 metres, the world's tallest statue.") },
      { q: t("સ્ટેચ્યુ ઓફ યુનિટી કોની પ્રતિમા છે?", "Whose statue is the Statue of Unity?"), options: [t("સરદાર પટેલ", "Sardar Patel"), t("ગાંધીજી", "Gandhiji"), t("સ્વામી વિવેકાનંદ", "Swami Vivekananda"), t("આંબેડકર", "Ambedkar")], answer: 0, why: t("સરદાર વલ્લભભાઈ પટેલની પ્રતિમા.", "It is a statue of Sardar Vallabhbhai Patel.") },
      { q: t("નર્મદા જિલ્લાનું મથક કયું?", "What is Narmada district's headquarters?"), options: [t("રાજપીપળા", "Rajpipla"), t("કેવડિયા", "Kevadia"), t("ડેડિયાપાડા", "Dediapada"), t("ભરૂચ", "Bharuch")], answer: 0, why: t("રાજપીપળા નર્મદાનું મથક છે.", "Rajpipla is Narmada's headquarters.") },
      { q: t("કેવડિયાનું નવું નામ શું?", "What is Kevadia now called?"), options: [t("એકતા નગર", "Ekta Nagar"), t("સરદાર નગર", "Sardar Nagar"), t("નર્મદા નગર", "Narmada Nagar"), t("વિકાસ નગર", "Vikas Nagar")], answer: 0, why: t("કેવડિયા હવે એકતા નગર કહેવાય છે.", "Kevadia is now called Ekta Nagar.") },
      { q: t("રાષ્ટ્રીય એકતા દિવસ ક્યારે ઉજવાય?", "When is National Unity Day observed?"), options: [t("31 ઑક્ટોબર", "31 October"), t("2 ઑક્ટોબર", "2 October"), t("15 ઑગસ્ટ", "15 August"), t("26 જાન્યુઆરી", "26 January")], answer: 0, why: t("સરદાર પટેલની જન્મજયંતીએ, 31 ઑક્ટોબરે.", "On Sardar Patel's birthday, 31 October.") },
      { q: t("2025માં નર્મદામાં કયો નવો તાલુકો બન્યો?", "Which new taluka did Narmada get in 2025?"), options: [t("ચીકદા", "Chikda"), t("કડવાલ", "Kadval"), t("ઉકાઈ", "Ukai"), t("સાઠંબા", "Sathamba")], answer: 0, why: t("ડેડિયાપાડામાંથી ચીકદા બન્યો.", "Chikda was carved from Dediapada.") },
    ],
    neighbours: ["bharuch", "vadodara", "chhota-udepur", "surat", "tapi"],
  },

  navsari: {
    tagline: t("દાંડીની ચપટી મીઠું અને પારસી વારસો", "The pinch of salt at Dandi and a Parsi heritage"),
    heroImage: "/images/d_navsari.jpg",
    heroAlt: "National Salt Satyagraha Memorial, Dandi",
    facts: [hq("નવસારી", "Navsari"), tk(6), { value: t("1930", "1930"), label: t("દાંડીમાં મીઠાનો સત્યાગ્રહ", "Salt satyagraha at Dandi") }, { value: t("PM MITRA", "PM MITRA"), label: t("મેગા ટેક્સટાઇલ પાર્ક", "Mega textile park") }],
    identity: [
      { kind: "heritage", title: t("દાંડી સ્મારક", "Dandi Memorial"), body: t("ગાંધીજીએ જ્યાં મીઠું ઉપાડ્યું, ત્યાંનું રાષ્ટ્રીય સ્મારક.", "The national memorial where Gandhiji picked up salt."), image: "/places/p081.webp", alt: "National Salt Satyagraha Memorial" },
      { kind: "nature", title: t("વાંસદા રાષ્ટ્રીય ઉદ્યાન", "Vansda National Park"), body: t("ગાઢ જંગલ અને ગીરા નદી.", "Dense forest and the Gira river."), image: "/places/p116.webp", alt: "Vansda National Park" },
      { kind: "culture", title: t("પારસી વારસો", "Parsi heritage"), body: t("નવસારીનું આતશ બહેરામ અને પારસી પરંપરા.", "Navsari's Atash Behram and Parsi traditions.") },
      { kind: "farming", title: t("ચીકુ અને કેરી", "Chikoo and mango"), body: t("બાગાયતની હરિયાળી.", "Green orchards of fruit.") },
      { kind: "nature", title: t("દાંડી બીચ", "Dandi Beach"), body: t("ઐતિહાસિક દરિયાકિનારો.", "A historic beach."), image: "/places/p139.webp", alt: "Dandi Beach" },
    ],
    changes: [],
    projects: [
      { title: t("PM MITRA ટેક્સટાઇલ પાર્ક", "PM MITRA textile park"), body: t("વાંસી બોરસીમાં મેગા ટેક્સટાઇલ પાર્ક.", "A mega textile park at Vansi Borsi."), status: "ongoing", source: PIB },
      { title: t("બુલેટ ટ્રેન: બીલીમોરા સ્ટેશન", "Bullet train: Bilimora station"), body: t("હાઈ સ્પીડ રેલનું સ્ટેશન.", "A station on the high-speed line."), status: "ongoing", source: "NHSRCL" },
    ],
    economy: [
      { title: t("બાગાયત", "Horticulture"), body: t("ચીકુ, કેરી અને શેરડી.", "Chikoo, mango and sugarcane.") },
      { title: t("કાપડ અને હીરા", "Textiles and diamonds"), body: t("વણાટ, હીરા ઘસવાનાં કારખાનાં.", "Weaving and diamond-cutting units.") },
      { title: t("માછીમારી", "Fishing"), body: t("દરિયાકાંઠાનાં ગામો.", "Coastal fishing villages.") },
    ],
    crafts: [],
    fairs: [t("દાંડી યાત્રા સ્મૃતિ (12 માર્ચ-6 એપ્રિલ)", "Dandi March remembrance (12 March-6 April)")],
    food: [t("ચીકુ", "Chikoo")],
    talukas: [
      nm("નવસારી", "Navsari", "જિલ્લા મથક", "District HQ"), nm("જલાલપોર", "Jalalpore", "દાંડી", "Dandi"), nm("ગણદેવી", "Gandevi"), nm("ચીખલી", "Chikhli"),
      nm("વાંસદા", "Vansda", "રાષ્ટ્રીય ઉદ્યાન", "National park"), nm("ખેરગામ", "Khergam"),
    ],
    quiz: [
      { q: t("દાંડી કયા જિલ્લામાં છે?", "Dandi is in which district?"), options: [t("નવસારી", "Navsari"), t("સુરત", "Surat"), t("વલસાડ", "Valsad"), t("ભરૂચ", "Bharuch")], answer: 0, why: t("દાંડી નવસારી જિલ્લાના જલાલપોર તાલુકામાં છે.", "Dandi is in Jalalpore taluka of Navsari.") },
      { q: t("ગાંધીજીએ દાંડીમાં મીઠું કયા વર્ષે ઉપાડ્યું?", "In which year did Gandhiji make salt at Dandi?"), options: [t("1919", "1919"), t("1930", "1930"), t("1942", "1942"), t("1947", "1947")], answer: 1, why: t("6 એપ્રિલ 1930ના રોજ.", "On 6 April 1930.") },
      { q: t("PM MITRA ટેક્સટાઇલ પાર્ક ક્યાં છે?", "Where is the PM MITRA textile park?"), options: [t("વાંસી બોરસી", "Vansi Borsi"), t("અંકલેશ્વર", "Ankleshwar"), t("વાપી", "Vapi"), t("મોરબી", "Morbi")], answer: 0, why: t("નવસારીના વાંસી બોરસીમાં.", "At Vansi Borsi in Navsari.") },
      { q: t("વાંસદા રાષ્ટ્રીય ઉદ્યાન કયા જિલ્લામાં છે?", "Vansda National Park is in which district?"), options: [t("નવસારી", "Navsari"), t("ડાંગ", "Dang"), t("તાપી", "Tapi"), t("વલસાડ", "Valsad")], answer: 0, why: t("વાંસદા નવસારી જિલ્લામાં છે.", "Vansda is in Navsari.") },
      { q: t("નવસારી કયા સમાજના વારસા માટે જાણીતું છે?", "Navsari is known for which community's heritage?"), options: [t("પારસી", "Parsi"), t("સિદ્દી", "Siddi"), t("રબારી", "Rabari"), t("ચારણ", "Charan")], answer: 0, why: t("નવસારીમાં આતશ બહેરામ અને પારસી પરંપરા છે.", "Navsari has an Atash Behram and a Parsi tradition.") },
      { q: t("નવસારીનું જાણીતું ફળ કયું?", "Which fruit is Navsari known for?"), options: [t("ચીકુ", "Chikoo"), t("સફરજન", "Apple"), t("દ્રાક્ષ", "Grapes"), t("નારંગી", "Orange")], answer: 0, why: t("નવસારીનાં ચીકુ જાણીતાં છે.", "Navsari's chikoo is well known.") },
    ],
    neighbours: ["surat", "valsad", "dang", "tapi"],
  },

  tapi: {
    tagline: t("ઉકાઈનો વિશાળ જળાશય અને આદિવાસી સંસ્કૃતિ", "Ukai's great reservoir and tribal culture"),
    heroImage: "/images/d_tapi.jpg",
    heroAlt: "Ukai Dam",
    facts: [hq("વ્યારા", "Vyara"), tk(8), { value: t("ઉકાઈ", "Ukai"), label: t("ગુજરાતનો મોટો જળાશય", "Gujarat's big reservoir") }, { value: t("2007", "2007"), label: t("જિલ્લાની રચના", "District formed") }],
    identity: [
      { kind: "nature", title: t("ઉકાઈ ડેમ", "Ukai Dam"), body: t("તાપી નદી પરનો મોટો બંધ; સુરત સુધી પાણી અને વીજળી.", "A big dam on the Tapi, bringing water and power as far as Surat."), image: "/places/p150.webp", alt: "Ukai Dam" },
      { kind: "nature", title: t("પદમ ડુંગરી", "Padam Dungri"), body: t("જંગલમાં ઇકો-ટૂરિઝમ સ્થળ.", "An eco-tourism spot in the forest."), image: "/places/p149.webp", alt: "Padam Dungri" },
      { kind: "culture", title: t("આદિવાસી સંસ્કૃતિ", "Tribal culture"), body: t("ગામીત, ચૌધરી અને વસાવા સમાજ.", "The Gamit, Chaudhari and Vasava communities.") },
      { kind: "farming", title: t("શેરડી", "Sugarcane"), body: t("શેરડી અને સહકારી ખાંડ મિલો.", "Sugarcane and co-operative sugar mills.") },
      { kind: "nature", title: t("તાપી નદી", "The Tapi"), body: t("જિલ્લાનું નામ અને જીવનરેખા.", "The river that names the district.") },
    ],
    changes: [],
    projects: [
      { title: t("નવો તાલુકો: ઉકાઈ", "New taluka: Ukai"), body: t("સોનગઢમાંથી, 2025.", "Carved from Songadh, 2025."), status: "done", source: REV },
    ],
    economy: [
      { title: t("ખેતી", "Farming"), body: t("શેરડી, ડાંગર અને કેળાં.", "Sugarcane, paddy and bananas.") },
      { title: t("વીજળી", "Power"), body: t("ઉકાઈ થર્મલ અને જળવિદ્યુત મથક.", "Ukai's thermal and hydro power stations.") },
      { title: t("વન પેદાશ", "Forest produce"), body: t("વાંસ અને ઇમારતી લાકડું.", "Bamboo and timber.") },
    ],
    crafts: [t("વાંસકામ", "Bamboo craft")],
    fairs: [],
    food: [t("નાગલીના રોટલા", "Nagli rotla")],
    talukas: [
      nm("વ્યારા", "Vyara", "જિલ્લા મથક", "District HQ"), nm("સોનગઢ", "Songadh"), nm("ઉચ્છલ", "Uchchhal"), nm("નિઝર", "Nizar"), nm("વાલોડ", "Valod"),
      nm("ડોલવણ", "Dolvan"), nm("કુકરમુંડા", "Kukarmunda"), { name: t("ઉકાઈ", "Ukai"), line: t("2025માં સોનગઢમાંથી બનેલો નવો તાલુકો", "New taluka carved out of Songadh in 2025") },
    ],
    quiz: [
      { q: t("ઉકાઈ ડેમ કઈ નદી પર છે?", "Ukai Dam is on which river?"), options: [t("તાપી", "Tapi"), t("નર્મદા", "Narmada"), t("મહી", "Mahi"), t("પૂર્ણા", "Purna")], answer: 0, why: t("ઉકાઈ ડેમ તાપી નદી પર છે.", "Ukai Dam is on the Tapi.") },
      { q: t("તાપી જિલ્લાનું મથક કયું?", "What is Tapi district's headquarters?"), options: [t("વ્યારા", "Vyara"), t("સોનગઢ", "Songadh"), t("ઉકાઈ", "Ukai"), t("બારડોલી", "Bardoli")], answer: 0, why: t("વ્યારા તાપીનું મથક છે.", "Vyara is Tapi's headquarters.") },
      { q: t("તાપી જિલ્લો કયા જિલ્લામાંથી બન્યો?", "Tapi district was carved out of which district?"), options: [t("સુરત", "Surat"), t("નવસારી", "Navsari"), t("વલસાડ", "Valsad"), t("ડાંગ", "Dang")], answer: 0, why: t("2007માં સુરતમાંથી તાપી બન્યો.", "Tapi was formed from Surat in 2007.") },
      { q: t("2025માં તાપીમાં કયો નવો તાલુકો બન્યો?", "Which new taluka did Tapi get in 2025?"), options: [t("ઉકાઈ", "Ukai"), t("અરેઠ", "Areth"), t("ચીકદા", "Chikda"), t("નાનાપોંઢા", "Nanapondha")], answer: 0, why: t("સોનગઢમાંથી ઉકાઈ તાલુકો બન્યો.", "Ukai was carved from Songadh.") },
      { q: t("પદમ ડુંગરી શું છે?", "What is Padam Dungri?"), options: [t("ઇકો-ટૂરિઝમ સ્થળ", "An eco-tourism spot"), t("બંદર", "A port"), t("કિલ્લો", "A fort"), t("મ્યુઝિયમ", "A museum")], answer: 0, why: t("જંગલમાં આવેલું ઇકો-ટૂરિઝમ સ્થળ.", "An eco-tourism spot in the forest.") },
      { q: t("તાપીનો મુખ્ય પાક કયો?", "Which is a main crop in Tapi?"), options: [t("શેરડી", "Sugarcane"), t("ચા", "Tea"), t("કૉફી", "Coffee"), t("સફરજન", "Apples")], answer: 0, why: t("શેરડી અને સહકારી ખાંડ મિલો મુખ્ય છે.", "Sugarcane and co-op sugar mills lead.") },
    ],
    neighbours: ["surat", "dang", "navsari", "narmada"],
  },

  valsad: {
    tagline: t("વલસાડી હાફૂસ, ઉદવાડાની પવિત્ર અગ્નિ અને વાપીનો ઉદ્યોગ", "Valsadi Hafus, Udvada's sacred fire and Vapi's industry"),
    heroImage: "/images/d_valsad.jpg",
    heroAlt: "Wilson Hills",
    facts: [hq("વલસાડ", "Valsad"), tk(7), { value: t("હાફૂસ", "Hafus"), label: t("વલસાડી કેરી", "Valsadi mango") }, { value: t("ઉદવાડા", "Udvada"), label: t("આતશ બહેરામ", "Atash Behram") }],
    identity: [
      { kind: "farming", title: t("વલસાડી હાફૂસ", "Valsadi Hafus"), body: t("વલસાડની જાણીતી આફૂસ કેરી.", "Valsad's famous Alphonso mango.") },
      { kind: "culture", title: t("ઉદવાડા આતશ બહેરામ", "Udvada Atash Behram"), body: t("પારસી સમાજની સૌથી પવિત્ર અગિયારી.", "The holiest fire temple of the Parsis."), image: "/places/p030.webp", alt: "Udvada Atash Behram" },
      { kind: "nature", title: t("વિલ્સન હિલ્સ", "Wilson Hills"), body: t("ધરમપુર પાસે ઠંડું હિલ સ્ટેશન.", "A cool hill station near Dharampur."), image: "/places/p148.webp", alt: "Wilson Hills" },
      { kind: "nature", title: t("તીથલ બીચ", "Tithal Beach"), body: t("કાળી રેતીનો દરિયાકિનારો.", "A black-sand beach."), image: "/places/p140.webp", alt: "Tithal Beach" },
      { kind: "industry", title: t("વાપી", "Vapi"), body: t("રસાયણ અને પેપર ઉદ્યોગનું કેન્દ્ર.", "A hub of chemicals and paper.") },
    ],
    changes: [],
    projects: [
      { title: t("બુલેટ ટ્રેન: વાપી સ્ટેશન", "Bullet train: Vapi station"), body: t("હાઈ સ્પીડ રેલનું ગુજરાતનું પહેલું સ્ટેશન.", "Gujarat's first station on the high-speed line."), status: "ongoing", source: "NHSRCL" },
      { title: t("નવો તાલુકો: નાનાપોંઢા", "New taluka: Nanapondha"), body: t("કપરાડા, પારડી અને વાપીમાંથી, 2025.", "Carved from Kaprada, Pardi and Vapi, 2025."), status: "done", source: REV },
    ],
    economy: [
      { title: t("ઉદ્યોગ", "Industry"), body: t("વાપી અને ઉમરગામના રસાયણ, પેપર અને એન્જિનિયરિંગ.", "Chemicals, paper and engineering at Vapi and Umbergaon.") },
      { title: t("બાગાયત", "Horticulture"), body: t("હાફૂસ, કેસર કેરી અને ચીકુ.", "Hafus and Kesar mangoes, and chikoo.") },
      { title: t("માછીમારી", "Fishing"), body: t("દરિયાકાંઠાનાં બંદરો.", "Coastal fishing harbours.") },
    ],
    crafts: [t("વારલી ચિત્રો", "Warli painting")],
    fairs: [],
    food: [t("વલસાડી હાફૂસ", "Valsadi Hafus"), t("ઉંબાડિયું", "Umbadiyu")],
    talukas: [
      nm("વલસાડ", "Valsad", "જિલ્લા મથક; તીથલ", "District HQ; Tithal"), nm("પારડી", "Pardi", "ઉદવાડા", "Udvada"), nm("વાપી", "Vapi", "ઉદ્યોગ", "Industry"),
      nm("ઉમરગામ", "Umbergaon"), nm("ધરમપુર", "Dharampur", "વિલ્સન હિલ્સ", "Wilson Hills"), nm("કપરાડા", "Kaprada"),
      { name: t("નાનાપોંઢા", "Nanapondha"), line: t("2025માં બનેલો નવો તાલુકો", "New taluka, 2025") },
    ],
    quiz: [
      { q: t("વલસાડની જાણીતી કેરી કઈ?", "Which mango is Valsad famous for?"), options: [t("હાફૂસ", "Hafus (Alphonso)"), t("લંગડો", "Langra"), t("દશેરી", "Dasheri"), t("તોતાપુરી", "Totapuri")], answer: 0, why: t("વલસાડી હાફૂસ જાણીતી છે.", "Valsadi Hafus is famous.") },
      { q: t("પારસીઓનું સૌથી પવિત્ર આતશ બહેરામ ક્યાં છે?", "Where is the Parsis' holiest Atash Behram?"), options: [t("ઉદવાડા", "Udvada"), t("મુંબઈ", "Mumbai"), t("સુરત", "Surat"), t("નવસારી", "Navsari")], answer: 0, why: t("ઉદવાડાનું ઈરાનશાહ આતશ બહેરામ.", "The Iranshah Atash Behram at Udvada.") },
      { q: t("વિલ્સન હિલ્સ કયા તાલુકામાં છે?", "Wilson Hills is in which taluka?"), options: [t("ધરમપુર", "Dharampur"), t("વાપી", "Vapi"), t("પારડી", "Pardi"), t("ઉમરગામ", "Umbergaon")], answer: 0, why: t("વિલ્સન હિલ્સ ધરમપુર પાસે છે.", "Wilson Hills is near Dharampur.") },
      { q: t("તીથલ બીચની ખાસિયત?", "What is special about Tithal Beach?"), options: [t("કાળી રેતી", "Black sand"), t("સફેદ રેતી", "White sand"), t("ગુલાબી રેતી", "Pink sand"), t("બરફ", "Snow")], answer: 0, why: t("તીથલ કાળી રેતીનો દરિયાકિનારો છે.", "Tithal is a black-sand beach.") },
      { q: t("ગુજરાતનું પહેલું બુલેટ ટ્રેન સ્ટેશન કયું?", "Which is the first bullet train station in Gujarat?"), options: [t("વાપી", "Vapi"), t("સુરત", "Surat"), t("વડોદરા", "Vadodara"), t("સાબરમતી", "Sabarmati")], answer: 0, why: t("મુંબઈથી આવતાં ગુજરાતમાં પહેલું સ્ટેશન વાપી.", "Coming from Mumbai, Vapi is the first station in Gujarat.") },
      { q: t("વાપી કયા ઉદ્યોગ માટે જાણીતું છે?", "Vapi is known for which industry?"), options: [t("રસાયણ", "Chemicals"), t("હીરા", "Diamonds"), t("સિરામિક", "Ceramics"), t("મીઠું", "Salt")], answer: 0, why: t("વાપી રસાયણ અને પેપર ઉદ્યોગનું કેન્દ્ર છે.", "Vapi is a hub of chemicals and paper.") },
    ],
    neighbours: ["navsari", "dang"],
  },
};
