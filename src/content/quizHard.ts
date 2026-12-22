import type { T } from "@/lib/i18n";
import type { QuizQ } from "./districtPages";

/**
 * The two harder questions of each district quiz: one slightly difficult (medium), one difficult (hard).
 * Every quiz shows 3 easy questions from the district's pool, then these two. Drafted Dec 2026, for team review.
 */
const t = (gu: string, en: string): T => ({ gu, en });
/** Options are written with the right one anywhere; each question then turns them round by a fixed amount, so the answer's place varies. */
const q = (gq: string, eq: string, opts: [string, string][], answer: number, gw: string, ew: string): QuizQ => {
  let h = 0;
  for (const c of eq) h = (h * 31 + c.charCodeAt(0)) % 9973;
  const k = h % opts.length;
  const turned = opts.map((_, i) => opts[(i + k) % opts.length]);
  return {
    q: t(gq, eq),
    options: turned.map(([g, e]) => t(g, e)),
    answer: (answer - k + opts.length) % opts.length,
    why: t(gw, ew),
  };
};

export const quizHard: Record<string, { medium: QuizQ; hard: QuizQ }> = {
  kutch: {
    medium: q("ભુજનું સ્મૃતિવન કઈ ઘટનાની યાદમાં છે?", "Smritivan in Bhuj remembers which event?", [["2001નો ભૂકંપ", "The 2001 earthquake"], ["1998નું વાવાઝોડું", "The 1998 cyclone"], ["1971નું યુદ્ધ", "The 1971 war"], ["1956નો ભૂકંપ", "The 1956 earthquake"]], 0, "26 જાન્યુઆરી 2001ના ભૂકંપમાં જીવ ગુમાવનારાઓની યાદમાં સ્મૃતિવન બન્યું.", "Smritivan honours those who lost their lives in the earthquake of 26 January 2001."),
    hard: q("કચ્છની રોગાન કળામાં રંગ શેમાંથી બને છે?", "Rogan art of Kutch uses paint made from what?", [["એરંડાનું તેલ", "Castor oil"], ["ગળીનો રંગ", "Indigo dye"], ["મીણ", "Wax"], ["સોનાનો તાર", "Gold thread"]], 0, "એરંડાના તેલને ઉકાળીને બનતા જાડા રંગથી રોગાન ચીતરાય છે.", "Rogan is painted with a thick paste made by boiling castor oil."),
  },
  dang: {
    medium: q("ડાંગ જિલ્લામાં કેટલા તાલુકા છે?", "How many talukas does Dang have?", [["3", "3"], ["5", "5"], ["7", "7"], ["9", "9"]], 0, "આહવા, વઘઈ અને સુબીર.", "Ahwa, Waghai and Subir."),
    hard: q("ગીરા ધોધ કઈ નદી પર છે?", "Gira Falls is on which river?", [["અંબિકા", "Ambika"], ["પૂર્ણા", "Purna"], ["તાપી", "Tapi"], ["ઔરંગા", "Auranga"]], 0, "વઘઈ પાસે અંબિકા નદી પર ગીરા ધોધ છે.", "Gira Falls is on the Ambika river near Waghai."),
  },
  surat: {
    medium: q("સુરત ડાયમંડ બુર્સ કયા વર્ષે ખુલ્લું મુકાયું?", "In which year was the Surat Diamond Bourse opened?", [["2017", "2017"], ["2020", "2020"], ["2023", "2023"], ["2026", "2026"]], 2, "ડિસેમ્બર 2023માં; દુનિયાની સૌથી મોટી ઓફિસ ઇમારતોમાંની એક.", "In December 2023; it is one of the largest office buildings in the world."),
    hard: q("2025માં સુરત જિલ્લાને કયા બે નવા તાલુકા મળ્યા?", "Which two new talukas did Surat district get in 2025?", [["અરેઠ અને અંબિકા", "Areth and Ambika"], ["ઉકાઈ અને ચીકદા", "Ukai and Chikda"], ["રાહ અને ધરણીધર", "Rah and Dharnidhar"], ["હડાદ અને ઓગડ", "Hadad and Ogad"]], 0, "માંડવીમાંથી અરેઠ અને મહુવામાંથી અંબિકા તાલુકો બન્યો.", "Areth was carved from Mandvi and Ambika from Mahuva."),
  },
  banaskantha: {
    medium: q("કાંકરેજ શેના માટે જાણીતું છે?", "Kankrej is known for what?", [["ગાયની ઓલાદ", "A breed of cattle"], ["સિરામિક", "Ceramics"], ["કેરી", "Mangoes"], ["હીરા", "Diamonds"]], 0, "કાંકરેજી ગાય દેશની જાણીતી દેશી ઓલાદ છે.", "The Kankrej is one of India's well-known native cattle breeds."),
    hard: q("2025ની પુનર્રચના પછી બનાસકાંઠામાં કેટલા તાલુકા છે?", "How many talukas does Banaskantha have after the 2025 reorganisation?", [["6", "6"], ["8", "8"], ["10", "10"], ["14", "14"]], 2, "વાવ-થરાદ અલગ થયા પછી અને હડાદ-ઓગડ ઉમેરાયા પછી 10 તાલુકા.", "Ten, after Vav-Tharad was separated and Hadad and Ogad were added."),
  },
  "vav-tharad": {
    medium: q("ઢીમા કયા નવા તાલુકાનું મથક છે?", "Dhima is the headquarters of which new taluka?", [["રાહ", "Rah"], ["ધરણીધર", "Dharnidhar"], ["લાખણી", "Lakhani"], ["સુઇગામ", "Suigam"]], 1, "2025માં વાવમાંથી બનેલા ધરણીધર તાલુકાનું મથક ઢીમા છે.", "Dhima is the headquarters of Dharnidhar, carved from Vav in 2025."),
    hard: q("વાવ-થરાદ જિલ્લો કઈ તારીખથી અમલમાં આવ્યો?", "From which date did Vav-Tharad district come into effect?", [["1 જાન્યુઆરી 2025", "1 January 2025"], ["1 મે 2025", "1 May 2025"], ["15 ઑગસ્ટ 2025", "15 August 2025"], ["2 ઑક્ટોબર 2025", "2 October 2025"]], 3, "મહેસૂલ વિભાગના જાહેરનામા મુજબ 2 ઑક્ટોબર 2025થી.", "From 2 October 2025, as per the Revenue Department notification."),
  },
  patan: {
    medium: q("પાટણની કઈ મીઠાઈ જાણીતી છે?", "Which sweet is Patan known for?", [["દેવડા", "Devda"], ["ઘારી", "Ghari"], ["હલવાસન", "Halvasan"], ["મોહનથાળ", "Mohanthal"]], 0, "પાટણના દેવડા જાણીતા છે.", "Patan is known for its devda."),
    hard: q("મશરૂ વણાટમાં કયા બે રેસા વપરાય છે?", "Mashru weaving combines which two fibres?", [["રેશમ અને સુતર", "Silk and cotton"], ["ઊન અને શણ", "Wool and jute"], ["સુતર અને શણ", "Cotton and jute"], ["રેશમ અને ઊન", "Silk and wool"]], 0, "મશરૂમાં ઉપર રેશમ અને અંદર સુતર હોય છે.", "Mashru has silk on the face and cotton on the inside."),
  },
  mehsana: {
    medium: q("મોઢેરા સૂર્ય મંદિરે દર વર્ષે કયો મહોત્સવ થાય છે?", "Which festival is held every year at the Modhera Sun Temple?", [["નૃત્ય મહોત્સવ", "A dance festival"], ["પતંગ મહોત્સવ", "A kite festival"], ["રણોત્સવ", "Rann Utsav"], ["પુસ્તક મેળો", "A book fair"]], 0, "ઉત્તરાયણ પછી મોઢેરા નૃત્ય મહોત્સવ થાય છે.", "The Modhera Dance Festival is held after Uttarayan."),
    hard: q("મોઢેરા કયા વર્ષે 24x7 સૌર ગામ જાહેર થયું?", "In which year was Modhera declared a 24x7 solar village?", [["2018", "2018"], ["2020", "2020"], ["2022", "2022"], ["2024", "2024"]], 2, "ઑક્ટોબર 2022માં.", "In October 2022."),
  },
  sabarkantha: {
    medium: q("સાબર ડેરી કયા શહેરમાં છે?", "Sabar Dairy is in which town?", [["હિંમતનગર", "Himmatnagar"], ["ઈડર", "Idar"], ["મોડાસા", "Modasa"], ["પાલનપુર", "Palanpur"]], 0, "સાબર ડેરી હિંમતનગરમાં છે.", "Sabar Dairy is in Himmatnagar."),
    hard: q("પાલ-દઢવાવમાં કેટલા આદિવાસીઓ શહીદ થયા હતા?", "How many tribal people were killed at Pal-Dadhvav?", [["120", "120"], ["400", "400"], ["1,200", "1,200"], ["5,000", "5,000"]], 2, "7 માર્ચ 1922ના રોજ લગભગ 1,200 આદિવાસીઓ શહીદ થયા.", "About 1,200 tribal people were killed on 7 March 1922."),
  },
  aravalli: {
    medium: q("2025 પછી અરવલ્લીમાં કેટલા તાલુકા છે?", "How many talukas does Aravalli have after 2025?", [["6", "6"], ["7", "7"], ["8", "8"], ["10", "10"]], 2, "6 જૂના અને શામળાજી-સાઠંબા ઉમેરાતાં 8.", "Eight: the six old ones plus Shamlaji and Sathamba."),
    hard: q("શામળાજી રોડ સ્ટેશન કઈ બ્રૉડગેજ લાઇન પર છે?", "Shamlaji Road station is on which broad-gauge line?", [["અમદાવાદ-હિંમતનગર-ઉદયપુર", "Ahmedabad-Himmatnagar-Udaipur"], ["અમદાવાદ-મુંબઈ", "Ahmedabad-Mumbai"], ["વડોદરા-દિલ્હી", "Vadodara-Delhi"], ["રાજકોટ-પોરબંદર", "Rajkot-Porbandar"]], 0, "2022માં આ લાઇન બ્રૉડગેજ થઈ.", "The line was converted to broad gauge in 2022."),
  },
  gandhinagar: {
    medium: q("અડાલજની વાવ કયા વર્ષે બની?", "In which year was Adalaj ni Vav built?", [["1299", "1299"], ["1499", "1499"], ["1699", "1699"], ["1899", "1899"]], 1, "1499માં રાણી રૂડાબાઈએ બંધાવી.", "It was completed in 1499 by Queen Rudabai."),
    hard: q("IFSCનું પૂરું નામ શું?", "What does IFSC stand for?", [["International Financial Services Centre", "International Financial Services Centre"], ["Indian Financial Security Council", "Indian Financial Security Council"], ["International Fund Settlement Corporation", "International Fund Settlement Corporation"], ["Indian Foreign Services Centre", "Indian Foreign Services Centre"]], 0, "ગિફ્ટ સિટી દેશનું પહેલું International Financial Services Centre છે.", "GIFT City is India's first International Financial Services Centre."),
  },
  ahmedabad: {
    medium: q("અમદાવાદ કયા વર્ષે યુનેસ્કો વિશ્વ ધરોહર શહેર બન્યું?", "In which year did Ahmedabad become a UNESCO World Heritage City?", [["2010", "2010"], ["2014", "2014"], ["2017", "2017"], ["2021", "2021"]], 2, "જુલાઈ 2017માં.", "In July 2017."),
    hard: q("દાંડીકૂચ સાબરમતી આશ્રમથી કઈ તારીખે નીકળી?", "On what date did the Dandi March leave Sabarmati Ashram?", [["26 જાન્યુઆરી 1930", "26 January 1930"], ["12 માર્ચ 1930", "12 March 1930"], ["6 એપ્રિલ 1930", "6 April 1930"], ["8 ઑગસ્ટ 1942", "8 August 1942"]], 1, "12 માર્ચે નીકળી અને 6 એપ્રિલ 1930ના રોજ દાંડી પહોંચી.", "It left on 12 March and reached Dandi on 6 April 1930."),
  },
  anand: {
    medium: q("ખંભાતની કઈ મીઠાઈ જાણીતી છે?", "Which sweet is Khambhat known for?", [["હલવાસન", "Halvasan"], ["દેવડા", "Devda"], ["ઘારી", "Ghari"], ["પેંડા", "Penda"]], 0, "ખંભાતનું હલવાસન જાણીતું છે.", "Khambhat is known for its halvasan."),
    hard: q("આણંદ જિલ્લામાં કેટલા તાલુકા છે?", "How many talukas does Anand district have?", [["6", "6"], ["8", "8"], ["10", "10"], ["12", "12"]], 1, "આણંદ, પેટલાદ, ખંભાત, બોરસદ, આંકલાવ, ઉમરેઠ, સોજીત્રા અને તારાપુર.", "Anand, Petlad, Khambhat, Borsad, Anklav, Umreth, Sojitra and Tarapur."),
  },
  kheda: {
    medium: q("ડાકોરનો મોટો મેળો કઈ પૂનમે ભરાય?", "Dakor's big fair is held on which full moon?", [["શરદ પૂનમ", "Sharad Poonam"], ["ગુરુ પૂનમ", "Guru Poonam"], ["ભાદરવી પૂનમ", "Bhadarvi Poonam"], ["ચૈત્રી પૂનમ", "Chaitri Poonam"]], 0, "શરદ પૂનમે ડાકોરમાં મોટો મેળો ભરાય છે.", "A big fair is held at Dakor on Sharad Poonam."),
    hard: q("સરદાર પટેલનો જન્મ કઈ તારીખે થયો?", "On what date was Sardar Patel born?", [["2 ઑક્ટોબર 1869", "2 October 1869"], ["31 ઑક્ટોબર 1875", "31 October 1875"], ["14 નવેમ્બર 1889", "14 November 1889"], ["23 જાન્યુઆરી 1897", "23 January 1897"]], 1, "31 ઑક્ટોબર 1875ના રોજ નડિયાદમાં; આ દિવસ રાષ્ટ્રીય એકતા દિવસ છે.", "On 31 October 1875 in Nadiad; the day is now National Unity Day."),
  },
  panchmahal: {
    medium: q("પાવાગઢ કયા તાલુકામાં છે?", "Pavagadh is in which taluka?", [["હાલોલ", "Halol"], ["ગોધરા", "Godhra"], ["કાલોલ", "Kalol"], ["શહેરા", "Shehra"]], 0, "પાવાગઢ અને ચાંપાનેર હાલોલ તાલુકામાં છે.", "Pavagadh and Champaner are in Halol taluka."),
    hard: q("ચાંપાનેરને કયા સુલતાને પોતાનું પાટનગર બનાવ્યું?", "Which sultan made Champaner his capital?", [["મહમૂદ બેગડો", "Mahmud Begada"], ["અહમદ શાહ", "Ahmed Shah"], ["બહાદુર શાહ", "Bahadur Shah"], ["મુઝફ્ફર શાહ", "Muzaffar Shah"]], 0, "1484માં પાવાગઢ જીત્યા પછી મહમૂદ બેગડાએ ચાંપાનેરને પાટનગર બનાવ્યું.", "Mahmud Begada made Champaner his capital after taking Pavagadh in 1484."),
  },
  mahisagar: {
    medium: q("ડાયનાસોર ફોસિલ પાર્ક કયા તાલુકામાં છે?", "The dinosaur fossil park is in which taluka?", [["બાલાસિનોર", "Balasinor"], ["કડાણા", "Kadana"], ["ખાનપુર", "Khanpur"], ["વીરપુર", "Virpur"]], 0, "રૈયોલી બાલાસિનોર તાલુકામાં છે.", "Raiyoli is in Balasinor taluka."),
    hard: q("માનગઢનો હત્યાકાંડ કયા વર્ષે થયો?", "In which year did the Mangadh massacre take place?", [["1857", "1857"], ["1913", "1913"], ["1919", "1919"], ["1942", "1942"]], 1, "17 નવેમ્બર 1913ના રોજ ગોવિંદ ગુરુના અનુયાયીઓ શહીદ થયા.", "Govind Guru's followers were killed on 17 November 1913."),
  },
  dahod: {
    medium: q("દાહોદની કઈ વાનગી જાણીતી છે?", "Which dish is Dahod known for?", [["દાળ-પાનિયા", "Dal-paniya"], ["ઊંધિયું", "Undhiyu"], ["ખમણ", "Khaman"], ["ઘારી", "Ghari"]], 0, "દાળ-પાનિયા દાહોદ વિસ્તારની ઓળખ છે.", "Dal-paniya is the signature dish of the Dahod area."),
    hard: q("દાહોદમાં બનતાં ઇલેક્ટ્રિક એન્જિન કેટલા હોર્સપાવરનાં છે?", "How powerful are the electric engines built at Dahod?", [["3,000 HP", "3,000 HP"], ["6,000 HP", "6,000 HP"], ["9,000 HP", "9,000 HP"], ["12,000 HP", "12,000 HP"]], 2, "દાહોદમાં 9,000 HPનાં ઇલેક્ટ્રિક માલવાહક એન્જિન બને છે.", "Dahod builds 9,000 HP electric freight engines."),
  },
  vadodara: {
    medium: q("ડભોઈ કયા ઐતિહાસિક દરવાજા માટે જાણીતું છે?", "Dabhoi is known for which historic gate?", [["હીરા ભાગોળ", "Hira Bhagol"], ["તીન દરવાજા", "Teen Darwaja"], ["કીર્તિ તોરણ", "Kirti Toran"], ["દિલ્હી દરવાજા", "Delhi Darwaja"]], 0, "ડભોઈના કિલ્લાનો હીરા ભાગોળ દરવાજો કોતરણી માટે જાણીતો છે.", "Dabhoi fort's Hira Bhagol gate is famous for its carving."),
    hard: q("લક્ષ્મી વિલાસ પેલેસ બકિંગહામ પેલેસથી કેટલો મોટો છે?", "How many times the size of Buckingham Palace is Laxmi Vilas Palace?", [["બમણો", "Twice"], ["ત્રણ ગણો", "Three times"], ["ચાર ગણો", "Four times"], ["દસ ગણો", "Ten times"]], 2, "લગભગ ચાર ગણો, દુનિયાનાં મોટાં ખાનગી રહેઠાણોમાંનો એક.", "About four times, one of the largest private homes in the world."),
  },
  "chhota-udepur": {
    medium: q("કુસુમ વિલાસ પેલેસ ક્યાં છે?", "Where is Kusum Vilas Palace?", [["છોટા ઉદેપુર", "Chhota Udepur"], ["વડોદરા", "Vadodara"], ["ગોંડલ", "Gondal"], ["રાજપીપળા", "Rajpipla"]], 0, "છોટા ઉદેપુર નગરમાં રાજવીઓનો મહેલ.", "It is the royal palace in Chhota Udepur town."),
    hard: q("પિઠોરા ચિત્રો પરંપરાગત રીતે ક્યાં દોરાય છે?", "Where are Pithora paintings traditionally made?", [["ઘરની દીવાલ પર", "On the walls of the home"], ["કાપડ પર", "On cloth"], ["તાડપત્ર પર", "On palm leaves"], ["માટીનાં વાસણ પર", "On pots"]], 0, "રાઠવા પરિવારો ઘરની અંદરની દીવાલ પર પવિત્ર પિઠોરા દોરાવે છે.", "Rathwa families have the sacred Pithora painted on an inner wall of the home."),
  },
  rajkot: {
    medium: q("નવલખા પેલેસ કયા તાલુકામાં છે?", "Naulakha Palace is in which taluka?", [["ગોંડલ", "Gondal"], ["જેતપુર", "Jetpur"], ["ઉપલેટા", "Upleta"], ["જસદણ", "Jasdan"]], 0, "નવલખા પેલેસ ગોંડલમાં છે.", "Naulakha Palace is in Gondal."),
    hard: q("હીરાસરનું રાજકોટ આંતરરાષ્ટ્રીય એરપોર્ટ કયા વર્ષે ખુલ્યું?", "In which year did Rajkot International Airport at Hirasar open?", [["2019", "2019"], ["2021", "2021"], ["2023", "2023"], ["2025", "2025"]], 2, "જુલાઈ 2023માં.", "In July 2023."),
  },
  morbi: {
    medium: q("સિરામિક ઉપરાંત મોરબી શેના ઉદ્યોગ માટે જાણીતું છે?", "Besides ceramics, Morbi is known for which industry?", [["દીવાલ ઘડિયાળ", "Wall clocks"], ["હીરા", "Diamonds"], ["પતંગ", "Kites"], ["ચા", "Tea"]], 0, "મોરબી દીવાલ ઘડિયાળોનું મોટું કેન્દ્ર છે.", "Morbi is a big centre for wall clocks."),
    hard: q("દયાનંદ સરસ્વતીની 200મી જન્મજયંતી કયા વર્ષે ઉજવાઈ?", "In which year was Dayanand Saraswati's 200th birth anniversary celebrated?", [["2020", "2020"], ["2022", "2022"], ["2024", "2024"], ["2026", "2026"]], 2, "2024માં ટંકારામાં રાષ્ટ્રીય ઉજવણી થઈ.", "A national celebration was held at Tankara in 2024."),
  },
  jamnagar: {
    medium: q("જામનગરની કઈ વાનગી જાણીતી છે?", "Which snack is Jamnagar known for?", [["કચોરી", "Kachori"], ["ગાંઠિયા", "Gathiya"], ["ખાખરા", "Khakhra"], ["ઢોકળાં", "Dhokla"]], 0, "જામનગરની કચોરી જાણીતી છે.", "Jamnagar is known for its kachori."),
    hard: q("WHO પરંપરાગત દવા વૈશ્વિક કેન્દ્રનો શિલાન્યાસ કયા વર્ષે થયો?", "In which year was the foundation stone of WHO's traditional medicine centre laid?", [["2019", "2019"], ["2022", "2022"], ["2024", "2024"], ["2026", "2026"]], 1, "એપ્રિલ 2022માં જામનગરમાં.", "In April 2022, in Jamnagar."),
  },
  "devbhumi-dwarka": {
    medium: q("સુદર્શન સેતુ કયા વર્ષે ખુલ્લો મુકાયો?", "In which year was Sudarshan Setu opened?", [["2020", "2020"], ["2022", "2022"], ["2024", "2024"], ["2026", "2026"]], 2, "ફેબ્રુઆરી 2024માં.", "In February 2024."),
    hard: q("ઓખા અને બેટ દ્વારકા કયા તાલુકામાં છે?", "Okha and Bet Dwarka are in which taluka?", [["દ્વારકા", "Dwarka"], ["ખંભાળિયા", "Khambhalia"], ["કલ્યાણપુર", "Kalyanpur"], ["ભાણવડ", "Bhanvad"]], 0, "ઓખામંડળ દ્વારકા તાલુકામાં આવે છે.", "The Okhamandal area falls in Dwarka taluka."),
  },
  porbandar: {
    medium: q("બરડો ડુંગર કયા તાલુકામાં છે?", "The Barda hills are in which taluka?", [["રાણાવાવ", "Ranavav"], ["કુતિયાણા", "Kutiyana"], ["પોરબંદર", "Porbandar"], ["ભાણવડ", "Bhanvad"]], 0, "બરડો રાણાવાવ તાલુકામાં છે.", "Barda lies in Ranavav taluka."),
    hard: q("ગાંધીજીનો જન્મ કઈ તારીખે થયો?", "On what date was Gandhiji born?", [["2 ઑક્ટોબર 1869", "2 October 1869"], ["31 ઑક્ટોબર 1875", "31 October 1875"], ["30 જાન્યુઆરી 1948", "30 January 1948"], ["2 ઑક્ટોબર 1879", "2 October 1879"]], 0, "2 ઑક્ટોબર 1869ના રોજ પોરબંદરમાં.", "On 2 October 1869 in Porbandar."),
  },
  junagadh: {
    medium: q("જૂનાગઢમાં અશોકના કેટલા શિલાલેખ છે?", "How many of Ashoka's edicts are at Junagadh?", [["4", "4"], ["8", "8"], ["14", "14"], ["21", "21"]], 2, "એક જ ખડક પર 14 મુખ્ય શિલાલેખ.", "Fourteen major edicts on a single rock."),
    hard: q("ઉપરકોટમાં અડી કડી વાવ ઉપરાંત કયો કૂવો છે?", "Besides Adi Kadi Vav, which well is inside Uparkot?", [["નવઘણ કૂવો", "Navghan Kuvo"], ["રાણી કૂવો", "Rani Kuvo"], ["ઝાંઝરી કૂવો", "Jhanjhari Kuvo"], ["મીઠો કૂવો", "Mitho Kuvo"]], 0, "નવઘણ કૂવો ઉપરકોટનો પ્રાચીન પગથિયાંવાળો કૂવો છે.", "Navghan Kuvo is Uparkot's ancient stepped well."),
  },
  "gir-somnath": {
    medium: q("કેસર કેરીનું મુખ્ય બજાર કયા તાલુકામાં છે?", "The main market for Kesar mangoes is in which taluka?", [["તાલાળા", "Talala"], ["ઉના", "Una"], ["કોડીનાર", "Kodinar"], ["સૂત્રાપાડા", "Sutrapada"]], 0, "તાલાળા કેસર કેરીનું મોટું બજાર છે.", "Talala is the big market for Kesar mangoes."),
    hard: q("સોમનાથ પ્રોમેનેડ કયા વર્ષે ખુલ્લું મુકાયું?", "In which year was the Somnath promenade opened?", [["2017", "2017"], ["2019", "2019"], ["2021", "2021"], ["2023", "2023"]], 2, "ઑગસ્ટ 2021માં.", "In August 2021."),
  },
  amreli: {
    medium: q("ખેતી ઉપરાંત અમરેલીનાં ગામડાંમાં કયો ઉદ્યોગ છે?", "Besides farming, which industry runs in Amreli's villages?", [["હીરા ઘસવા", "Diamond cutting"], ["સિરામિક", "Ceramics"], ["ચા", "Tea"], ["ઓટો", "Autos"]], 0, "ગામેગામ હીરા ઘસવાનાં કારખાનાં છે.", "Diamond-cutting units run in many villages."),
    hard: q("કુંકાવાવ-વડિયા કયા જિલ્લાનો તાલુકો છે?", "Kunkavav-Vadia is a taluka of which district?", [["અમરેલી", "Amreli"], ["રાજકોટ", "Rajkot"], ["જૂનાગઢ", "Junagadh"], ["ભાવનગર", "Bhavnagar"]], 0, "કુંકાવાવ-વડિયા અમરેલીના 11 તાલુકામાંનો એક છે.", "Kunkavav-Vadia is one of Amreli's 11 talukas."),
  },
  bhavnagar: {
    medium: q("નીલમબાગ પેલેસ કોનો મહેલ હતો?", "Nilambag Palace belonged to whom?", [["ભાવનગરના મહારાજા", "The Maharaja of Bhavnagar"], ["વડોદરાના ગાયકવાડ", "The Gaekwads of Vadodara"], ["જૂનાગઢના નવાબ", "The Nawab of Junagadh"], ["કચ્છના રાવ", "The Rao of Kutch"]], 0, "ભાવનગરના ગોહિલ મહારાજાનો મહેલ.", "It was the palace of Bhavnagar's Gohil Maharaja."),
    hard: q("ભાવનગરમાં બનતું દુનિયાનું પહેલું કયું ટર્મિનલ છે?", "Bhavnagar is building the world's first port terminal for what?", [["CNG", "CNG"], ["LNG", "LNG"], ["હાઇડ્રોજન", "Hydrogen"], ["કોલસો", "Coal"]], 0, "દુનિયાનું પહેલું CNG બંદર ટર્મિનલ.", "The world's first CNG port terminal."),
  },
  botad: {
    medium: q("બોટાદ જિલ્લો કયા બે જિલ્લામાંથી બન્યો?", "Botad district was formed from which two districts?", [["ભાવનગર અને અમદાવાદ", "Bhavnagar and Ahmedabad"], ["રાજકોટ અને અમરેલી", "Rajkot and Amreli"], ["સુરેન્દ્રનગર અને રાજકોટ", "Surendranagar and Rajkot"], ["અમદાવાદ અને ખેડા", "Ahmedabad and Kheda"]], 0, "2013માં ભાવનગર અને અમદાવાદમાંથી.", "In 2013, from Bhavnagar and Ahmedabad."),
    hard: q("બોટાદ કયા રાષ્ટ્રીય શાયરની ભૂમિ તરીકે ઓળખાય છે?", "Botad is remembered as the land of which national poet?", [["ઝવેરચંદ મેઘાણી", "Zaverchand Meghani"], ["નર્મદ", "Narmad"], ["કલાપી", "Kalapi"], ["પ્રેમાનંદ", "Premanand"]], 0, "રાષ્ટ્રીય શાયર ઝવેરચંદ મેઘાણીનો આ ધરતી સાથે ઊંડો સંબંધ છે.", "The national poet Zaverchand Meghani is closely tied to this land."),
  },
  surendranagar: {
    medium: q("ઘુડખર અભયારણ્ય કયા તાલુકામાં છે?", "The Wild Ass Sanctuary is in which taluka?", [["દસાડા", "Dasada"], ["ચોટીલા", "Chotila"], ["લીંબડી", "Limbdi"], ["મૂળી", "Muli"]], 0, "દસાડા પાસેથી નાના રણમાં જવાય છે.", "Dasada is the gateway to the Little Rann."),
    hard: q("થાનગઢ કયા ઉદ્યોગ માટે જાણીતું છે?", "Thangadh is known for which industry?", [["સિરામિક", "Ceramics"], ["કાપડ", "Textiles"], ["હીરા", "Diamonds"], ["ઓટો", "Autos"]], 0, "થાનગઢમાં સિરામિક અને સેનિટરીવેર બને છે.", "Thangadh makes ceramics and sanitaryware."),
  },
  bharuch: {
    medium: q("અંકલેશ્વર કયા ઉદ્યોગ માટે જાણીતું છે?", "Ankleshwar is known for which industry?", [["રસાયણ", "Chemicals"], ["હીરા", "Diamonds"], ["ઘડિયાળ", "Clocks"], ["કેરી", "Mangoes"]], 0, "અંકલેશ્વર રસાયણ ઉદ્યોગનું મોટું કેન્દ્ર છે.", "Ankleshwar is a major chemicals hub."),
    hard: q("ભાડભૂત બેરેજ કઈ નદી પર બને છે?", "The Bhadbhut barrage is being built on which river?", [["નર્મદા", "Narmada"], ["તાપી", "Tapi"], ["મહી", "Mahi"], ["કીમ", "Kim"]], 0, "દરિયાનું ખારું પાણી રોકવા નર્મદા પર.", "On the Narmada, to keep out sea water."),
  },
  narmada: {
    medium: q("સ્ટેચ્યુ ઓફ યુનિટી કયા તાલુકામાં છે?", "The Statue of Unity is in which taluka?", [["ગરુડેશ્વર", "Garudeshwar"], ["નાંદોદ", "Nandod"], ["ડેડિયાપાડા", "Dediapada"], ["તિલકવાડા", "Tilakwada"]], 0, "સ્ટેચ્યુ ગરુડેશ્વર તાલુકામાં છે.", "The statue is in Garudeshwar taluka."),
    hard: q("સ્ટેચ્યુ ઓફ યુનિટીનું લોકાર્પણ કયા વર્ષે થયું?", "In which year was the Statue of Unity unveiled?", [["2014", "2014"], ["2016", "2016"], ["2018", "2018"], ["2020", "2020"]], 2, "31 ઑક્ટોબર 2018ના રોજ.", "On 31 October 2018."),
  },
  navsari: {
    medium: q("બીલીમોરા સ્ટેશન કઈ રેલ લાઇનનું નવું સ્ટેશન છે?", "Bilimora is a new station on which line?", [["બુલેટ ટ્રેન", "The bullet train"], ["મેટ્રો", "The metro"], ["નેરોગેજ", "A narrow-gauge line"], ["ટ્રામ", "A tram"]], 0, "મુંબઈ-અમદાવાદ હાઈ સ્પીડ રેલ.", "The Mumbai-Ahmedabad high-speed line."),
    hard: q("ગાંધીજીએ દાંડીમાં મીઠું કઈ તારીખે ઉપાડ્યું?", "On what date did Gandhiji pick up salt at Dandi?", [["12 માર્ચ 1930", "12 March 1930"], ["6 એપ્રિલ 1930", "6 April 1930"], ["15 ઑગસ્ટ 1930", "15 August 1930"], ["26 જાન્યુઆરી 1931", "26 January 1931"]], 1, "6 એપ્રિલ 1930ની સવારે.", "On the morning of 6 April 1930."),
  },
  tapi: {
    medium: q("2025 પછી તાપીમાં કેટલા તાલુકા છે?", "How many talukas does Tapi have after 2025?", [["6", "6"], ["7", "7"], ["8", "8"], ["10", "10"]], 2, "7 જૂના અને ઉકાઈ ઉમેરાતાં 8.", "Eight: the seven old ones plus Ukai."),
    hard: q("ઉકાઈ ડેમનું પાણી અને વીજળી કયા મોટા શહેર સુધી પહોંચે છે?", "Ukai Dam supplies water and power as far as which big city?", [["સુરત", "Surat"], ["વડોદરા", "Vadodara"], ["અમદાવાદ", "Ahmedabad"], ["મુંબઈ", "Mumbai"]], 0, "ઉકાઈ સુરત સુધી પાણી અને વીજળી પહોંચાડે છે.", "Ukai supplies water and power as far as Surat."),
  },
  valsad: {
    medium: q("ઉદવાડા કયા તાલુકામાં છે?", "Udvada is in which taluka?", [["પારડી", "Pardi"], ["વાપી", "Vapi"], ["ધરમપુર", "Dharampur"], ["ઉમરગામ", "Umbergaon"]], 0, "ઉદવાડા પારડી તાલુકામાં છે.", "Udvada is in Pardi taluka."),
    hard: q("ઉદવાડાના આતશ બહેરામનું નામ શું છે?", "What is Udvada's Atash Behram called?", [["ઈરાનશાહ", "Iranshah"], ["વાડિયાજી", "Wadiaji"], ["અંજુમન", "Anjuman"], ["બનાજી", "Banaji"]], 0, "ઈરાનશાહ આતશ બહેરામ પારસીઓની સૌથી પવિત્ર અગ્નિ છે.", "The Iranshah Atash Behram holds the Parsis' most sacred fire."),
  },
};
