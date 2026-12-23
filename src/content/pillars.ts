import type { T } from "@/lib/i18n";

/**
 * Figures below are from official Government of Gujarat and Government of India sources.
 * Text in [square brackets] is a placeholder still to be filled by the content team.
 */

export type Stat = { value: T; label: T };
export type Sector = { title: T; desc: T; stat: T; image: string; alt: string };
export type BeforeAfter = {
  label: T;
  before: T;
  after: T;
  /** bar widths in % of the larger value */
  beforeW: number;
  afterW: number;
  change: string;
  source: string;
};
export type Group = { title: T; big: T; bigLabel: T; points: T[]; tone: string };
export type Scheme = { title: T; what: T; who: T; beneficiaries: string };

export type Pillar = {
  slug: "growth" | "welfare" | "future" | "governance";
  number: string;
  color: string;
  colorText: string;
  title: T;
  short: T;
  tagline: T;
  areas: T;
  cardStat: T;
  image: string;
  imageAlt: string;
  heroStats: Stat[];
  sectors: Sector[];
  beforeAfter: BeforeAfter[];
  groups: Group[];
  schemes: Scheme[];
};

const ph = (gu: string, en: string): T => ({ gu: `[${gu}]`, en: `[${en}]` });

export const pillars: Pillar[] = [
  {
    slug: "growth",
    number: "01",
    color: "#E8900C",
    colorText: "#A35200",
    title: { gu: "દેશનું ગ્રોથ એન્જિન ગુજરાત", en: "Gujarat, India's growth engine" },
    short: { gu: "ગ્રોથ એન્જિન", en: "Growth engine" },
    tagline: { gu: "રોકાણનો વિશ્વાસ, ઉદ્યોગોનો અવિરત વિકાસ.", en: "Investor confidence, unbroken industrial growth." },
    areas: { gu: "અર્થતંત્ર, ઉદ્યોગ, ઊર્જા, રસ્તા, શહેરો, પ્રવાસન", en: "Economy, industry, energy, roads, cities, tourism" },
    cardStat: { gu: "₹22 → ₹27 લાખ કરોડ GSDP, બે વર્ષમાં", en: "GSDP ₹22 → ₹27 lakh crore in two years" },
    image: "/images/giftcity.jpg",
    imageAlt: "GIFT City skyline, Gandhinagar",
    heroStats: [
      { value: { gu: "₹22 → ₹27 લાખ કરોડ", en: "₹22 → ₹27 lakh cr" }, label: { gu: "GSDP, બે વર્ષમાં (FY23 → FY25)", en: "GSDP in two years (FY23 → FY25)" } },
      { value: { gu: "25.6%", en: "25.6%" }, label: { gu: "ભારતની નિકાસમાં હિસ્સો: દર 4 ડોલરમાંથી 1, FY26", en: "Share of India's exports: 1 of every 4 dollars, FY26" } },
      { value: { gu: "0.9%", en: "0.9%" }, label: { gu: "બેરોજગારી દર, 2025: રાજ્યોમાં સૌથી ઓછો", en: "Unemployment, 2025: lowest of all states" } },
      { value: { gu: "₹1.14 લાખ કરોડ", en: "₹1.14 lakh cr" }, label: { gu: "મૂડી ખર્ચ 2026-27: FY23 કરતાં 3 ગણો", en: "Capital spending 2026-27: 3x FY23" } },
    ],
    sectors: [
      { title: { gu: "અર્થતંત્ર અને બજેટ", en: "Economy and budget" }, desc: { gu: "GSDP, બજેટ, મૂડી ખર્ચ અને આત્મનિર્ભર નાણાં.", en: "GSDP, budget, capital spending and self-reliant finances." }, stat: { gu: "₹4.08 લાખ કરોડ બજેટ, 2026-27", en: "₹4.08 lakh cr budget, 2026-27" }, image: "/images/metro.jpg", alt: "Ahmedabad metro track" },
      { title: { gu: "ઉદ્યોગ અને MSME", en: "Industry and MSMEs" }, desc: { gu: "ઉદ્યોગ, ઉત્પાદન, MSME અને નિકાસ.", en: "Industry, manufacturing, MSMEs and exports." }, stat: { gu: "30 લાખ+ MSME (+265%)", en: "30 lakh+ MSMEs (+265%)" }, image: "/images/threads.jpg", alt: "Dyed yarn drying on racks" },
      { title: { gu: "સ્ટાર્ટઅપ અને ગિફ્ટ સિટી", en: "Startups and GIFT City" }, desc: { gu: "DPIIT સ્ટાર્ટઅપ્સ, IFSC અને નાણાકીય સેવાઓ.", en: "DPIIT startups, IFSC and financial services." }, stat: { gu: "19,000+ સ્ટાર્ટઅપ્સ · USD 111 bn", en: "19,000+ startups · USD 111 bn" }, image: "/images/giftcity.jpg", alt: "GIFT City towers" },
      { title: { gu: "ઊર્જા", en: "Energy" }, desc: { gu: "સૌર, પવન અને પુનઃપ્રાપ્ય ઊર્જા ક્ષમતા.", en: "Solar, wind and renewable capacity." }, stat: ph("00 GW પુનઃપ્રાપ્ય ક્ષમતા", "00 GW renewable capacity"), image: "/images/topics/solar.jpg", alt: "Rooftop solar panels on a home" },
      { title: { gu: "રસ્તા, બંદર અને માળખું", en: "Roads, ports and infrastructure" }, desc: { gu: "માર્ગ-મકાન, બંદરો અને લોજિસ્ટિક્સ.", en: "Roads and buildings, ports and logistics." }, stat: { gu: "માર્ગ-મકાન બજેટ +147%", en: "Roads and buildings budget +147%" }, image: "/images/k_port.jpg", alt: "Container ship at a port" },
      { title: { gu: "શહેરી વિકાસ", en: "Urban development" }, desc: { gu: "શહેરો, મેટ્રો, આવાસ અને રિવરફ્રન્ટ.", en: "Cities, metro, housing and riverfronts." }, stat: { gu: "બજેટનો 8.1%: રાજ્યોમાં નંબર 1", en: "8.1% of budget: No. 1 among states" }, image: "/images/atal.jpg", alt: "Atal footbridge on the Sabarmati riverfront" },
      { title: { gu: "પ્રવાસન", en: "Tourism" }, desc: { gu: "વારસો, પ્રવાસીઓ અને ઉત્સવો.", en: "Heritage, visitors and festivals." }, stat: ph("00 કરોડ પ્રવાસીઓ, 2025", "00 crore visitors, 2025"), image: "/images/sou.jpg", alt: "Statue of Unity, Ekta Nagar" },
    ],
    beforeAfter: [
      { label: { gu: "DPIIT સ્ટાર્ટઅપ્સ", en: "DPIIT startups" }, before: { gu: "5,444 · ફેબ્રુ. 2023", en: "5,444 · Feb 2023" }, after: { gu: "19,000+ · જૂન 2026", en: "19,000+ · Jun 2026" }, beforeW: 29, afterW: 100, change: "+349%", source: "DPIIT" },
      { label: { gu: "MSME (ઉદ્યમ નોંધણી)", en: "MSMEs (Udyam)" }, before: { gu: "11.3 લાખ · માર્ચ 2023", en: "11.3 lakh · Mar 2023" }, after: { gu: "30 લાખ+ · એપ્રિલ 2026", en: "30 lakh+ · Apr 2026" }, beforeW: 38, afterW: 100, change: "+265%", source: "Udyam" },
      { label: { gu: "ગિફ્ટ IFSC બેંકિંગ અસ્કયામતો", en: "GIFT IFSC banking assets" }, before: { gu: "USD 38 bn · માર્ચ 2023", en: "USD 38 bn · Mar 2023" }, after: { gu: "USD 111 bn · માર્ચ 2026", en: "USD 111 bn · Mar 2026" }, beforeW: 34, afterW: 100, change: "+292%", source: "IFSCA" },
      { label: { gu: "મૂડી ખર્ચ (બજેટ)", en: "Capital spending (budget)" }, before: { gu: "₹38,052 કરોડ · FY23", en: "₹38,052 cr · FY23" }, after: { gu: "₹1.14 લાખ કરોડ · FY27", en: "₹1.14 lakh cr · FY27" }, beforeW: 33, afterW: 100, change: "3x", source: "State budget" },
      { label: { gu: "રાજ્ય બજેટ", en: "State budget" }, before: { gu: "₹2.44 લાખ કરોડ · FY23", en: "₹2.44 lakh cr · FY23" }, after: { gu: "₹4.08 લાખ કરોડ · FY27", en: "₹4.08 lakh cr · FY27" }, beforeW: 60, afterW: 100, change: "+67%", source: "State budget" },
      { label: { gu: "બેરોજગારી દર (ઓછો સારો)", en: "Unemployment (lower is better)" }, before: { gu: "1.7% · 2023", en: "1.7% · 2023" }, after: { gu: "0.9% · 2025", en: "0.9% · 2025" }, beforeW: 100, afterW: 53, change: "−0.8 pt", source: "PLFS" },
    ],
    groups: [],
    schemes: [
      { title: ph("ઔદ્યોગિક નીતિ", "Industrial policy"), what: ph("મૂડી સહાય, વ્યાજ સહાય", "Capital and interest subsidy"), who: ph("નવા / વિસ્તરણ કરતાં ઉદ્યોગો", "New or expanding industries"), beneficiaries: "[00,000]" },
      { title: ph("સ્ટાર્ટઅપ / ઇનોવેશન યોજના", "Startup / innovation scheme"), what: ph("સીડ ફંડ, માર્ગદર્શન", "Seed funding, mentoring"), who: ph("DPIIT માન્ય સ્ટાર્ટઅપ્સ", "DPIIT-recognised startups"), beneficiaries: "[0,000]" },
      { title: ph("MSME સહાય યોજના", "MSME support scheme"), what: ph("ક્રેડિટ, માર્કેટિંગ સહાય", "Credit and marketing support"), who: ph("ઉદ્યમ નોંધાયેલ MSME", "Udyam-registered MSMEs"), beneficiaries: "[00,000]" },
    ],
  },
  {
    slug: "welfare",
    number: "02",
    color: "#B23A1E",
    colorText: "#B23A1E",
    title: { gu: "જન કલ્યાણ", en: "Welfare for all" },
    short: { gu: "જન કલ્યાણ", en: "Welfare" },
    tagline: { gu: "ગરીબ, અન્નદાતા અને નારી: દરેક સુધી વિકાસ.", en: "The poor, farmers and women: growth that reaches everyone." },
    areas: { gu: "ગરીબ, અન્નદાતા, નારી, આરોગ્ય, ગ્રામ, આદિજાતિ", en: "The poor, farmers, women, health, villages, tribal" },
    cardStat: { gu: "₹10 લાખ આરોગ્ય કવચ, PMJAY-MA હેઠળ", en: "₹10 lakh health cover under PMJAY-MA" },
    image: "/images/threads.jpg",
    imageAlt: "Bright dyed yarn drying on bamboo racks, a livelihood for artisan families",
    heroStats: [
      { value: { gu: "₹10 લાખ", en: "₹10 lakh" }, label: { gu: "PMJAY-MA આરોગ્ય કવચ (₹5 લાખથી વધારીને)", en: "PMJAY-MA health cover (raised from ₹5 lakh)" } },
      { value: { gu: "7.76 લાખ", en: "7.76 lakh" }, label: { gu: "પાકાં આવાસ: ગ્રામીણ 4.40 લાખ, શહેરી 3.36 લાખ", en: "Pucca homes: 4.40 lakh rural, 3.36 lakh urban" } },
      { value: { gu: "₹12,647 કરોડ", en: "₹12,647 cr" }, label: { gu: "ટેકાના ભાવે મગફળી ખરીદી, 17.41 લાખ MT", en: "Groundnut bought at MSP, 17.41 lakh MT" } },
      { value: { gu: "3.32 લાખ", en: "3.32 lakh" }, label: { gu: "દીકરીઓ વ્હાલી દીકરી યોજનામાં", en: "Daughters under Vhali Dikri" } },
    ],
    sectors: [
      { title: { gu: "ગરીબ કલ્યાણ", en: "The poor" }, desc: { gu: "આવાસ, અનાજ, શ્રમિકો.", en: "Homes, food grain, workers." }, stat: { gu: "75.60 લાખ પરિવારોને મફત અનાજ", en: "Free grain for 75.60 lakh families" }, image: "/images/topics/homes.jpg", alt: "A family outside their new pucca home" },
      { title: { gu: "અન્નદાતા", en: "Farmers" }, desc: { gu: "ટેકાના ભાવ, સિંચાઈ, બજાર.", en: "MSP, irrigation, markets." }, stat: { gu: "16.28 લાખ ખેડૂતો માઇક્રો ઇરિગેશન પર", en: "16.28 lakh farmers on micro-irrigation" }, image: "/images/topics/farmers.jpg", alt: "Farmers in a green field" },
      { title: { gu: "સશક્ત નારી", en: "Women" }, desc: { gu: "દીકરીઓ, માતૃશક્તિ, સુરક્ષા.", en: "Daughters, mothers, safety." }, stat: { gu: "19 લાખ+ મહિલાઓને હેલ્પલાઇન સહયોગ", en: "19 lakh+ women helped by the helpline" }, image: "/images/topics/women.jpg", alt: "A mother with her child at home" },
      { title: { gu: "આરોગ્ય", en: "Health" }, desc: { gu: "આયુષ્માન કાર્ડ, હોસ્પિટલ, કવચ.", en: "Ayushman cards, hospitals, cover." }, stat: { gu: "3 કરોડ+ આયુષ્માન કાર્ડ", en: "3 crore+ Ayushman cards" }, image: "/images/topics/health.jpg", alt: "A patient with a nurse at a clinic" },
      { title: { gu: "આદિજાતિ કલ્યાણ", en: "Tribal welfare" }, desc: { gu: "આદિજાતિ વિસ્તારો માટે ખાસ યોજના.", en: "A special plan for tribal areas." }, stat: { gu: "₹2 લાખ કરોડ યોજના, 2026–30", en: "₹2 lakh cr plan, 2026–30" }, image: "/images/topics/tribal.jpg", alt: "A folk artist painting a village wall" },
      { title: { gu: "ગ્રામ વિકાસ", en: "Villages" }, desc: { gu: "પંચાયત અને ગ્રામ્ય માળખું.", en: "Panchayats and rural infrastructure." }, stat: { gu: "પંચાયત બજેટ +64%", en: "Panchayat budget +64%" }, image: "/images/rann.jpg", alt: "Rann of Kutch" },
    ],
    beforeAfter: [
      { label: { gu: "PMJAY-MA કવચ / પરિવાર", en: "PMJAY-MA cover per family" }, before: { gu: "₹5 લાખ", en: "₹5 lakh" }, after: { gu: "₹10 લાખ", en: "₹10 lakh" }, beforeW: 50, afterW: 100, change: "2x", source: "Booklet" },
      { label: { gu: "આરોગ્ય બજેટ", en: "Health budget" }, before: { gu: "FY23", en: "FY23" }, after: { gu: "₹25,403 કરોડ · FY27", en: "₹25,403 cr · FY27" }, beforeW: 48, afterW: 100, change: "+108%", source: "State budget" },
      { label: { gu: "પાક સંગ્રહ સહાય", en: "Crop-storage aid" }, before: { gu: "₹75,000", en: "₹75,000" }, after: { gu: "₹1,00,000", en: "₹1,00,000" }, beforeW: 75, afterW: 100, change: "+33%", source: "Booklet" },
      { label: { gu: "પંચાયત અને ગ્રામ વિકાસ બજેટ", en: "Panchayat and rural budget" }, before: { gu: "FY23", en: "FY23" }, after: { gu: "₹14,858 કરોડ · FY27", en: "₹14,858 cr · FY27" }, beforeW: 61, afterW: 100, change: "+64%", source: "State budget" },
    ],
    groups: [
      { title: { gu: "ગરીબોનું કલ્યાણ", en: "The poor" }, tone: "#A35200", big: { gu: "7.76 લાખ", en: "7.76 lakh" }, bigLabel: { gu: "પાકાં આવાસ પૂર્ણ — ગ્રામીણ 4.40 લાખ, શહેરી 3.36 લાખ", en: "Pucca homes built — 4.40 lakh rural, 3.36 lakh urban" }, points: [
        { gu: "3 કરોડથી વધુ આયુષ્માન કાર્ડ", en: "3 crore+ Ayushman cards" },
        { gu: "75.60 લાખ NFSA પરિવારોને મફત અનાજ", en: "Free grain for 75.60 lakh NFSA families" },
        { gu: "બાંધકામ શ્રમિકોને 4.75 કરોડ ભોજન (શ્રમિક અન્નપૂર્ણા)", en: "4.75 crore meals for construction workers (Shramik Annapurna)" },
        { gu: "₹2 લાખ કરોડની જનજાતીય કલ્યાણ યોજના, 2026–30", en: "₹2 lakh cr tribal welfare plan, 2026–30" },
      ] },
      { title: { gu: "અન્નદાતા", en: "Farmers" }, tone: "#3E7B2E", big: { gu: "₹12,647 કરોડ", en: "₹12,647 cr" }, bigLabel: { gu: "ટેકાના ભાવે 17.41 લાખ મેટ્રિક ટન મગફળીની ખરીદી", en: "17.41 lakh MT of groundnut bought at MSP" }, points: [
        { gu: "16.28 લાખ ખેડૂતો માઇક્રો ઇરિગેશન પર, 25.05 લાખ હેક્ટર", en: "16.28 lakh farmers on micro-irrigation, 25.05 lakh ha" },
        { gu: "ઈ-નામ પર 8,69,922 ખેડૂતો, 144 APMC", en: "8,69,922 farmers and 144 APMCs on e-NAM" },
        { gu: "પાક સંગ્રહ સહાય ₹75,000 થી ₹1,00,000", en: "Crop-storage aid raised from ₹75,000 to ₹1,00,000" },
        { gu: "ડાંગ: 100% પ્રાકૃતિક ખેતીવાળો પ્રથમ જિલ્લો", en: "Dang: the first 100% natural-farming district" },
      ] },
      { title: { gu: "સશક્ત નારી", en: "Women" }, tone: "#B23A1E", big: { gu: "3.32 લાખ", en: "3.32 lakh" }, bigLabel: { gu: "દીકરીઓને વ્હાલી દીકરી યોજનાનો લાભ", en: "Daughters benefiting from Vhali Dikri" }, points: [
        { gu: "નારી ગૌરવ નીતિ – 2024", en: "Nari Gaurav Policy 2024" },
        { gu: "4,58,610 માતૃશક્તિ લાભાર્થી", en: "4,58,610 Matrushakti beneficiaries" },
        { gu: "ગંગા સ્વરૂપા સહાય માટે ₹2,847.82 કરોડ (2026-27)", en: "₹2,847.82 cr for Ganga Swarupa aid (2026-27)" },
        { gu: "19 લાખથી વધુ મહિલાઓને હેલ્પલાઇન સહયોગ", en: "19 lakh+ women helped by the women's helpline" },
      ] },
    ],
    schemes: [
      { title: { gu: "PMJAY-MA (આયુષ્માન ભારત – મા)", en: "PMJAY-MA (Ayushman Bharat – MA)" }, what: { gu: "પરિવાર દીઠ ₹10 લાખ સુધીની મફત સારવાર", en: "Free treatment up to ₹10 lakh per family" }, who: ph("પાત્રતા: સત્તાવાર પોર્ટલ પરથી", "Eligibility: from the official portal"), beneficiaries: "3 કરોડ+ / 3 crore+" },
      { title: { gu: "વ્હાલી દીકરી યોજના", en: "Vhali Dikri Yojana" }, what: ph("દીકરીના જન્મ અને અભ્યાસ માટે સહાય", "Support at a daughter's birth and education"), who: ph("પાત્ર પરિવારોની દીકરીઓ", "Daughters of eligible families"), beneficiaries: "3.32 લાખ / lakh" },
      { title: { gu: "ગંગા સ્વરૂપા આર્થિક સહાય", en: "Ganga Swarupa aid" }, what: ph("માસિક આર્થિક સહાય", "Monthly financial support"), who: ph("પાત્ર વિધવા બહેનો", "Eligible widows"), beneficiaries: "[00,000]" },
    ],
  },
  {
    slug: "future",
    number: "03",
    color: "#1E5E52",
    colorText: "#1E5E52",
    title: { gu: "ભવિષ્ય માટે તૈયાર", en: "Ready for the future" },
    short: { gu: "ભવિષ્ય માટે તૈયાર", en: "Future ready" },
    tagline: { gu: "સફળ યુવા, સમર્થ ગુજરાત.", en: "Successful youth, a capable Gujarat." },
    areas: { gu: "શિક્ષણ, યુવા અને રમતગમત, વન-પર્યાવરણ", en: "Education, youth and sports, forests and environment" },
    cardStat: { gu: "96 લાખ+ વિદ્યાર્થીઓ માટે શિષ્યવૃત્તિ", en: "Scholarships for 96 lakh+ students" },
    image: "/images/atal.jpg",
    imageAlt: "Atal footbridge over the Sabarmati riverfront, Ahmedabad",
    heroStats: [
      { value: { gu: "96 લાખ+", en: "96 lakh+" }, label: { gu: "વિદ્યાર્થીઓ માટે ₹5,967 કરોડની શિષ્યવૃત્તિ, બજેટ 2026-27", en: "Students covered by ₹5,967 cr for scholarships, Budget 2026-27" } },
      { value: { gu: "3,97,415", en: "3,97,415" }, label: { gu: "વિદ્યાર્થીઓને ₹2,068.67 કરોડ — MYSY", en: "Students received ₹2,068.67 cr — MYSY" } },
      { value: { gu: "34", en: "34" }, label: { gu: "જિલ્લા રમત સંકુલ, 29 જિલ્લામાં કાર્યરત", en: "District sports complexes, working in 29 districts" } },
      { value: { gu: "1,100+", en: "1,100+" }, label: { gu: "ખેલાડીઓને રાજ્ય એવોર્ડ", en: "Athletes given state awards" } },
    ],
    sectors: [
      { title: { gu: "શિક્ષણ", en: "Education" }, desc: { gu: "શાળા, શિષ્યવૃત્તિ, વિજ્ઞાન.", en: "Schools, scholarships, science." }, stat: { gu: "શિક્ષણ બજેટ ₹63,184 કરોડ (+81%)", en: "Education budget ₹63,184 cr (+81%)" }, image: "/images/school.jpg", alt: "Girl students in a government school" },
      { title: { gu: "યુવા અને કૌશલ્ય", en: "Youth and skills" }, desc: { gu: "MYSY, કૌશલ્યા યુનિવર્સિટી, રોજગાર.", en: "MYSY, Kaushalya University, jobs." }, stat: { gu: "કૌશલ્યા – ધ સ્કિલ યુનિવર્સિટી", en: "Kaushalya – The Skill University" }, image: "/images/topics/skills.jpg", alt: "Trainees at a skills workshop" },
      { title: { gu: "રમતગમત", en: "Sports" }, desc: { gu: "રમત સંકુલ, ખેલાડીઓ, એવોર્ડ.", en: "Sports complexes, athletes, awards." }, stat: { gu: "34 જિલ્લા રમત સંકુલ", en: "34 district sports complexes" }, image: "/images/topics/sports-cwg.jpg", alt: "The Commonwealth Games flag arrives in Gujarat" },
      { title: { gu: "વન અને પર્યાવરણ", en: "Forests and environment" }, desc: { gu: "વન, વન્યજીવ, સ્વચ્છ ઊર્જા.", en: "Forests, wildlife, clean energy." }, stat: ph("00 લાખ વૃક્ષો વાવ્યાં", "00 lakh trees planted"), image: "/images/lion.jpg", alt: "Asiatic lion in Gir" },
    ],
    beforeAfter: [
      { label: { gu: "શિક્ષણ બજેટ", en: "Education budget" }, before: { gu: "FY23", en: "FY23" }, after: { gu: "₹63,184 કરોડ · FY27", en: "₹63,184 cr · FY27" }, beforeW: 55, afterW: 100, change: "+81%", source: "State budget" },
    ],
    groups: [],
    schemes: [
      { title: { gu: "મુખ્યમંત્રી યુવા સ્વાવલંબન યોજના (MYSY)", en: "Mukhyamantri Yuva Swavalamban Yojana (MYSY)" }, what: ph("ઉચ્ચ શિક્ષણ માટે ફી સહાય", "Fee support for higher education"), who: ph("પાત્ર વિદ્યાર્થીઓ", "Eligible students"), beneficiaries: "3,97,415" },
      { title: { gu: "નમો લક્ષ્મી યોજના", en: "Namo Lakshmi Yojana" }, what: ph("વિદ્યાર્થિનીઓ માટે સહાય", "Support for girl students"), who: ph("પાત્ર વિદ્યાર્થિનીઓ", "Eligible girl students"), beneficiaries: "[00,000]" },
      { title: { gu: "નમો સરસ્વતી વિજ્ઞાન સાધના", en: "Namo Saraswati Vigyan Sadhana" }, what: ph("વિજ્ઞાન પ્રવાહ માટે સહાય", "Support for science stream"), who: ph("પાત્ર વિદ્યાર્થીઓ", "Eligible students"), beneficiaries: "[00,000]" },
    ],
  },
  {
    slug: "governance",
    number: "04",
    color: "#5B1F2B",
    colorText: "#5B1F2B",
    title: { gu: "સુશાસન", en: "Good governance" },
    short: { gu: "સુશાસન", en: "Governance" },
    tagline: { gu: "ઐતિહાસિક નિર્ણયો, ડિજિટલ સેવા, મહેસૂલ સુધારા અને નવી નીતિઓ.", en: "Landmark decisions, digital services, revenue reform and new policies." },
    areas: { gu: "ઐતિહાસિક નિર્ણયો, ડિજિટલ સેવા, મહેસૂલ સુધારા, નીતિઓ", en: "Decisions, digital services, revenue reform, policies" },
    cardStat: { gu: "નંબર 1 આત્મનિર્ભર નાણાકીય વ્યવસ્થા", en: "No. 1 in self-reliant finances" },
    image: "/images/metro.jpg",
    imageAlt: "Ahmedabad metro track curving through the city",
    heroStats: [
      { value: { gu: "83.4%", en: "83.4%" }, label: { gu: "રોજિંદા ખર્ચ પોતાની આવકમાંથી: રાજ્યોમાં નંબર 1", en: "Routine spending paid from own revenue: No. 1 among states" } },
      { value: { gu: "₹4.08 લાખ કરોડ", en: "₹4.08 lakh cr" }, label: { gu: "બજેટ 2026-27, કોઈ નવા કરવેરા વિના", en: "Budget 2026-27, with no new taxes" } },
      { value: { gu: "8.1%", en: "8.1%" }, label: { gu: "બજેટ શહેરી વિકાસ માટે: રાજ્યોમાં નંબર 1", en: "Of the budget for cities: No. 1 among states" } },
      { value: { gu: "5.5%", en: "5.5%" }, label: { gu: "બજેટ સિંચાઈ માટે: રાજ્યોમાં સંયુક્ત નંબર 2", en: "Of the budget for irrigation: joint No. 2" } },
    ],
    sectors: [
      { title: { gu: "ઐતિહાસિક નિર્ણયો અને 11 નીતિઓ", en: "Landmark decisions and 11 policies" }, desc: { gu: "નવી નીતિઓ અને તેની અસર.", en: "New policies and their impact." }, stat: ph("11 નવી નીતિઓ", "11 new policies"), image: "/images/hero.jpg", alt: "Modhera Sun Temple" },
      { title: { gu: "ડિજિટલ સેવા અને મહેસૂલ સુધારા", en: "Digital services and revenue reform" }, desc: { gu: "ઓનલાઇન સેવાઓ, જમીન રેકોર્ડ.", en: "Online services, land records." }, stat: ph("00 સેવાઓ ઓનલાઇન", "00 services online"), image: "/images/topics/digital.jpg", alt: "Officials reviewing records on a computer" },
      { title: { gu: "રેન્કિંગ અને એવોર્ડ", en: "Rankings and awards" }, desc: { gu: "રાષ્ટ્રીય રેન્કિંગમાં ગુજરાત.", en: "Gujarat in national rankings." }, stat: { gu: "આત્મનિર્ભર નાણાંમાં નંબર 1", en: "No. 1 in self-reliant finances" }, image: "/images/ranikivav.jpg", alt: "Rani ki Vav" },
    ],
    beforeAfter: [
      { label: { gu: "રાજ્ય બજેટ", en: "State budget" }, before: { gu: "₹2.44 લાખ કરોડ · FY23", en: "₹2.44 lakh cr · FY23" }, after: { gu: "₹4.08 લાખ કરોડ · FY27", en: "₹4.08 lakh cr · FY27" }, beforeW: 60, afterW: 100, change: "+67%", source: "State budget" },
      { label: { gu: "શહેરી વિકાસ બજેટ", en: "Urban development budget" }, before: { gu: "FY23", en: "FY23" }, after: { gu: "₹33,504 કરોડ · FY27", en: "₹33,504 cr · FY27" }, beforeW: 43, afterW: 100, change: "+134%", source: "State budget" },
    ],
    groups: [],
    schemes: [],
  },
];

export function getPillar(slug: string) {
  return pillars.find((p) => p.slug === slug);
}

export const pulse: Stat[] = [
  { value: { gu: "₹22 → ₹27 લાખ કરોડ", en: "₹22 → ₹27 lakh cr" }, label: { gu: "GSDP, 2 વર્ષમાં · FY23 → FY25", en: "GSDP in 2 years · FY23 → FY25" } },
  { value: { gu: "25.6%", en: "25.6%" }, label: { gu: "ભારતની નિકાસમાં હિસ્સો · FY26", en: "Share of India's exports · FY26" } },
  { value: { gu: "₹1.14 લાખ કરોડ", en: "₹1.14 lakh cr" }, label: { gu: "મૂડી ખર્ચ 2026-27 · FY23 કરતાં 3 ગણો", en: "Capital spending 2026-27 · 3x FY23" } },
  { value: { gu: "19,000+", en: "19,000+" }, label: { gu: "DPIIT સ્ટાર્ટઅપ્સ · જૂન 2026", en: "DPIIT startups · Jun 2026" } },
  { value: { gu: "USD 111 bn", en: "USD 111 bn" }, label: { gu: "ગિફ્ટ IFSC બેંકિંગ અસ્કયામતો · માર્ચ 2026", en: "GIFT IFSC banking assets · Mar 2026" } },
];

export const gsdp = [
  { year: "2023", value: 22.3, projected: false },
  { year: "2024", value: 24.6, projected: false },
  { year: "2025", value: 27.0, projected: false },
  { year: "2026*", value: 29.8, projected: true },
  { year: "2027*", value: 33.2, projected: true },
];

export const budgetGrowth: { label: T; pct: number; amount: string }[] = [
  { label: { gu: "માર્ગ અને મકાન", en: "Roads and buildings" }, pct: 147, amount: "₹29,710 cr" },
  { label: { gu: "શહેરી વિકાસ", en: "Urban development" }, pct: 134, amount: "₹33,504 cr" },
  { label: { gu: "આરોગ્ય", en: "Health" }, pct: 108, amount: "₹25,403 cr" },
  { label: { gu: "ઉદ્યોગ અને ખાણ", en: "Industry and mines" }, pct: 98, amount: "₹13,942 cr" },
  { label: { gu: "શિક્ષણ", en: "Education" }, pct: 81, amount: "₹63,184 cr" },
  { label: { gu: "પંચાયત અને ગ્રામ વિકાસ", en: "Panchayat and rural" }, pct: 64, amount: "₹14,858 cr" },
];
