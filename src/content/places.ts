import type { T } from "@/lib/i18n";

/**
 * મેં ફરેલું ગુજરાત: the place list (179 places, reviewed in the "place list" Sheet)
 * and the bingo cards built from it. Generated from the Sheet; edit there, then regenerate.
 */
export type CategoryId = "faith" | "heritage" | "ancient" | "memorials" | "museums" | "wildlife" | "beaches" | "nature" | "newgujarat" | "festivals";
export type Place = { id: string; cat: CategoryId; gu: string; en: string; district: string };

export const CATEGORIES: { id: CategoryId; name: T; icon: string }[] = [
  {
    "id": "faith",
    "name": {
      "gu": "આસ્થાનાં સ્થળો",
      "en": "Faith and pilgrimage"
    },
    "icon": "🛕"
  },
  {
    "id": "heritage",
    "name": {
      "gu": "ઐતિહાસિક વારસો",
      "en": "Forts, palaces and stepwells"
    },
    "icon": "🏰"
  },
  {
    "id": "ancient",
    "name": {
      "gu": "પ્રાચીન ગુજરાત",
      "en": "UNESCO, Indus and Buddhist sites"
    },
    "icon": "🏺"
  },
  {
    "id": "memorials",
    "name": {
      "gu": "સ્મારકો",
      "en": "Memorials"
    },
    "icon": "🕊️"
  },
  {
    "id": "museums",
    "name": {
      "gu": "મ્યુઝિયમ",
      "en": "Museums"
    },
    "icon": "🖼️"
  },
  {
    "id": "wildlife",
    "name": {
      "gu": "વન્યજીવન અને પક્ષીઓ",
      "en": "Wildlife and birds"
    },
    "icon": "🦁"
  },
  {
    "id": "beaches",
    "name": {
      "gu": "દરિયાકિનારા",
      "en": "Beaches and islands"
    },
    "icon": "🏖️"
  },
  {
    "id": "nature",
    "name": {
      "gu": "કુદરત: રણ, પહાડ, ધોધ, તળાવ",
      "en": "Nature: desert, hills, waterfalls, lakes"
    },
    "icon": "⛰️"
  },
  {
    "id": "newgujarat",
    "name": {
      "gu": "નવું ગુજરાત",
      "en": "New Gujarat"
    },
    "icon": "🌉"
  },
  {
    "id": "festivals",
    "name": {
      "gu": "મેળા અને ઉત્સવ",
      "en": "Fairs and festivals"
    },
    "icon": "🪁"
  }
];

export const PLACES: Place[] = [{"id": "p001","cat": "faith","gu": "સોમનાથ મંદિર","en": "Somnath Temple","district": "gir-somnath"},{"id": "p002","cat": "faith","gu": "દ્વારકાધીશ મંદિર","en": "Dwarkadhish Temple","district": "devbhumi-dwarka"},{"id": "p003","cat": "faith","gu": "નાગેશ્વર જ્યોતિર્લિંગ","en": "Nageshwar Jyotirlinga","district": "devbhumi-dwarka"},{"id": "p004","cat": "faith","gu": "રુક્મિણી મંદિર","en": "Rukmini Temple","district": "devbhumi-dwarka"},{"id": "p005","cat": "faith","gu": "બેટ દ્વારકા","en": "Bet Dwarka","district": "devbhumi-dwarka"},{"id": "p006","cat": "faith","gu": "અંબાજી મંદિર","en": "Ambaji Temple","district": "banaskantha"},{"id": "p007","cat": "faith","gu": "પાવાગઢ કાલિકા માતા મંદિર","en": "Pavagadh Kalika Mata Temple","district": "panchmahal"},{"id": "p008","cat": "faith","gu": "ગિરનાર","en": "Girnar","district": "junagadh"},{"id": "p009","cat": "faith","gu": "પાલીતાણા શત્રુંજય","en": "Palitana Shatrunjay","district": "bhavnagar"},{"id": "p010","cat": "faith","gu": "શામળાજી મંદિર","en": "Shamlaji Temple","district": "aravalli"},{"id": "p011","cat": "faith","gu": "ડાકોર રણછોડરાયજી મંદિર","en": "Ranchhodraiji Temple, Dakor","district": "kheda"},{"id": "p012","cat": "faith","gu": "ગળતેશ્વર મહાદેવ","en": "Galteshwar Mahadev","district": "kheda"},{"id": "p013","cat": "faith","gu": "બહુચરાજી મંદિર","en": "Bahuchar Mata Temple, Becharaji","district": "mehsana"},{"id": "p014","cat": "faith","gu": "તારંગા જૈન તીર્થ","en": "Taranga Jain Tirth","district": "mehsana"},{"id": "p015","cat": "faith","gu": "અક્ષરધામ, ગાંધીનગર","en": "Akshardham, Gandhinagar","district": "gandhinagar"},{"id": "p016","cat": "faith","gu": "અડાલજ ત્રિમંદિર","en": "Adalaj Trimandir","district": "gandhinagar"},{"id": "p017","cat": "faith","gu": "કાલુપુર સ્વામિનારાયણ મંદિર","en": "Swaminarayan Temple, Kalupur","district": "ahmedabad"},{"id": "p018","cat": "faith","gu": "હઠીસિંહનાં દેરાં","en": "Hutheesing Jain Temple","district": "ahmedabad"},{"id": "p019","cat": "faith","gu": "મેગેન અબ્રાહમ સિનેગોગ","en": "Magen Abraham Synagogue","district": "ahmedabad"},{"id": "p020","cat": "faith","gu": "સાળંગપુર હનુમાન મંદિર","en": "Sarangpur Hanuman Temple","district": "botad"},{"id": "p021","cat": "faith","gu": "નિષ્કલંક મહાદેવ, કોળિયાક","en": "Nishkalank Mahadev, Koliyak","district": "bhavnagar"},{"id": "p022","cat": "faith","gu": "ખોડિયાર મંદિર, રાજપરા","en": "Khodiyar Mandir, Rajpara","district": "bhavnagar"},{"id": "p023","cat": "faith","gu": "કોટેશ્વર મહાદેવ","en": "Koteshwar Mahadev","district": "kutch"},{"id": "p024","cat": "faith","gu": "નારાયણ સરોવર","en": "Narayan Sarovar","district": "kutch"},{"id": "p025","cat": "faith","gu": "ભદ્રેશ્વર જૈન દેરાસર","en": "Bhadreshwar Jain Temple","district": "kutch"},{"id": "p026","cat": "faith","gu": "તુલસીશ્યામ","en": "Tulsishyam","district": "amreli"},{"id": "p027","cat": "faith","gu": "સુદામા મંદિર","en": "Sudama Mandir","district": "porbandar"},{"id": "p028","cat": "faith","gu": "ભાલકા તીર્થ","en": "Bhalka Tirth","district": "gir-somnath"},{"id": "p029","cat": "faith","gu": "કબીરવડ","en": "Kabirvad","district": "bharuch"},{"id": "p030","cat": "faith","gu": "ઉદવાડા આતશ બહેરામ","en": "Udvada Atash Behram","district": "valsad"},{"id": "p031","cat": "faith","gu": "પંચાસરા પાર્શ્વનાથ દેરાસર","en": "Panchasara Parshwanath Derasar","district": "patan"},{"id": "p032","cat": "heritage","gu": "અડાલજની વાવ","en": "Adalaj ni Vav","district": "gandhinagar"},{"id": "p033","cat": "heritage","gu": "દાદા હરિરની વાવ","en": "Dada Harir ni Vav","district": "ahmedabad"},{"id": "p034","cat": "heritage","gu": "સીદી સૈયદની જાળી","en": "Sidi Saiyyed ni Jali","district": "ahmedabad"},{"id": "p035","cat": "heritage","gu": "ઝૂલતા મિનારા","en": "Jhulta Minara","district": "ahmedabad"},{"id": "p036","cat": "heritage","gu": "ભદ્રનો કિલ્લો","en": "Bhadra Fort","district": "ahmedabad"},{"id": "p037","cat": "heritage","gu": "જામા મસ્જિદ, અમદાવાદ","en": "Jama Masjid, Ahmedabad","district": "ahmedabad"},{"id": "p038","cat": "heritage","gu": "સરખેજ રોજા","en": "Sarkhej Roza","district": "ahmedabad"},{"id": "p039","cat": "heritage","gu": "લક્ષ્મી વિલાસ પેલેસ","en": "Laxmi Vilas Palace","district": "vadodara"},{"id": "p040","cat": "heritage","gu": "કીર્તિ મંદિર, વડોદરા","en": "Kirti Mandir, Vadodara","district": "vadodara"},{"id": "p041","cat": "heritage","gu": "મોઢેરા સૂર્ય મંદિર","en": "Modhera Sun Temple","district": "mehsana"},{"id": "p042","cat": "heritage","gu": "કીર્તિ તોરણ, વડનગર","en": "Kirti Toran, Vadnagar","district": "mehsana"},{"id": "p043","cat": "heritage","gu": "આયના મહેલ","en": "Aina Mahal","district": "kutch"},{"id": "p044","cat": "heritage","gu": "પ્રાગ મહેલ","en": "Prag Mahal","district": "kutch"},{"id": "p045","cat": "heritage","gu": "વિજય વિલાસ પેલેસ","en": "Vijay Vilas Palace","district": "kutch"},{"id": "p046","cat": "heritage","gu": "લખપત કિલ્લો અને ગુરુદ્વારા","en": "Lakhpat Fort and Gurudwara","district": "kutch"},{"id": "p047","cat": "heritage","gu": "છતરડી, ભુજ","en": "Royal Chhatardis, Bhuj","district": "kutch"},{"id": "p048","cat": "heritage","gu": "ઉપરકોટ કિલ્લો","en": "Uparkot Fort","district": "junagadh"},{"id": "p049","cat": "heritage","gu": "અડી કડી વાવ અને નવઘણ કૂવો","en": "Adi Kadi Vav and Navghan Kuvo","district": "junagadh"},{"id": "p050","cat": "heritage","gu": "મહોબત મકબરો","en": "Mahabat Maqbara","district": "junagadh"},{"id": "p051","cat": "heritage","gu": "નીલમબાગ પેલેસ","en": "Nilambag Palace","district": "bhavnagar"},{"id": "p052","cat": "heritage","gu": "ભૂજિયો કોઠો","en": "Bhujiyo Kotho","district": "jamnagar"},{"id": "p053","cat": "heritage","gu": "રણજીત વિલાસ પેલેસ, વાંકાનેર","en": "Ranjit Vilas Palace, Wankaner","district": "morbi"},{"id": "p054","cat": "heritage","gu": "મણિ મંદિર, મોરબી","en": "Mani Mandir, Morbi","district": "morbi"},{"id": "p055","cat": "heritage","gu": "કુસુમ વિલાસ પેલેસ","en": "Kusum Vilas Palace","district": "chhota-udepur"},{"id": "p056","cat": "heritage","gu": "ઈડરિયો ગઢ","en": "Idariyo Gadh","district": "sabarkantha"},{"id": "p057","cat": "heritage","gu": "સુરતનો કિલ્લો","en": "Surat Castle","district": "surat"},{"id": "p058","cat": "heritage","gu": "ડચ અને અંગ્રેજ કબ્રસ્તાન, સુરત","en": "Dutch and English Cemeteries, Surat","district": "surat"},{"id": "p059","cat": "ancient","gu": "રાણકી વાવ (યુનેસ્કો)","en": "Rani ki Vav (UNESCO)","district": "patan"},{"id": "p060","cat": "ancient","gu": "ચાંપાનેર-પાવાગઢ (યુનેસ્કો)","en": "Champaner-Pavagadh (UNESCO)","district": "panchmahal"},{"id": "p061","cat": "ancient","gu": "ધોળાવીરા (યુનેસ્કો)","en": "Dholavira (UNESCO)","district": "kutch"},{"id": "p062","cat": "ancient","gu": "અમદાવાદ હેરિટેજ વોક (યુનેસ્કો)","en": "Historic City of Ahmedabad heritage walk (UNESCO)","district": "ahmedabad"},{"id": "p063","cat": "ancient","gu": "લોથલ","en": "Lothal","district": "ahmedabad"},{"id": "p064","cat": "ancient","gu": "સુરકોટડા","en": "Surkotada","district": "kutch"},{"id": "p065","cat": "ancient","gu": "અશોકના શિલાલેખ, જૂનાગઢ","en": "Ashokan Edicts, Junagadh","district": "junagadh"},{"id": "p066","cat": "ancient","gu": "બૌદ્ધ ગુફાઓ, જૂનાગઢ","en": "Buddhist Caves, Junagadh","district": "junagadh"},{"id": "p067","cat": "ancient","gu": "બૌદ્ધ મઠ, વડનગર","en": "Buddhist Monastery, Vadnagar","district": "mehsana"},{"id": "p068","cat": "ancient","gu": "દેવની મોરી","en": "Dev ni Mori","district": "aravalli"},{"id": "p069","cat": "ancient","gu": "તળાજાની ગુફાઓ","en": "Talaja Caves","district": "bhavnagar"},{"id": "p070","cat": "ancient","gu": "કડિયા ડુંગરની ગુફાઓ","en": "Kadia Dungar Caves","district": "bharuch"},{"id": "p071","cat": "ancient","gu": "ખંભાલીડાની ગુફાઓ","en": "Khambhalida Caves","district": "rajkot"},{"id": "p072","cat": "ancient","gu": "સિયોતની ગુફાઓ","en": "Siyot Caves","district": "kutch"},{"id": "p073","cat": "ancient","gu": "રૈયોલી ડાયનાસોર પાર્ક, બાલાસિનોર","en": "Raiyoli Dinosaur Fossil Park, Balasinor","district": "mahisagar"},{"id": "p074","cat": "memorials","gu": "સ્ટેચ્યુ ઓફ યુનિટી","en": "Statue of Unity","district": "narmada"},{"id": "p075","cat": "memorials","gu": "સ્મૃતિવન ભૂકંપ સ્મારક","en": "Smritivan Earthquake Memorial","district": "kutch"},{"id": "p076","cat": "memorials","gu": "સાબરમતી આશ્રમ","en": "Sabarmati Ashram","district": "ahmedabad"},{"id": "p077","cat": "memorials","gu": "કોચરબ આશ્રમ","en": "Kochrab Ashram","district": "ahmedabad"},{"id": "p078","cat": "memorials","gu": "સરદાર વલ્લભભાઈ પટેલ રાષ્ટ્રીય સ્મારક","en": "Sardar Vallabhbhai Patel National Memorial","district": "ahmedabad"},{"id": "p079","cat": "memorials","gu": "કીર્તિ મંદિર, પોરબંદર","en": "Kirti Mandir, Porbandar","district": "porbandar"},{"id": "p080","cat": "memorials","gu": "કબા ગાંધીનો ડેલો","en": "Kaba Gandhi no Delo","district": "rajkot"},{"id": "p081","cat": "memorials","gu": "રાષ્ટ્રીય મીઠા સત્યાગ્રહ સ્મારક, દાંડી","en": "National Salt Satyagraha Memorial, Dandi","district": "navsari"},{"id": "p082","cat": "memorials","gu": "દાંડી કુટિર","en": "Dandi Kutir","district": "gandhinagar"},{"id": "p083","cat": "memorials","gu": "ગાંધી સ્મૃતિ, ભાવનગર","en": "Gandhi Smriti, Bhavnagar","district": "bhavnagar"},{"id": "p084","cat": "memorials","gu": "ક્રાંતિ તીર્થ, માંડવી","en": "Kranti Teerth (Shyamji Krishna Varma Memorial), Mandvi","district": "kutch"},{"id": "p085","cat": "memorials","gu": "સરદાર પટેલ સ્મારક, કરમસદ","en": "Sardar Patel Memorial, Karamsad","district": "anand"},{"id": "p086","cat": "memorials","gu": "પાલ-દઢવાવ શહીદ સ્મારક","en": "Pal-Dadhvav Martyrs' Memorial","district": "sabarkantha"},{"id": "p087","cat": "memorials","gu": "માનગઢ ધામ","en": "Mangadh Dham","district": "mahisagar"},{"id": "p088","cat": "museums","gu": "કેલિકો મ્યુઝિયમ","en": "Calico Museum of Textiles","district": "ahmedabad"},{"id": "p089","cat": "museums","gu": "ઓટો વર્લ્ડ વિન્ટેજ કાર મ્યુઝિયમ","en": "Auto World Vintage Car Museum","district": "ahmedabad"},{"id": "p090","cat": "museums","gu": "પતંગ મ્યુઝિયમ","en": "Kite Museum","district": "ahmedabad"},{"id": "p091","cat": "museums","gu": "વિક્રમ સારાભાઈ સ્પેસ એક્ઝિબિશન","en": "Vikram Sarabhai Space Exhibition Centre","district": "ahmedabad"},{"id": "p092","cat": "museums","gu": "લાલભાઈ દલપતભાઈ મ્યુઝિયમ","en": "Lalbhai Dalpatbhai Museum","district": "ahmedabad"},{"id": "p093","cat": "museums","gu": "આદિવાસી મ્યુઝિયમ, ગુજરાત વિદ્યાપીઠ","en": "Tribal Museum, Gujarat Vidyapith","district": "ahmedabad"},{"id": "p094","cat": "museums","gu": "બરોડા મ્યુઝિયમ અને પિક્ચર ગેલેરી","en": "Baroda Museum and Picture Gallery","district": "vadodara"},{"id": "p095","cat": "museums","gu": "મહારાજા ફતેહસિંહ મ્યુઝિયમ","en": "Maharaja Fatehsingh Museum","district": "vadodara"},{"id": "p096","cat": "museums","gu": "કચ્છ મ્યુઝિયમ","en": "Kutch Museum","district": "kutch"},{"id": "p097","cat": "museums","gu": "એલએલડીસી ક્રાફ્ટ્સ મ્યુઝિયમ, અજરખપુર","en": "LLDC Crafts Museum, Ajrakhpur","district": "kutch"},{"id": "p098","cat": "museums","gu": "વોટસન મ્યુઝિયમ","en": "Watson Museum","district": "rajkot"},{"id": "p099","cat": "museums","gu": "મહાત્મા ગાંધી મ્યુઝિયમ, રાજકોટ","en": "Mahatma Gandhi Museum, Rajkot","district": "rajkot"},{"id": "p100","cat": "museums","gu": "ઢીંગલી મ્યુઝિયમ","en": "Rotary Doll Museum","district": "rajkot"},{"id": "p101","cat": "museums","gu": "પાટણ પટોળા હેરિટેજ મ્યુઝિયમ","en": "Patan Patola Heritage Museum","district": "patan"},{"id": "p102","cat": "museums","gu": "પ્રભાસ પાટણ મ્યુઝિયમ","en": "Prabhas Patan Museum","district": "gir-somnath"},{"id": "p103","cat": "museums","gu": "સમ્રાટ સંપ્રતિ મ્યુઝિયમ","en": "Samrat Samprati Museum","district": "gandhinagar"},{"id": "p104","cat": "museums","gu": "વડનગર પુરાતત્વ અનુભવ મ્યુઝિયમ","en": "Vadnagar Archaeological Experiential Museum","district": "mehsana"},{"id": "p105","cat": "wildlife","gu": "ગીર રાષ્ટ્રીય ઉદ્યાન","en": "Gir National Park","district": "gir-somnath"},{"id": "p106","cat": "wildlife","gu": "દેવળિયા સફારી પાર્ક","en": "Devalia Safari Park","district": "gir-somnath"},{"id": "p107","cat": "wildlife","gu": "આંબરડી સફારી પાર્ક","en": "Ambardi Safari Park","district": "amreli"},{"id": "p108","cat": "wildlife","gu": "વેળાવદર કાળિયાર ઉદ્યાન","en": "Velavadar Blackbuck National Park","district": "bhavnagar"},{"id": "p109","cat": "wildlife","gu": "ઘુડખર અભયારણ્ય, નાનું રણ","en": "Wild Ass Sanctuary, Little Rann","district": "surendranagar"},{"id": "p110","cat": "wildlife","gu": "મરીન નેશનલ પાર્ક","en": "Marine National Park","district": "jamnagar"},{"id": "p111","cat": "wildlife","gu": "ખીજડિયા પક્ષી અભયારણ્ય","en": "Khijadiya Bird Sanctuary","district": "jamnagar"},{"id": "p112","cat": "wildlife","gu": "નળ સરોવર","en": "Nal Sarovar","district": "ahmedabad"},{"id": "p113","cat": "wildlife","gu": "થોળ તળાવ","en": "Thol Lake","district": "mehsana"},{"id": "p114","cat": "wildlife","gu": "છારી-ઢંઢ","en": "Chhari-Dhand Wetland","district": "kutch"},{"id": "p115","cat": "wildlife","gu": "ઘોરાડ અભયારણ્ય, નલિયા","en": "Great Indian Bustard Sanctuary, Naliya","district": "kutch"},{"id": "p116","cat": "wildlife","gu": "વાંસદા રાષ્ટ્રીય ઉદ્યાન","en": "Vansda National Park","district": "navsari"},{"id": "p117","cat": "wildlife","gu": "પૂર્ણા અભયારણ્ય","en": "Purna Wildlife Sanctuary","district": "dang"},{"id": "p118","cat": "wildlife","gu": "જાંબુઘોડા અભયારણ્ય","en": "Jambughoda Wildlife Sanctuary","district": "panchmahal"},{"id": "p119","cat": "wildlife","gu": "રતનમહાલ રીંછ અભયારણ્ય","en": "Ratanmahal Sloth Bear Sanctuary","district": "dahod"},{"id": "p120","cat": "wildlife","gu": "જેસોર રીંછ અભયારણ્ય","en": "Jessore Sloth Bear Sanctuary","district": "banaskantha"},{"id": "p121","cat": "wildlife","gu": "શૂલપાણેશ્વર અભયારણ્ય","en": "Shoolpaneshwar Wildlife Sanctuary","district": "narmada"},{"id": "p122","cat": "wildlife","gu": "પોળો ફોરેસ્ટ","en": "Polo Forest","district": "sabarkantha"},{"id": "p123","cat": "wildlife","gu": "બરડા અભયારણ્ય","en": "Barda Wildlife Sanctuary","district": "porbandar"},{"id": "p124","cat": "wildlife","gu": "પોરબંદર પક્ષી અભયારણ્ય","en": "Porbandar Bird Sanctuary","district": "porbandar"},{"id": "p125","cat": "wildlife","gu": "હિંગોળગઢ અભયારણ્ય","en": "Hingolgadh Sanctuary","district": "rajkot"},{"id": "p126","cat": "wildlife","gu": "રામપરા અભયારણ્ય","en": "Rampara Wildlife Sanctuary","district": "morbi"},{"id": "p127","cat": "wildlife","gu": "ઈન્દ્રોડા પાર્ક","en": "Indroda Nature Park","district": "gandhinagar"},{"id": "p128","cat": "beaches","gu": "શિવરાજપુર બીચ (બ્લૂ ફ્લેગ)","en": "Shivrajpur Beach (Blue Flag)","district": "devbhumi-dwarka"},{"id": "p129","cat": "beaches","gu": "ઓખા મઢી બીચ","en": "Okha Madhi Beach","district": "devbhumi-dwarka"},{"id": "p130","cat": "beaches","gu": "પીરોટન ટાપુ","en": "Pirotan Island","district": "jamnagar"},{"id": "p131","cat": "beaches","gu": "માંડવી બીચ","en": "Mandvi Beach","district": "kutch"},{"id": "p132","cat": "beaches","gu": "પીંગલેશ્વર બીચ","en": "Pingleshwar Beach","district": "kutch"},{"id": "p133","cat": "beaches","gu": "માધવપુર બીચ","en": "Madhavpur Beach","district": "porbandar"},{"id": "p134","cat": "beaches","gu": "અહમદપુર માંડવી બીચ","en": "Ahmedpur Mandvi Beach","district": "gir-somnath"},{"id": "p135","cat": "beaches","gu": "ચોરવાડ બીચ","en": "Chorwad Beach","district": "junagadh"},{"id": "p136","cat": "beaches","gu": "મહુવા બીચ","en": "Mahuva Beach","district": "bhavnagar"},{"id": "p137","cat": "beaches","gu": "ડુમસ બીચ","en": "Dumas Beach","district": "surat"},{"id": "p138","cat": "beaches","gu": "સુવાલી બીચ","en": "Suvali Beach","district": "surat"},{"id": "p139","cat": "beaches","gu": "દાંડી બીચ","en": "Dandi Beach","district": "navsari"},{"id": "p140","cat": "beaches","gu": "તીથલ બીચ","en": "Tithal Beach","district": "valsad"},{"id": "p141","cat": "nature","gu": "સફેદ રણ, ધોરડો","en": "White Rann of Kutch","district": "kutch"},{"id": "p142","cat": "nature","gu": "કાળો ડુંગર","en": "Kalo Dungar","district": "kutch"},{"id": "p143","cat": "nature","gu": "હમીરસર તળાવ","en": "Hamirsar Lake","district": "kutch"},{"id": "p144","cat": "nature","gu": "સાપુતારા","en": "Saputara","district": "dang"},{"id": "p145","cat": "nature","gu": "ગીરા ધોધ","en": "Gira Waterfalls","district": "dang"},{"id": "p146","cat": "nature","gu": "વઘઈ બોટનિકલ ગાર્ડન","en": "Waghai Botanical Garden","district": "dang"},{"id": "p147","cat": "nature","gu": "ડોન હિલ સ્ટેશન","en": "Don Hill Station","district": "dang"},{"id": "p148","cat": "nature","gu": "વિલ્સન હિલ્સ","en": "Wilson Hills","district": "valsad"},{"id": "p149","cat": "nature","gu": "પદમ ડુંગરી","en": "Padam Dungri","district": "tapi"},{"id": "p150","cat": "nature","gu": "ઉકાઈ ડેમ","en": "Ukai Dam","district": "tapi"},{"id": "p151","cat": "nature","gu": "ઝરવાણી ધોધ","en": "Zarwani Waterfall","district": "narmada"},{"id": "p152","cat": "nature","gu": "નિનાઈ ધોધ","en": "Ninai Waterfall","district": "narmada"},{"id": "p153","cat": "nature","gu": "સરદાર સરોવર ડેમ","en": "Sardar Sarovar Dam","district": "narmada"},{"id": "p154","cat": "nature","gu": "કાંકરિયા તળાવ","en": "Kankaria Lake","district": "ahmedabad"},{"id": "p155","cat": "nature","gu": "સુરસાગર તળાવ","en": "Sursagar Lake","district": "vadodara"},{"id": "p156","cat": "nature","gu": "રણમલ (લાખોટા) તળાવ","en": "Ranmal (Lakhota) Lake","district": "jamnagar"},{"id": "p157","cat": "newgujarat","gu": "સાબરમતી રિવરફ્રન્ટ","en": "Sabarmati Riverfront","district": "ahmedabad"},{"id": "p158","cat": "newgujarat","gu": "અટલ બ્રિજ","en": "Atal Bridge","district": "ahmedabad"},{"id": "p159","cat": "newgujarat","gu": "સાયન્સ સિટી","en": "Science City","district": "ahmedabad"},{"id": "p160","cat": "newgujarat","gu": "નરેન્દ્ર મોદી સ્ટેડિયમ","en": "Narendra Modi Stadium","district": "ahmedabad"},{"id": "p161","cat": "newgujarat","gu": "ગિફ્ટ સિટી","en": "GIFT City","district": "gandhinagar"},{"id": "p162","cat": "newgujarat","gu": "મહાત્મા મંદિર","en": "Mahatma Mandir","district": "gandhinagar"},{"id": "p163","cat": "newgujarat","gu": "એકતા નગર (જંગલ સફારી, વેલી ઓફ ફ્લાવર્સ, આરોગ્ય વન)","en": "Ekta Nagar (Jungle Safari, Valley of Flowers, Arogya Van)","district": "narmada"},{"id": "p164","cat": "newgujarat","gu": "સુદર્શન સેતુ","en": "Sudarshan Setu","district": "devbhumi-dwarka"},{"id": "p165","cat": "newgujarat","gu": "અટલ સરોવર, રાજકોટ","en": "Atal Sarovar, Rajkot","district": "rajkot"},{"id": "p166","cat": "newgujarat","gu": "અમૂલ ડેરી, આણંદ","en": "Amul Dairy, Anand","district": "anand"},{"id": "p167","cat": "newgujarat","gu": "નડાબેટ સીમા દર્શન","en": "Nadabet Seema Darshan","district": "vav-tharad"},{"id": "p168","cat": "festivals","gu": "રણોત્સવ","en": "Rann Utsav","district": "kutch"},{"id": "p169","cat": "festivals","gu": "આંતરરાષ્ટ્રીય પતંગ મહોત્સવ","en": "International Kite Festival","district": "ahmedabad"},{"id": "p170","cat": "festivals","gu": "વડોદરાની નવરાત્રિ","en": "Navratri in Vadodara","district": "vadodara"},{"id": "p171","cat": "festivals","gu": "તરણેતરનો મેળો","en": "Tarnetar Fair","district": "surendranagar"},{"id": "p172","cat": "festivals","gu": "ભવનાથ મહાશિવરાત્રિ મેળો","en": "Bhavnath Mahashivratri Mela","district": "junagadh"},{"id": "p173","cat": "festivals","gu": "સોમનાથ મહાશિવરાત્રિ પર્વ","en": "Somnath Mahashivratri Parv","district": "gir-somnath"},{"id": "p174","cat": "festivals","gu": "માધવપુર ઘેડનો મેળો","en": "Madhavpur Ghed Fair","district": "porbandar"},{"id": "p175","cat": "festivals","gu": "ભાદરવી પૂનમ, અંબાજી","en": "Bhadarvi Poonam, Ambaji","district": "banaskantha"},{"id": "p176","cat": "festivals","gu": "ડાંગ દરબાર","en": "Dang Darbar","district": "dang"},{"id": "p177","cat": "festivals","gu": "કવાંટનો મેળો","en": "Kavant Fair","district": "chhota-udepur"},{"id": "p178","cat": "festivals","gu": "સાપુતારા મોન્સૂન ફેસ્ટિવલ","en": "Saputara Monsoon Festival","district": "dang"},{"id": "p179","cat": "festivals","gu": "વૌઠાનો મેળો","en": "Vautha Fair","district": "ahmedabad"}];

const byId = new Map(PLACES.map((p) => [p.id, p]));
export const getPlace = (id: string) => byId.get(id);

/** Places still waiting for a government-sourced photo: their tile shows the category art instead. */
const NO_PHOTO = new Set(["p005", "p085", "p086", "p104", "p148", "p150", "p160", "p162", "p165", "p166"]);
export const photoOf = (id: string) => (NO_PHOTO.has(id) ? null : `/places/${id}.webp`);
export const iconOf = (id: string) => CATEGORIES.find((c) => c.id === byId.get(id)?.cat)?.icon ?? "📍";

export type BingoCard = { id: string; title: T; icon: string; size: 3 | 4 | 5; cells: { id: string; label: T }[] };

/** The hero card: Gujarat's top 25, a mix of everything. */
export const OG_CARD: BingoCard = {
  id: "og",
  title: { gu: "ગુજરાત બિંગો", en: "Gujarat Bingo" },
  icon: "⭐",
  size: 5,
  cells: [
  {
    "id": "p074",
    "label": {
      "gu": "સ્ટેચ્યુ ઓફ યુનિટી",
      "en": "Statue of Unity"
    }
  },
  {
    "id": "p141",
    "label": {
      "gu": "સફેદ રણ",
      "en": "White Rann"
    }
  },
  {
    "id": "p105",
    "label": {
      "gu": "ગીરના સિંહ",
      "en": "Gir lions"
    }
  },
  {
    "id": "p001",
    "label": {
      "gu": "સોમનાથ",
      "en": "Somnath"
    }
  },
  {
    "id": "p002",
    "label": {
      "gu": "દ્વારકાધીશ",
      "en": "Dwarkadhish"
    }
  },
  {
    "id": "p059",
    "label": {
      "gu": "રાણકી વાવ",
      "en": "Rani ki Vav"
    }
  },
  {
    "id": "p041",
    "label": {
      "gu": "મોઢેરા સૂર્ય મંદિર",
      "en": "Modhera Sun Temple"
    }
  },
  {
    "id": "p076",
    "label": {
      "gu": "સાબરમતી આશ્રમ",
      "en": "Sabarmati Ashram"
    }
  },
  {
    "id": "p060",
    "label": {
      "gu": "ચાંપાનેર-પાવાગઢ",
      "en": "Champaner-Pavagadh"
    }
  },
  {
    "id": "p144",
    "label": {
      "gu": "સાપુતારા",
      "en": "Saputara"
    }
  },
  {
    "id": "p157",
    "label": {
      "gu": "રિવરફ્રન્ટ",
      "en": "Riverfront"
    }
  },
  {
    "id": "p128",
    "label": {
      "gu": "શિવરાજપુર બીચ",
      "en": "Shivrajpur Beach"
    }
  },
  {
    "id": "p006",
    "label": {
      "gu": "અંબાજી",
      "en": "Ambaji"
    }
  },
  {
    "id": "p032",
    "label": {
      "gu": "અડાલજની વાવ",
      "en": "Adalaj ni Vav"
    }
  },
  {
    "id": "p009",
    "label": {
      "gu": "પાલીતાણા",
      "en": "Palitana"
    }
  },
  {
    "id": "p061",
    "label": {
      "gu": "ધોળાવીરા",
      "en": "Dholavira"
    }
  },
  {
    "id": "p008",
    "label": {
      "gu": "ગિરનાર",
      "en": "Girnar"
    }
  },
  {
    "id": "p122",
    "label": {
      "gu": "પોળો ફોરેસ્ટ",
      "en": "Polo Forest"
    }
  },
  {
    "id": "p039",
    "label": {
      "gu": "લક્ષ્મી વિલાસ પેલેસ",
      "en": "Laxmi Vilas Palace"
    }
  },
  {
    "id": "p015",
    "label": {
      "gu": "અક્ષરધામ",
      "en": "Akshardham"
    }
  },
  {
    "id": "p079",
    "label": {
      "gu": "કીર્તિ મંદિર, પોરબંદર",
      "en": "Kirti Mandir, Porbandar"
    }
  },
  {
    "id": "p169",
    "label": {
      "gu": "પતંગ મહોત્સવ",
      "en": "Kite Festival"
    }
  },
  {
    "id": "p170",
    "label": {
      "gu": "વડોદરાની નવરાત્રિ",
      "en": "Navratri in Vadodara"
    }
  },
  {
    "id": "p108",
    "label": {
      "gu": "વેળાવદર",
      "en": "Velavadar"
    }
  },
  {
    "id": "p159",
    "label": {
      "gu": "સાયન્સ સિટી",
      "en": "Science City"
    }
  }
],
};

/** One card per category: 4×4 when the category has 16 places or more, else 3×3. */
export const CATEGORY_CARDS: BingoCard[] = CATEGORIES.map((c) => {
  const list = PLACES.filter((p) => p.cat === c.id);
  const size = list.length >= 16 ? 4 : 3;
  return { id: c.id, title: c.name, icon: c.icon, size, cells: list.slice(0, size * size).map((p) => ({ id: p.id, label: { gu: p.gu, en: p.en } })) };
});

export const ALL_CARDS = [OG_CARD, ...CATEGORY_CARDS];
export const getCard = (id: string) => ALL_CARDS.find((c) => c.id === id);

/** Every full row, column and diagonal ticked. */
export function bingoLines(size: number, ticked: (i: number) => boolean) {
  const lines: number[][] = [];
  for (let r = 0; r < size; r++) lines.push([...Array(size)].map((_, c) => r * size + c));
  for (let c = 0; c < size; c++) lines.push([...Array(size)].map((_, r) => r * size + c));
  lines.push([...Array(size)].map((_, i) => i * size + i));
  lines.push([...Array(size)].map((_, i) => i * size + (size - 1 - i)));
  return lines.filter((l) => l.every(ticked));
}
