import type { T } from "@/lib/i18n";

/**
 * Data for the home page time machine.
 * Every figure comes from the research sheet (Indicators and Milestones tabs) and names its
 * government source. Nothing here is estimated: between data years the counters hold the
 * last official figure, labelled with its own year.
 */

export const TM_FIRST = 2001;
export const TM_LAST = 2026;

/** The four windows of the 5 · 10 · 15 · 25 switch: the year each one starts. */
export const WINDOWS: { years: number; from: number; label: T }[] = [
  { years: 25, from: 2001, label: { gu: "25 વર્ષ", en: "25 years" } },
  { years: 15, from: 2011, label: { gu: "15 વર્ષ", en: "15 years" } },
  { years: 10, from: 2016, label: { gu: "10 વર્ષ", en: "10 years" } },
  { years: 5, from: 2021, label: { gu: "5 વર્ષ", en: "5 years" } },
];

export type SourceDoc = { name: T; url?: string };

export const SOURCES: Record<string, SourceDoc> = {
  SER1112: {
    name: { gu: "સામાજિક-આર્થિક સમીક્ષા 2011-12, ગુજરાત સરકાર", en: "Socio-Economic Review 2011-12, Govt of Gujarat" },
    url: "https://financedepartment.gujarat.gov.in/Documents/Bud-Eng_101_2014-2-17_170.pdf",
  },
  SER1516: {
    name: { gu: "સામાજિક-આર્થિક સમીક્ષા 2015-16, ગુજરાત સરકાર", en: "Socio-Economic Review 2015-16, Govt of Gujarat" },
  },
  LSAU638: {
    name: { gu: "લોકસભા પ્રશ્ન 638 (હર ઘર જલ), જળ શક્તિ મંત્રાલય", en: "Lok Sabha Question 638 (Har Ghar Jal), Ministry of Jal Shakti" },
    url: "https://eparlib.nic.in/bitstream/123456789/2981160/1/AU638_uhnUTh.pdf",
  },
  RBIHSIS5: {
    name: { gu: "ભારતીય રાજ્યોના આંકડાની હેન્ડબુક 2024-25, રિઝર્વ બેંક ઑફ ઇન્ડિયા (SRS)", en: "Handbook of Statistics on Indian States 2024-25, Reserve Bank of India (SRS)" },
    url: "https://rbi.org.in/scripts/PublicationsView.aspx?id=23454",
  },
  PIB2100252: {
    name: { gu: "રાજ્યસભા પ્રશ્ન 379, પર્યાવરણ મંત્રાલય (PIB)", en: "Rajya Sabha Question 379, Ministry of Environment (PIB)" },
    url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2100252",
  },
  MOELSQ4: {
    name: { gu: "લોકસભા પ્રશ્ન 4 (AISHE), શિક્ષણ મંત્રાલય", en: "Lok Sabha Question 4 (AISHE), Ministry of Education" },
    url: "https://education.gov.in/sites/upload_files/mhrd/files/parliament_annexure_en/lsuq_4.pdf",
  },
  SER0607: {
    name: { gu: "સામાજિક-આર્થિક સમીક્ષા 2006-07, ગુજરાત સરકાર", en: "Socio-Economic Review 2006-07, Govt of Gujarat" },
    url: "https://financedepartment.gujarat.gov.in/Documents/Bud-Eng_392_2014-2-18_413.pdf",
  },
  SER1617: {
    name: { gu: "સામાજિક-આર્થિક સમીક્ષા 2016-17, ગુજરાત સરકાર", en: "Socio-Economic Review 2016-17, Govt of Gujarat" },
    url: "https://financedepartment.gujarat.gov.in/Documents/Bud-Eng_711_2017-2-23_268.pdf",
  },
  SER1718: {
    name: { gu: "સામાજિક-આર્થિક સમીક્ષા 2017-18, ગુજરાત સરકાર", en: "Socio-Economic Review 2017-18, Govt of Gujarat" },
  },
  SER1920: {
    name: { gu: "સામાજિક-આર્થિક સમીક્ષા 2019-20, ગુજરાત સરકાર", en: "Socio-Economic Review 2019-20, Govt of Gujarat" },
    url: "https://financedepartment.gujarat.gov.in/Documents/Bud-ENG_965_2020-2-26_442.pdf",
  },
  SER1213: {
    name: { gu: "સામાજિક-આર્થિક સમીક્ષા 2012-13, ગુજરાત સરકાર", en: "Socio-Economic Review 2012-13, Govt of Gujarat" },
    url: "https://financedepartment.gujarat.gov.in/Documents/Bud-Eng_43_2014-2-14_386.pdf",
  },
  SER2122: {
    name: { gu: "સામાજિક-આર્થિક સમીક્ષા 2021-22, ગુજરાત સરકાર", en: "Socio-Economic Review 2021-22, Govt of Gujarat" },
    url: "https://financedepartment.gujarat.gov.in/Documents/Bud-Eng_1096_2022-3-3_683.pdf",
  },
  SER2526: {
    name: { gu: "સામાજિક-આર્થિક સમીક્ષા 2025-26, ગુજરાત સરકાર", en: "Socio-Economic Review 2025-26, Govt of Gujarat" },
    url: "https://financedepartment.gujarat.gov.in/Documents/Bud-Eng_1566_2026-2-18_171.pdf",
  },
  PB2223: {
    name: { gu: "વિભાગોના કામગીરી અંદાજપત્ર 2022-23, નાણા વિભાગ, ગુજરાત સરકાર", en: "Department performance budgets 2022-23, Finance Department, Govt of Gujarat" },
  },
  PB2627: {
    name: { gu: "વિભાગોના કામગીરી અંદાજપત્ર 2026-27, નાણા વિભાગ, ગુજરાત સરકાર", en: "Department performance budgets 2026-27, Finance Department, Govt of Gujarat" },
  },
  DP1819: {
    name: { gu: "વિકાસ કાર્યક્રમ 2018-19, નાણા વિભાગ, ગુજરાત સરકાર", en: "Development Programme 2018-19, Finance Department, Govt of Gujarat" },
    url: "https://financedepartment.gujarat.gov.in/Documents/Bud-Eng_794_2018-2-20_141.pdf",
  },
  SWAGATSITE: {
    name: { gu: "સ્વાગત, મુખ્યમંત્રી કાર્યાલય, ગુજરાત સરકાર", en: "SWAGAT, Chief Minister's Office, Govt of Gujarat" },
    url: "https://swagat.gujarat.gov.in/Home/aboutus.html",
  },
  UNDESA2010: {
    name: { gu: "યુએન પબ્લિક સર્વિસ એવોર્ડ 2010 વિજેતાઓ, યુએન DESA", en: "UN Public Service Awards 2010 winners, UN DESA" },
    url: "https://desapublications.un.org/file/1108/download",
  },
  UNPAN2009: {
    name: { gu: "યુએન પબ્લિક સર્વિસ એવોર્ડ 2009 વિજેતાઓ, યુએન DESA", en: "UN Public Service Awards 2009 winners, UN DESA" },
    url: "https://unpan.un.org/sites/default/files/d8-files/DPIDG%20Publications/2009/Innovation%20in%20Governance%20and%20Public%20Administration%20to%20Achieve%20the%20United%20Nations%20Development%20Goals.pdf",
  },
  GIDMSITE: {
    name: { gu: "ગુજરાત ઇન્સ્ટિટ્યૂટ ઑફ ડિઝાસ્ટર મેનેજમેન્ટ, ગુજરાત સરકાર", en: "Gujarat Institute of Disaster Management, Govt of Gujarat" },
    url: "https://gidm.gujarat.gov.in/gu/history-gidm-gu",
  },
  "IEG-GSHP2012": {
    name: { gu: "વિશ્વ બેંક, સ્વતંત્ર મૂલ્યાંકન જૂથ (2012)", en: "World Bank Independent Evaluation Group (2012)" },
    url: "https://ieg.worldbankgroup.org/node/1985",
  },
  "WB-BRAP2015": {
    name: { gu: "DIPP અને વિશ્વ બેંક, રાજ્યોના વેપાર સુધારાનું મૂલ્યાંકન (2015)", en: "DIPP and World Bank, Assessment of State Business Reforms (2015)" },
    url: "https://www.worldbank.org/en/country/india/brief/department-of-industrial-policy-and-promotion-releases-assessment-of-state-implementation-of-business-reforms",
  },
  "PMINDIA-SAUNI": {
    name: { gu: "પ્રધાનમંત્રી કાર્યાલય (pmindia.gov.in)", en: "Prime Minister's Office (pmindia.gov.in)" },
    url: "https://pmindia.gov.in/?p=2146951",
  },
  "PMINDIA-METRO": {
    name: { gu: "પ્રધાનમંત્રી કાર્યાલય (pmindia.gov.in)", en: "Prime Minister's Office (pmindia.gov.in)" },
    url: "https://www.pmindia.gov.in/?p=5623041",
  },
  PIB1551416: {
    name: { gu: "PIB, પ્રધાનમંત્રી કાર્યાલય", en: "PIB, Prime Minister's Office" },
    url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1551416",
  },
  DPIIT2018: {
    name: { gu: "DPIIT, ભારત સરકાર (PIB)", en: "DPIIT, Govt of India (PIB)" },
    url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1556782",
  },
  NITIEPI2020: {
    name: { gu: "નીતિ આયોગ (PIB)", en: "NITI Aayog (PIB)" },
    url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1648679",
  },
  GGI2021: {
    name: { gu: "DARPG, ભારત સરકાર (PIB)", en: "DARPG, Govt of India (PIB)" },
    url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1785140",
  },
  PIBJJM2022: {
    name: { gu: "જળ શક્તિ મંત્રાલય, ભારત સરકાર (PIB)", en: "Ministry of Jal Shakti, Govt of India (PIB)" },
    url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/nov/doc2022113121101.pdf",
  },
  MNRE2026: {
    name: { gu: "નવી અને પુનઃપ્રાપ્ય ઊર્જા મંત્રાલય, ભારત સરકાર", en: "Ministry of New & Renewable Energy, Govt of India" },
    url: "https://mnre.gov.in/static/uploads/2026/12/06c017ce83d81ddc72fcfd3dec90f0d3.pdf",
  },
};

/** One official figure: the year it is for, where it sits on the slider, and its source. */
export type Point = { slot: number; year: string; value: number; src: string; ref: string };

export type Counter = {
  id: string;
  label: T;
  unit: T;
  /** how many decimals to show */
  dec: number;
  /** lower is better (infant deaths) */
  lowerIsBetter?: boolean;
  /** shown under the figure, for figures that need a caution */
  note?: T;
  /** the first and last figures are not like-for-like: show the series, but no multiple */
  noCompare?: boolean;
  /** prefix such as ₹ */
  prefix?: string;
  points: Point[];
};

export const COUNTERS: Counter[] = [
  {
    id: "gsdp",
    label: { gu: "રાજ્યનું ઘરેલુ ઉત્પાદન (GSDP)", en: "Size of the economy (GSDP)" },
    unit: { gu: "લાખ કરોડ, ચાલુ ભાવે", en: "lakh crore, current prices" },
    prefix: "₹",
    dec: 2,
    note: {
      gu: "ચાલુ ભાવે, એટલે મોંઘવારી સહિત. 2001-02નો આંકડો જૂની (1999-2000) આધાર શ્રેણીનો છે.",
      en: "In money terms, so it includes inflation. The 2001-02 figure is on the older 1999-2000 base series.",
    },
    points: [
      { slot: 2001, year: "2001-02", value: 1.23573, src: "SER0607", ref: "S-44, st. 2.1" },
      { slot: 2011, year: "2011-12", value: 6.15606, src: "SER2526", ref: "S-19, st. 2.1" },
      { slot: 2016, year: "2016-17", value: 11.67156, src: "SER2122", ref: "Key Indicators" },
      { slot: 2021, year: "2021-22", value: 19.20927, src: "SER2526", ref: "S-19, st. 2.1" },
      { slot: 2024, year: "2024-25 (Q)", value: 27.03518, src: "SER2526", ref: "S-19, st. 2.1" },
    ],
  },
  {
    id: "power",
    label: { gu: "વીજળી ઉત્પાદન ક્ષમતા", en: "Installed power capacity" },
    unit: { gu: "મેગાવોટ", en: "MW" },
    dec: 0,
    points: [
      { slot: 2001, year: "2001-02", value: 8750, src: "SER2526", ref: "S-51, st. 8.1" },
      { slot: 2011, year: "2011-12", value: 18844, src: "SER2526", ref: "S-51, st. 8.1" },
      { slot: 2016, year: "2016-17", value: 26524, src: "SER2526", ref: "S-51, st. 8.1" },
      { slot: 2021, year: "2021-22", value: 40137, src: "SER2526", ref: "S-51, st. 8.1" },
      { slot: 2024, year: "2024-25", value: 55138, src: "SER2526", ref: "S-51, st. 8.1" },
    ],
  },
  {
    id: "renewable",
    label: { gu: "સૌર, પવન અને અન્ય પુનઃપ્રાપ્ય ઊર્જા ક્ષમતા", en: "Solar, wind and other renewable capacity" },
    unit: { gu: "મેગાવોટ", en: "MW" },
    dec: 0,
    note: {
      gu: "રાજ્યની વીજ શ્રેણી (GUVNL). કેન્દ્રના MNREની સ્થળ આધારિત ગણતરી, જેમાં મોટાં જળવિદ્યુત અને નવા પ્રોજેક્ટ સામેલ છે, ઑક્ટોબર 2026માં 56,288 મેગાવોટ હતી.",
      en: "State power series (GUVNL). MNRE's location-based count, which includes large hydro and newer projects, was 56,288 MW in October 2026.",
    },
    points: [
      { slot: 2001, year: "2001-02", value: 99, src: "SER2526", ref: "S-51, st. 8.1" },
      { slot: 2011, year: "2011-12", value: 3535, src: "SER2526", ref: "S-51, st. 8.1" },
      { slot: 2016, year: "2016-17", value: 6636, src: "SER2526", ref: "S-51, st. 8.1" },
      { slot: 2021, year: "2021-22", value: 16587, src: "SER2526", ref: "S-51, st. 8.1" },
      { slot: 2024, year: "2024-25", value: 31403, src: "SER2526", ref: "S-51, st. 8.1" },
    ],
  },
  {
    id: "milk",
    label: { gu: "દૂધ ઉત્પાદન", en: "Milk production" },
    unit: { gu: "લાખ ટન", en: "lakh tonnes" },
    dec: 1,
    points: [
      { slot: 2001, year: "2001-02", value: 58.7601, src: "SER2526", ref: "S-31, st. 3.7" },
      { slot: 2011, year: "2011-12", value: 98.1651, src: "SER2526", ref: "S-31, st. 3.7" },
      { slot: 2016, year: "2016-17", value: 127.8406, src: "SER2526", ref: "S-31, st. 3.7" },
      { slot: 2021, year: "2021-22", value: 167.2211, src: "SER2526", ref: "S-31, st. 3.7" },
      { slot: 2024, year: "2024-25", value: 192.9364, src: "SER2526", ref: "S-31, st. 3.7" },
    ],
  },
  {
    id: "cargo",
    label: { gu: "ગુજરાત મેરીટાઇમ બોર્ડનાં બંદરો પર માલસામાન", en: "Cargo at Gujarat Maritime Board ports" },
    unit: { gu: "લાખ ટન", en: "lakh tonnes" },
    dec: 0,
    points: [
      { slot: 2001, year: "2001-02", value: 825.46, src: "SER2526", ref: "S-65, st. 9.8" },
      { slot: 2011, year: "2011-12", value: 2590.29, src: "SER2526", ref: "S-65, st. 9.8" },
      { slot: 2016, year: "2016-17", value: 3457.39, src: "SER2526", ref: "S-65, st. 9.8" },
      { slot: 2021, year: "2021-22", value: 4053.91, src: "SER2526", ref: "S-65, st. 9.8" },
      { slot: 2024, year: "2024-25", value: 4877.26, src: "SER2526", ref: "S-65, st. 9.8" },
    ],
  },
  {
    id: "factories",
    label: { gu: "નોંધાયેલાં કારખાનાં", en: "Registered factories" },
    unit: { gu: "કારખાનાં (ASI)", en: "factories (ASI)" },
    dec: 0,
    points: [
      { slot: 2001, year: "2001-02", value: 13950, src: "SER0607", ref: "S-63, st. 6.6" },
      { slot: 2011, year: "2011-12", value: 22220, src: "SER1617", ref: "Key Indicators" },
      { slot: 2016, year: "2016-17", value: 25966, src: "SER2122", ref: "Key Indicators" },
      { slot: 2021, year: "2021-22", value: 29766, src: "SER2526", ref: "Key Indicators" },
      { slot: 2023, year: "2023-24 (P)", value: 33311, src: "SER2526", ref: "Key Indicators" },
    ],
  },
  {
    id: "imr",
    label: { gu: "શિશુ મૃત્યુ દર", en: "Infant deaths" },
    unit: { gu: "દર 1,000 જીવિત જન્મે", en: "per 1,000 live births" },
    dec: 0,
    lowerIsBetter: true,
    points: [
      { slot: 2001, year: "2001", value: 60, src: "SER2526", ref: "S-78, st. 12.1 (SRS)" },
      { slot: 2011, year: "2011", value: 41, src: "SER2526", ref: "S-78, st. 12.1 (SRS)" },
      { slot: 2016, year: "2016", value: 30, src: "SER2526", ref: "S-78, st. 12.1 (SRS)" },
      { slot: 2021, year: "2021", value: 21, src: "SER2526", ref: "S-78, st. 12.1 (SRS)" },
      { slot: 2023, year: "2023", value: 20, src: "SER2526", ref: "S-78, st. 12.1 (SRS)" },
    ],
  },
  {
    id: "phc",
    label: { gu: "પ્રાથમિક આરોગ્ય કેન્દ્રો", en: "Primary health centres" },
    unit: { gu: "કેન્દ્રો", en: "centres" },
    dec: 0,
    points: [
      { slot: 2001, year: "2000-01", value: 1001, src: "SER2526", ref: "S-79, st. 12.2" },
      { slot: 2011, year: "2010-11", value: 1114, src: "SER2526", ref: "S-79, st. 12.2" },
      { slot: 2016, year: "2015-16", value: 1342, src: "SER2526", ref: "S-79, st. 12.2" },
      { slot: 2021, year: "2021-22", value: 1477, src: "SER2526", ref: "S-79, st. 12.2" },
      { slot: 2024, year: "2024-25", value: 1539, src: "SER2526", ref: "S-79, st. 12.2" },
    ],
  },
];

/** dept: a key of DEPT_NAMES */
export type Milestone = { year: number; when: T; title: T; dept: string; src: string[] };

const d = (gu: string, en: string): T => ({ gu, en });
const sameYear = (s: string): T => ({ gu: s, en: s });


export const MILESTONES: Milestone[] = [
  { year: 2001, when: sameYear("2001"), title: d("સમરસ યોજના: સર્વસંમતિથી ચૂંટાતી ગ્રામ પંચાયતોને વિકાસ માટે સહાય", "Samras Yojana: development support for villages that elect their panchayat by consensus"), dept: "rural", src: ["SER2122"] },
  { year: 2002, when: d("મે 2002", "May 2002"), title: d("ગામલોકો જાતે પીવાના પાણીની યોજના ચલાવે તે માટે WASMOની રચના (યુએન પબ્લિક સર્વિસ એવોર્ડ 2009)", "WASMO set up so villages run their own drinking water schemes (UN Public Service Award 2009)"), dept: "water", src: ["PB2627", "UNPAN2009"] },
  { year: 2002, when: sameYear("2002-03"), title: d("કન્યા કેળવણી રથયાત્રા અને શાળા પ્રવેશોત્સવ: દરેક બાળકને શાળાએ લાવવાનું અભિયાન", "Kanya Kelavani and Shala Praveshotsav: a drive to bring every child to school"), dept: "education", src: ["SER2526"] },
  { year: 2003, when: sameYear("2003"), title: d("પ્રથમ વાઇબ્રન્ટ ગુજરાત ગ્લોબલ ઇન્વેસ્ટર્સ સમિટ", "First Vibrant Gujarat Global Investors Summit"), dept: "industries", src: ["SER2526"] },
  { year: 2003, when: d("24 એપ્રિલ 2003", "24 Apr 2003"), title: d("સ્વાગત: નાગરિકો પોતાની ફરિયાદ ઓનલાઇન સીધી સરકાર સુધી પહોંચાડે (યુએન પબ્લિક સર્વિસ એવોર્ડ 2010, એશિયા-પેસિફિકમાં બીજું સ્થાન)", "SWAGAT: citizens take grievances online straight to the government (UN Public Service Award 2010, 2nd in Asia-Pacific)"), dept: "gad", src: ["SWAGATSITE", "UNDESA2010"] },
  { year: 2003, when: sameYear("2003-04"), title: d("જ્યોતિગ્રામ યોજના: ગામોમાં ઘરવપરાશ માટે સતત થ્રી-ફેઝ વીજળી", "Jyotigram Yojana: continuous three-phase power for village homes"), dept: "energy", src: ["SER0607"] },
  { year: 2003, when: d("1 સપ્ટેમ્બર 2003", "1 Sep 2003"), title: d("ગુજરાત રાજ્ય આપત્તિ વ્યવસ્થાપન સત્તામંડળ કાયદા હેઠળ વૈધાનિક સંસ્થા બને છે", "Gujarat State Disaster Management Authority becomes a statutory body under its own Act"), dept: "revenue", src: ["GIDMSITE"] },
  { year: 2004, when: sameYear("2004-05"), title: d("સુજલામ સુફલામ યોજના: મહીનું વધારાનું પાણી ઉત્તર ગુજરાત સુધી", "Sujalam Sufalam Yojana takes surplus Mahi water to North Gujarat"), dept: "water", src: ["SER2526"] },
  { year: 2005, when: sameYear("2005"), title: d("કૃષિ મહોત્સવ: પ્રયોગશાળાનું જ્ઞાન સીધું ખેતર સુધી", "Krushi Mahotsav: farm science taken straight to the field"), dept: "agriculture", src: ["SER1617"] },
  { year: 2005, when: d("મે 2005", "May 2005"), title: d("ગુજરાત ગ્રીન રિવોલ્યુશન કંપની દ્વારા ટપક અને ફુવારા સિંચાઈ", "Drip and sprinkler irrigation through Gujarat Green Revolution Company"), dept: "agriculture", src: ["SER2122"] },
  { year: 2006, when: d("15 નવેમ્બર 2006", "15 Nov 2006"), title: d("ઇ-સ્ટેમ્પિંગ શરૂ; 2011 સુધીમાં બધી તાલુકા કચેરીઓમાં", "e-stamping begins; in every taluka office by 2011"), dept: "revenue", src: ["PB2223"] },
  { year: 2007, when: sameYear("2007"), title: d("ગુજરાત સ્ટેટ હાઇવે પ્રોજેક્ટ પૂર્ણ: 1,840 કિમી રાજ્ય ધોરીમાર્ગો (વિશ્વ બેંકનું રેટિંગ: ‘હાઇલી સેટિસ્ફેક્ટરી’)", "Gujarat State Highway Project completed: 1,840 km of state highways (World Bank rating: 'Highly Satisfactory')"), dept: "roads", src: ["PB2223", "IEG-GSHP2012"] },
  { year: 2007, when: d("29 ઑગસ્ટ 2007", "29 Aug 2007"), title: d("108 ઇમરજન્સી એમ્બ્યુલન્સ સેવા શરૂ", "108 emergency ambulance service begins"), dept: "health", src: ["PB2627"] },
  { year: 2007, when: sameYear("2007-08"), title: d("વનબંધુ કલ્યાણ યોજના: આદિજાતિ વિસ્તારો માટે દસ મુદ્દાનો કાર્યક્રમ", "Vanbandhu Kalyan Yojana: a ten-point programme for tribal areas"), dept: "tribal", src: ["SER2526"] },
  { year: 2008, when: d("માર્ચ 2008", "Mar 2008"), title: d("નર્મદા મુખ્ય નહેર (458 કિમી) પૂર્ણ; પાણી રાજસ્થાન સરહદ સુધી", "Narmada main canal (458 km) completed; water reaches the Rajasthan border"), dept: "water", src: ["SER2122"] },
  { year: 2008, when: sameYear("2008"), title: d("ઇ-ગ્રામ: 14,017 ગ્રામ પંચાયતો VSATથી જોડાઈ", "e-Gram: 14,017 gram panchayats linked by VSAT"), dept: "rural", src: ["DP1819"] },
  { year: 2009, when: sameYear("2009"), title: d("અલગ ક્લાઇમેટ ચેન્જ વિભાગની રચના", "A separate Climate Change Department is set up"), dept: "climate-environment", src: ["PB2627"] },
  { year: 2009, when: d("22 મે 2009", "22 May 2009"), title: d("ધોલેરા સ્પેશિયલ ઇન્વેસ્ટમેન્ટ રીજન જાહેર", "Dholera Special Investment Region notified"), dept: "industries", src: ["PB2223"] },
  { year: 2009, when: sameYear("2009-10"), title: d("ગુણોત્સવ: શાળાઓનું ગુણવત્તા મૂલ્યાંકન શરૂ", "Gunotsav: school quality grading begins"), dept: "education", src: ["SER1718"] },
  { year: 2010, when: sameYear("2010"), title: d("ચારણકા સોલાર પાર્ક, પાટણ", "Charanka Solar Park, Patan"), dept: "energy", src: ["SER1213"] },
  { year: 2013, when: sameYear("2013-14"), title: d("મુખ્યમંત્રી ગૃહ યોજના: પોસાય તેવાં ઘર", "Mukhyamantri Gruh Yojana for affordable homes"), dept: "urban", src: ["SER2526"] },
  { year: 2014, when: sameYear("2014-15"), title: d("ઉચ્ચ શિક્ષણ માટે મુખ્યમંત્રી શિષ્યવૃત્તિ યોજના", "Chief Minister Scholarship Scheme for higher education"), dept: "education", src: ["SER2526"] },
  { year: 2015, when: d("7 એપ્રિલ 2015", "7 Apr 2015"), title: d("સ્તન અને ગર્ભાશયના મુખના કેન્સરની તપાસનો કાર્યક્રમ", "Breast and cervical cancer screening programme"), dept: "health", src: ["SER1617"] },
  { year: 2015, when: d("સપ્ટેમ્બર 2015", "Sep 2015"), title: d("રાજ્યોના વેપાર સુધારા (ઇઝ ઑફ ડુઇંગ બિઝનેસ) રેન્કિંગમાં પ્રથમ ક્રમ", "Ranked first in the national ease of doing business reform ranking of states"), dept: "industries", src: ["WB-BRAP2015"] },
  { year: 2016, when: d("1 એપ્રિલ 2016", "1 Apr 2016"), title: d("ડિજિટલ ગુજરાત પોર્ટલ: નાગરિક સેવાઓ ઓનલાઇન", "Digital Gujarat portal: citizen services online"), dept: "science-technology", src: ["SER2122"] },
  { year: 2016, when: sameYear("2016-17"), title: d("મુખ્યમંત્રી ગ્રામ સડક યોજના", "Mukhyamantri Gram Sadak Yojana for village roads"), dept: "roads", src: ["SER2526"] },
  { year: 2017, when: d("17 એપ્રિલ 2017", "17 Apr 2017"), title: d("સૌની યોજના: નર્મદાનું પાણી સૌરાષ્ટ્રના ડેમ સુધી", "SAUNI Yojana: Narmada water reaches Saurashtra's dams"), dept: "water", src: ["PMINDIA-SAUNI"] },
  { year: 2017, when: d("5 સપ્ટેમ્બર 2017", "5 Sep 2017"), title: d("જ્ઞાનકુંજ: ટેક્નોલોજી સાથેના વર્ગખંડો", "Gyankunj: technology-enabled classrooms"), dept: "education", src: ["SER2526"] },
  { year: 2017, when: d("17 સપ્ટેમ્બર 2017", "17 Sep 2017"), title: d("સરદાર સરોવર ડેમ રાષ્ટ્રને સમર્પિત", "Sardar Sarovar Dam dedicated to the nation"), dept: "water", src: ["SER2526"] },
  { year: 2018, when: d("1 એપ્રિલ 2018", "1 Apr 2018"), title: d("બાલ સખા-3: સમગ્ર રાજ્યમાં નવજાત શિશુ સંભાળ", "Bal Sakha-3: newborn care across the state"), dept: "health", src: ["SER2122"] },
  { year: 2018, when: sameYear("2018-19"), title: d("સૂર્યશક્તિ કિસાન યોજના: ખેતીના પંપ માટે સૌર ઊર્જા", "Suryashakti Kisan Yojana: solar power for farm pumps"), dept: "energy", src: ["SER2122"] },
  { year: 2018, when: d("31 ઑક્ટોબર 2018", "31 Oct 2018"), title: d("સ્ટેચ્યૂ ઑફ યુનિટી રાષ્ટ્રને સમર્પિત", "Statue of Unity dedicated to the nation"), dept: "tourism", src: ["PIB1551416"] },
  { year: 2018, when: d("ડિસેમ્બર 2018", "Dec 2018"), title: d("રાજ્યોના સ્ટાર્ટઅપ રેન્કિંગમાં ‘બેસ્ટ પર્ફોર્મર’ (2018 અને 2019)", "'Best Performer' in the States' Startup Ranking (2018 and 2019)"), dept: "industries", src: ["DPIIT2018"] },
  { year: 2019, when: d("4 માર્ચ 2019", "4 Mar 2019"), title: d("અમદાવાદ મેટ્રોનો પ્રથમ તબક્કો શરૂ", "Ahmedabad Metro's first phase opens"), dept: "urban", src: ["PMINDIA-METRO"] },
  { year: 2019, when: d("16 સપ્ટેમ્બર 2019", "16 Sep 2019"), title: d("સુરતમાં હવાના પ્રદૂષણ માટે એમિશન ટ્રેડિંગ સ્કીમ, વિશ્વમાં આ પ્રકારની પહેલી", "Surat emissions trading scheme for air pollution, the first of its kind in the world"), dept: "climate-environment", src: ["SER1920"] },
  { year: 2020, when: d("ઑગસ્ટ 2020", "Aug 2020"), title: d("નીતિ આયોગના એક્સપોર્ટ પ્રિપેર્ડનેસ ઇન્ડેક્સ 2020માં પ્રથમ ક્રમ", "First in NITI Aayog's Export Preparedness Index 2020"), dept: "industries", src: ["NITIEPI2020"] },
  { year: 2021, when: d("ઑગસ્ટ 2021", "Aug 2021"), title: d("વતન પ્રેમ યોજના: વિદેશ વસતા ગુજરાતીઓના સહયોગથી ગામનાં કામો", "Vatan Prem Yojana: village works funded with help from Gujaratis abroad"), dept: "rural", src: ["SER2122"] },
  { year: 2021, when: d("25 ડિસેમ્બર 2021", "25 Dec 2021"), title: d("ગુડ ગવર્નન્સ ઇન્ડેક્સ 2021માં (ગ્રુપ A) પ્રથમ ક્રમ", "First in the Good Governance Index 2021 (Group A states)"), dept: "gad", src: ["GGI2021"] },
  { year: 2022, when: sameYear("2022"), title: d("ગુજરાત સેમિકન્ડક્ટર નીતિ (2022-27)", "Gujarat Semiconductor Policy (2022-27)"), dept: "science-technology", src: ["SER2526"] },
  { year: 2022, when: d("ઑક્ટોબર 2022", "Oct 2022"), title: d("‘હર ઘર જલ’ રાજ્ય: ગામડાંનાં તમામ 91.73 લાખ ઘરોમાં નળ જોડાણ", "A 'Har Ghar Jal' state: tap connections in all 91.73 lakh rural homes"), dept: "water", src: ["PIBJJM2022"] },
  { year: 2024, when: d("1 એપ્રિલ 2024", "1 Apr 2024"), title: d("નમો શ્રી યોજના: સગર્ભા મહિલાઓ માટે", "Namo Shree Yojana for pregnant women"), dept: "health", src: ["SER2526"] },
  { year: 2024, when: d("11 ડિસેમ્બર 2024", "11 Dec 2024"), title: d("મુખ્યમંત્રી પૌષ્ટિક અલ્પાહાર યોજના: બાલવાટિકાથી ધોરણ 8 સુધી શાળામાં નાસ્તો", "Chief Minister Paushtik Alpahar Yojana: school breakfast from Balvatika to Std 8"), dept: "education", src: ["SER2526"] },
  { year: 2025, when: d("11 ફેબ્રુઆરી 2025", "11 Feb 2025"), title: d("ગ્લોબલ કેપેબિલિટી સેન્ટર નીતિ (2025-30)", "Global Capability Centre Policy (2025-30)"), dept: "industries", src: ["SER2526"] },
  { year: 2026, when: d("ઑક્ટોબર 2026", "Oct 2026"), title: d("દેશમાં સૌથી વધુ પુનઃપ્રાપ્ય ઊર્જા ક્ષમતા: 56,288 મેગાવોટ", "Most installed renewable energy capacity of any state: 56,288 MW"), dept: "energy", src: ["MNRE2026"] },
];
