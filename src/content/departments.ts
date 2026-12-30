import type { T } from "@/lib/i18n";
import { COUNTERS, type Counter, type Point } from "@/content/timeMachine";

/**
 * The 16 department pages. Every figure comes from the research sheet (Indicators and Schemes tabs)
 * with its government source; figures marked "Team to decide" in the sheet are left out.
 * Where a department has no year-by-year series yet, the page shows its schemes and milestones only.
 */

export type Headline = {
  /** the figure as it should read, e.g. "58.8 → 192.9" */
  figure: T;
  unit: T;
  label: T;
  sources: { src: string; ref: string }[];
  note?: T;
};

export type Scheme = {
  name: T;
  kind: T;
  since?: T;
  who: T;
  what: T;
  reach?: T;
  asOf?: string;
  src: string;
  ref: string;
  note?: T;
};

export type Department = {
  slug: string;
  color: string;
  intro: T;
  headline?: Headline;
  indicators: Counter[];
  schemes: Scheme[];
};

const t = (gu: string, en: string): T => ({ gu, en });
const same = (s: string): T => ({ gu: s, en: s });
const counter = (id: string): Counter => {
  const c = COUNTERS.find((x) => x.id === id);
  if (!c) throw new Error(`No counter ${id}`);
  return c;
};
const p = (slot: number, year: string, value: number, src: string, ref: string): Point => ({ slot, year, value, src, ref });

const K = {
  state: t("રાજ્ય યોજના", "State scheme"),
  central: t("કેન્દ્રની યોજના", "Central scheme"),
  centralState: t("કેન્દ્ર અને રાજ્ય", "Centre with state"),
  stateCentre: t("રાજ્ય અને કેન્દ્ર", "State and Centre"),
};

export const DEPARTMENTS: Department[] = [
  {
    slug: "agriculture",
    color: "#1e5e52",
    intro: t("દૂધ, અનાજ, માછલી અને ટપક સિંચાઈ: 2001 થી ખેતી અને પશુપાલનમાં શું બદલાયું.", "Milk, grain, fish and drip irrigation: what changed on Gujarat's farms since 2001."),
    headline: { figure: same("58.8 → 192.9"), unit: t("લાખ ટન દૂધ", "lakh tonnes of milk"), label: t("2001-02 થી 2024-25 સુધી દૂધ ઉત્પાદન", "Milk production, 2001-02 to 2024-25"), sources: [{ src: "SER2526", ref: "S-31, st. 3.7" }] },
    indicators: [
      counter("milk"),
      {
        id: "foodgrain",
        label: t("અનાજ ઉત્પાદન", "Foodgrain production"),
        unit: t("લાખ ટન", "lakh tonnes"),
        dec: 1,
        noCompare: true,
        note: t("વરસાદ પર આધારિત હોવાથી વર્ષે વર્ષે મોટો ફેરફાર થાય છે, તેથી આખી શ્રેણી જુઓ.", "Rain-fed, so it swings from year to year: read the whole series, not one pair of years."),
        points: [
          p(2001, "2001-02", 52.54, "SER0607", "S-51, st. 3.3"),
          p(2011, "2011-12 (P)", 92.57, "SER1617", "Key Indicators"),
          p(2016, "2016-17", 75.45, "SER2122", "Key Indicators"),
          p(2021, "2021-22", 108.02, "SER2526", "Key Indicators"),
          p(2024, "2024-25", 113.73, "SER2526", "Key Indicators"),
        ],
      },
      {
        id: "fish",
        label: t("માછલી ઉત્પાદન (દરિયાઈ અને આંતરિક)", "Fish production (marine and inland)"),
        unit: t("લાખ ટન", "lakh tonnes"),
        dec: 2,
        points: [
          p(2001, "2001-02", 7.01603, "SER0607", "S-56, st. 4.1"),
          p(2011, "2011-12", 7.83719, "SER2526", "S-35, st. 4.1"),
          p(2016, "2016-17", 8.15557, "SER2122", "Key Indicators"),
          p(2021, "2021-22", 8.73961, "SER2526", "Key Indicators"),
          p(2024, "2024-25", 10.42557, "SER2526", "Key Indicators"),
        ],
      },
    ],
    schemes: [
      { name: t("ગુજરાત ગ્રીન રિવોલ્યુશન કંપની દ્વારા ટપક અને ફુવારા સિંચાઈ", "Drip and sprinkler irrigation through GGRC"), kind: K.stateCentre, since: t("મે 2005", "May 2005"), who: t("ખેડૂતો", "Farmers"), what: t("ટપક, ફુવારા અને રેઇનગન પદ્ધતિ માટે સબસિડી", "Subsidy for drip, sprinkler and raingun systems"), reach: t("16.21 લાખ ખેડૂતો, 24.96 લાખ હેક્ટર", "16.21 lakh farmers, 24.96 lakh hectares"), asOf: "May 2005 – Oct 2025", src: "SER2526", ref: "pdf p.69, paras 3.39, 3.41" },
      { name: t("ટ્રેક્ટર ખરીદી સહાય", "Tractor purchase assistance"), kind: K.state, who: t("ટ્રેક્ટર ખરીદતા ખેડૂતો", "Farmers buying a tractor"), what: t("કિંમતના 25%, 20-60 PTO હોર્સપાવર ટ્રેક્ટર માટે ₹1 લાખ સુધી (2025-26 થી)", "25% of the cost, up to ₹1 lakh for 20-60 PTO hp tractors (from 2025-26)"), reach: t("49,227 ખેડૂતો (₹238.14 કરોડ)", "49,227 farmers (₹238.14 crore)"), asOf: "2024-25", src: "SER2526", ref: "pdf p.62, para 3.12" },
      { name: t("મુખ્યમંત્રી પાક સંગ્રહ સ્ટ્રક્ચર યોજના", "Mukhya Mantri Crop Storage Structure Yojana"), kind: K.state, who: t("ખેડૂતો", "Farmers"), what: t("ખેતરમાં નાનું પાક સંગ્રહ ગોડાઉન બનાવવા ખર્ચના 50%, ₹1 લાખ સુધી", "50% of the cost of a small on-farm crop store, up to ₹1 lakh"), reach: t("5,709 સંગ્રહ સ્ટ્રક્ચર (₹57 કરોડ)", "5,709 storage structures (₹57 crore)"), asOf: "2024-25", src: "SER2526", ref: "pdf p.61, para 3.11" },
      { name: t("સ્માર્ટફોન ખરીદી સહાય", "Smartphone purchase assistance"), kind: K.state, since: same("2021-22"), who: t("ખેડૂતો", "Farmers"), what: t("સ્માર્ટફોનની કિંમતના 40%, ₹6,000 સુધી", "40% of a smartphone's cost, up to ₹6,000"), reach: t("20,181 ખેડૂતો (₹11.82 કરોડ)", "20,181 farmers (₹11.82 crore)"), asOf: "2024-25", src: "SER2526", ref: "pdf p.64, para 3.21" },
      { name: t("તારની વાડ સહાય", "Wire fencing assistance"), kind: K.state, who: t("ખેડૂતો કે ખેડૂત જૂથ (ઓછામાં ઓછા 2 હેક્ટરનું ક્લસ્ટર)", "Farmers or farmer groups (a cluster of at least 2 ha)"), what: t("રનિંગ મીટર દીઠ ₹200 અથવા ખર્ચના 50%, બંનેમાંથી જે ઓછું હોય", "₹200 per running metre or 50% of cost, whichever is lower"), reach: t("₹500 કરોડનું બજેટ", "₹500 crore budget"), asOf: "2025-26", src: "SER2526", ref: "pdf p.64, para 3.20", note: t("બજેટનો આંકડો; લાભાર્થીની સંખ્યા આપેલ નથી.", "Budget figure; no beneficiary count given.") },
      { name: same("PM-KISAN"), kind: K.central, since: t("ફેબ્રુઆરી 2019", "Feb 2019"), who: t("ખેડૂત પરિવારો", "Farmer families"), what: t("વર્ષે ₹6,000, ત્રણ હપ્તામાં સીધા બેંક ખાતામાં", "₹6,000 a year in three instalments, paid to the bank account"), reach: t("21 હપ્તામાં ₹22,067 કરોડ ચૂકવાયા", "₹22,067 crore paid over 21 instalments"), asOf: "Nov 2025", src: "SER2526", ref: "pdf p.63, para 3.16" },
    ],
  },
  {
    slug: "water",
    color: "#1f5f7a",
    intro: t("નર્મદાનાં નીર, નહેરો અને ઘરે ઘરે નળ: પાણીની તંગીથી પાણી પહોંચાડવા સુધીની વાત.", "Narmada water, canals and a tap in every rural home: from scarcity to supply."),
    headline: { figure: same("65.16 → 91.18"), unit: t("લાખ ગ્રામીણ ઘરોમાં નળ જોડાણ", "lakh rural homes with a tap connection"), label: t("ઑગસ્ટ 2019 થી જુલાઈ 2024: ગામડાંનાં 100% ઘરોમાં નળ", "Aug 2019 to Jul 2024: taps in 100% of rural homes"), sources: [{ src: "LSAU638", ref: "status 22 Jul 2024" }] },
    indicators: [
      {
        id: "tap",
        label: t("નળ જોડાણ ધરાવતાં ગ્રામીણ ઘરો", "Rural homes with a tap connection"),
        unit: t("લાખ ઘરો", "lakh homes"),
        dec: 2,
        note: t("જલ જીવન મિશનની શરૂઆત (ઑગસ્ટ 2019) થી; 22 જુલાઈ 2024 સુધીમાં 100%.", "From the start of Jal Jeevan Mission (Aug 2019); 100% by 22 Jul 2024."),
        points: [p(2019, "Aug 2019", 65.16, "LSAU638", "reply"), p(2024, "22 Jul 2024", 91.18, "LSAU638", "reply")],
      },
      {
        id: "ssp",
        label: t("સરદાર સરોવર: ઊભી થયેલી સિંચાઈ ક્ષમતા", "Sardar Sarovar irrigation potential created"),
        unit: t("લાખ હેક્ટર", "lakh hectares"),
        dec: 2,
        note: t("કુલ આયોજન: લગભગ 18 લાખ હેક્ટર.", "Planned total: about 18 lakh hectares."),
        points: [p(2021, "Oct 2021", 16.89, "SER2122", "pdf p.80"), p(2025, "Nov 2025", 17.26, "SER2526", "pdf p.75, para 3.52")],
      },
      {
        id: "canal",
        label: t("નર્મદા નહેર નેટવર્ક પૂર્ણ", "Narmada canal network completed"),
        unit: t("કિમી", "km"),
        dec: 0,
        note: t("કુલ સુધારેલા 69,830 કિમીમાંથી.", "Out of a revised total of 69,830 km."),
        points: [p(2025, "Nov 2025", 63931.45, "SER2526", "pdf p.75, para 3.52")],
      },
      {
        id: "narmada-villages",
        label: t("નર્મદા આધારિત યોજનાથી પીવાનું પાણી મેળવતાં ગામો", "Villages getting drinking water from Narmada-based schemes"),
        unit: t("ગામો", "villages"),
        dec: 0,
        note: t("આયોજન: 11,777 ગામો અને 194 શહેરો.", "Planned: 11,777 villages and 194 towns."),
        points: [p(2021, "2021-22", 9870, "SER2122", "pdf p.138"), p(2025, "Oct 2025", 10719, "SER2526", "pdf p.129, para 5.90")],
      },
    ],
    schemes: [
      { name: t("સૌની યોજના", "SAUNI Yojana"), kind: K.state, since: t("પ્રથમ તબક્કો 17 એપ્રિલ 2017", "Phase 1 dedicated 17 Apr 2017"), who: t("સૌરાષ્ટ્રના ખેડૂતો અને શહેરો", "Saurashtra's farmers and towns"), what: t("નર્મદાનું પાણી પાઇપલાઇનથી 115 જળાશયો સુધી; પૂર્ણ થયે 3.34 લાખ હેક્ટરથી વધુમાં સિંચાઈ", "Narmada water piped to 115 reservoirs; irrigation for over 3.34 lakh ha on completion"), reach: t("115માંથી 99 જળાશયો જોડાયાં (₹17,990 કરોડ)", "99 of 115 reservoirs connected (₹17,990 crore)"), asOf: "Dec 2025", src: "SER2526", ref: "pdf p.71, para 3.45" },
      { name: t("સુજલામ સુફલામ યોજના", "Sujalam Sufalam Yojana"), kind: K.state, since: same("2004-05"), who: t("ઉત્તર ગુજરાતના ખેડૂતો અને ગામો", "North Gujarat's farmers and villages"), what: t("337 કિમી સ્પ્રેડિંગ કેનાલ અને લિફ્ટ પાઇપલાઇનથી મહી અને નર્મદાનું વધારાનું પાણી", "Surplus Mahi and Narmada water through a 337 km spreading canal and lift pipelines"), reach: t("1.02 લાખ હેક્ટરમાં સીધી/આડકતરી સિંચાઈ; 14માંથી 13 પાઇપલાઇન પૂર્ણ", "1.02 lakh ha under direct or indirect irrigation; 13 of 14 pipelines complete"), asOf: "2025-26", src: "SER2526", ref: "pdf p.71, para 3.44" },
      { name: t("સુજલામ સુફલામ જળ અભિયાન", "Sujalam Sufalam Jal Abhiyan"), kind: K.state, since: same("2018"), who: t("લોકભાગીદારી સાથે ગામો", "Villages, with public participation"), what: t("વરસાદી પાણીના સંગ્રહ માટે તળાવો ઊંડાં કરવાં", "Deepening ponds to harvest and recharge rainwater"), reach: t("સાત વર્ષમાં 39,542 તળાવો ઊંડાં કર્યાં; 2025માં 2,563", "39,542 ponds deepened in seven years; 2,563 in 2025"), asOf: "2025", src: "SER2526", ref: "pdf p.71" },
      { name: t("WASMO દ્વારા ગામની આંતરિક પાણી યોજના (જલ જીવન મિશન)", "Village water networks through WASMO (Jal Jeevan Mission)"), kind: K.stateCentre, since: same("2019-20"), who: t("ગામની પાણી સમિતિઓ", "Village water committees"), what: t("ગામની અંદર નળનું નેટવર્ક, પંચાયતની પાણી સમિતિ ચલાવે", "A tap network inside each village, run by the panchayat's water committee"), reach: t("30,213 આંતરિક યોજનાઓ પૂર્ણ", "30,213 internal schemes completed"), asOf: "Oct 2025", src: "SER2526", ref: "pdf p.129, para 5.88", note: t("WASMO પોતે મે 2002 થી છે (યુએન પબ્લિક સર્વિસ એવોર્ડ 2009).", "WASMO itself dates from May 2002 (UN Public Service Award 2009).") },
    ],
  },
  {
    slug: "energy",
    color: "#a35200",
    intro: t("વીજકાપના દિવસોથી સૌર અને પવન ઊર્જામાં દેશમાં આગળ રહેવા સુધી.", "From the days of power cuts to leading the country in solar and wind."),
    headline: { figure: same("99 → 31,403"), unit: t("મેગાવોટ પુનઃપ્રાપ્ય ઊર્જા ક્ષમતા", "MW of renewable capacity"), label: t("2001-02 થી 2024-25: સૌર, પવન અને અન્ય", "2001-02 to 2024-25: solar, wind and others"), sources: [{ src: "SER2526", ref: "S-51, st. 8.1" }] },
    indicators: [
      counter("power"),
      counter("renewable"),
      {
        id: "solar",
        label: t("સૌર ઊર્જા ક્ષમતા", "Solar capacity"),
        unit: t("મેગાવોટ", "MW"),
        dec: 0,
        note: t("2009-10 સુધી સૌર ક્ષમતા શૂન્ય; પહેલા 6 મેગાવોટ 2010-11માં.", "No solar capacity until 2009-10; the first 6 MW came in 2010-11."),
        points: [p(2001, "2001-02", 0, "SER2526", "S-51, st. 8.1"), p(2011, "2011-12", 604, "SER2526", "S-51, st. 8.1"), p(2016, "2016-17", 1267, "SER2526", "S-51, st. 8.1"), p(2021, "2021-22", 7180, "SER2526", "S-51, st. 8.1"), p(2024, "2024-25", 18497, "SER2526", "S-51, st. 8.1")],
      },
      {
        id: "wind",
        label: t("પવન ઊર્જા ક્ષમતા", "Wind capacity"),
        unit: t("મેગાવોટ", "MW"),
        dec: 0,
        points: [p(2001, "2001-02", 99, "SER2526", "S-51, st. 8.1"), p(2011, "2011-12", 2894, "SER2526", "S-51, st. 8.1"), p(2016, "2016-17", 5318, "SER2526", "S-51, st. 8.1"), p(2021, "2021-22", 9209, "SER2526", "S-51, st. 8.1"), p(2024, "2024-25", 12677, "SER2526", "S-51, st. 8.1")],
      },
      {
        id: "consumption",
        label: t("વીજળી વપરાશ", "Electricity consumption"),
        unit: t("મિલિયન યુનિટ", "million units"),
        dec: 0,
        points: [p(2001, "2001-02", 34797, "SER2526", "S-54, st. 8.3"), p(2011, "2011-12", 63715, "SER2526", "S-54, st. 8.3"), p(2016, "2016-17", 77881, "SER2526", "S-54, st. 8.3"), p(2021, "2021-22", 106349, "SER2526", "S-54, st. 8.3"), p(2024, "2024-25", 121142, "SER2526", "S-54, st. 8.3")],
      },
      {
        id: "percapita",
        label: t("માથાદીઠ વીજ વપરાશ", "Electricity use per person"),
        unit: t("યુનિટ (kWh)", "units (kWh)"),
        dec: 0,
        note: t("2004-05 થી ગણતરીની રીત બદલાઈ, તેથી 2001નો આંકડો અહીં નથી.", "The method changed in 2004-05, so the 2001 figure is left out."),
        points: [p(2011, "2011-12", 1642, "SER2526", "S-54, st. 8.3"), p(2016, "2016-17", 1916, "SER2526", "S-54, st. 8.3"), p(2021, "2021-22", 2283, "SER2526", "S-54, st. 8.3"), p(2024, "2024-25", 2502, "SER2526", "S-54, st. 8.3")],
      },
    ],
    schemes: [
      { name: t("પીએમ સૂર્ય ઘર મફત વીજળી યોજના (પહેલાં સૂર્ય-ગુજરાત)", "PM Surya Ghar Muft Bijli Yojana (earlier Surya-Gujarat)"), kind: K.centralState, since: t("સૂર્ય-ગુજરાત 5 ઑગસ્ટ 2019; પીએમ સૂર્ય ઘર 13 ફેબ્રુઆરી 2024", "Surya-Gujarat 5 Aug 2019; PM Surya Ghar 13 Feb 2024"), who: t("ઘરો", "Households"), what: t("છત પર સોલાર માટે સબસિડી; મહિને 300 યુનિટ સુધી મફત", "Subsidy for rooftop solar; up to 300 units free a month"), reach: t("3,10,929 ઘરો, 1,162.20 મેગાવોટ (2024-25); ઑક્ટોબર 2025 સુધી વધુ 1,53,920", "3,10,929 homes, 1,162.20 MW (2024-25); 1,53,920 more to Oct 2025"), asOf: "2024-25, Oct 2025", src: "SER2526", ref: "pdf p.116, paras 5.18, 5.19" },
      { name: t("સરદાર કૃષિ જ્યોતિ યોજના", "Sardar Krushi Jyoti Yojana"), kind: K.state, since: same("2017-18"), who: t("ખેતીના ફીડર પરના ખેડૂતો", "Farmers on agricultural feeders"), what: t("જૂના વાયર અને સાધનો બદલવાં; ભરોસાપાત્ર વીજળી માટે ખેતીના ફીડર અલગ કરવા", "Old wires and equipment replaced; farm feeders split for reliable supply"), reach: t("4,661 કિમી લાઇન બદલાઈ, 307 ફીડર અલગ કર્યા", "4,661 km of lines replaced, 307 feeders split"), asOf: "2024-25", src: "SER2526", ref: "pdf p.116, para 5.17" },
      { name: t("પીએમ-કુસુમ (ઘટક B) સોલાર પંપ", "PM-KUSUM (Component B) solar pumps"), kind: K.centralState, since: same("2020-21"), who: t("ગ્રીડ જોડાણ વગરના ખેડૂતો", "Farmers without a grid connection"), what: t("ડીઝલ પંપના બદલે સ્વતંત્ર સોલાર પંપ", "Stand-alone solar pumps in place of diesel pumps"), reach: t("5,254 પંપ; ઑક્ટોબર 2025 સુધી વધુ 3,729", "5,254 pumps; 3,729 more to Oct 2025"), asOf: "2024-25", src: "SER2526", ref: "pdf p.116, para 5.20" },
    ],
  },
  {
    slug: "industries",
    color: "#5b1f2b",
    intro: t("કારખાનાં, રોજગાર અને રોકાણ: ગુજરાત કેવી રીતે દેશનું ઉદ્યોગ એન્જિન બન્યું.", "Factories, jobs and investment: how Gujarat's industry grew."),
    headline: { figure: same("13,950 → 33,311"), unit: t("નોંધાયેલાં કારખાનાં", "registered factories"), label: t("2001-02 થી 2023-24, ઉદ્યોગોનો વાર્ષિક સર્વે (ASI)", "2001-02 to 2023-24, Annual Survey of Industries"), sources: [{ src: "SER0607", ref: "S-63, st. 6.6" }, { src: "SER2526", ref: "Key Indicators" }] },
    indicators: [
      counter("factories"),
      {
        id: "factory-jobs",
        label: t("કારખાનાંમાં રોજગાર", "People employed in factories"),
        unit: t("વ્યક્તિઓ (ASI)", "people (ASI)"),
        dec: 0,
        note: t("2006-07ની સમીક્ષામાં ‘રોજગાર મેળવતી વ્યક્તિઓ’, પછી ‘રોજગાર’ લખાયું છે.", "The 2006-07 Review says 'persons employed'; later editions say 'employment'."),
        points: [p(2001, "2001-02", 712804, "SER0607", "S-63, st. 6.6"), p(2011, "2011-12", 1383773, "SER1617", "Key Indicators"), p(2016, "2016-17", 1634566, "SER2122", "Key Indicators"), p(2021, "2021-22", 2162690, "SER2526", "Key Indicators"), p(2023, "2023-24 (P)", 2559577, "SER2526", "Key Indicators")],
      },
      {
        id: "nva",
        label: t("કારખાનાંનું ચોખ્ખું મૂલ્યવર્ધન", "Net value added by factories"),
        unit: t("કરોડ ₹, ચાલુ ભાવે", "₹ crore, current prices"),
        dec: 0,
        note: t("ચાલુ ભાવે, મોંઘવારી સહિત.", "Current prices, so it includes inflation."),
        points: [p(2001, "2001-02", 16886, "SER0607", "S-63, st. 6.6"), p(2011, "2011-12", 87691, "SER1617", "Key Indicators"), p(2016, "2016-17", 165433, "SER2122", "Key Indicators"), p(2021, "2021-22", 251682, "SER2526", "Key Indicators"), p(2023, "2023-24 (P)", 290993, "SER2526", "Key Indicators")],
      },
    ],
    schemes: [
      { name: t("શ્રી વાજપેયી બેંકેબલ સ્વરોજગાર લોન યોજના", "Shree Vajpayee Bankable Self Employment Loan Scheme"), kind: K.state, since: t("2001 પહેલાંથી ચાલુ", "Running since before Oct 2001"), who: t("ધંધો, સેવા કે વેપાર શરૂ કરતા બેરોજગાર", "Unemployed people starting a business, service or trade"), what: t("₹25 લાખ સુધી લોન, ₹3.75 લાખ સુધી સબસિડી (SC, ST અને દિવ્યાંગો માટે ₹5 લાખ)", "Loan up to ₹25 lakh with subsidy up to ₹3.75 lakh (₹5 lakh for SC, ST and persons with disabilities)"), reach: t("42,254 લોકોને બેંક લોન (₹1,562.66 કરોડ)", "42,254 people got bank loans (₹1,562.66 crore)"), asOf: "2024-25", src: "SER2526", ref: "pdf p.100, para 4.42" },
      { name: t("માનવ કલ્યાણ યોજના", "Manav Kalyan Yojana"), kind: K.state, since: t("1995 થી ચાલુ", "Running since 1995"), who: t("કારીગરો અને નાના વેપારીઓ, પરિવારની આવક ₹6 લાખ સુધી", "Artisans and small traders, family income up to ₹6 lakh"), what: t("10 વ્યવસાય માટે ઇ-વાઉચરથી ઓજારની કીટ", "Tool kits for 10 trades through e-vouchers"), reach: t("67,467 લાભાર્થી પસંદ થયા", "67,467 beneficiaries selected"), asOf: "2024-25", src: "SER2526", ref: "pdf p.100, para 4.43" },
      { name: t("સ્ટાર્ટઅપ/ઇનોવેશન યોજના 2020", "Startup/Innovation Scheme 2020"), kind: K.state, since: t("1 સપ્ટેમ્બર 2020", "1 Sep 2020"), who: t("સ્ટાર્ટઅપ અને નવીનતા લાવનારા", "Startups and innovators"), what: t("એક વર્ષ માટે મહિને ₹20,000 નિભાવ ભથ્થું (મહિલા સહસ્થાપક હોય તો ₹25,000); ₹30 લાખ સુધી સીડ સહાય", "₹20,000 a month sustenance allowance for a year (₹25,000 with a woman co-founder); seed support up to ₹30 lakh"), src: "SER2526", ref: "pdf p.90, para 4.5" },
      { name: t("આત્મનિર્ભર ગુજરાત MSME યોજના", "Aatmanirbhar Gujarat Scheme for MSMEs"), kind: K.state, since: t("5 ઑક્ટોબર 2022", "5 Oct 2022"), who: t("સૂક્ષ્મ, લઘુ અને મધ્યમ ઉદ્યોગો", "Micro, small and medium enterprises"), what: t("મૂડી અને વ્યાજ સબસિડી, SGST અને EPF ભરપાઈ, ગુણવત્તા, ટેક્નોલોજી અને પેટન્ટ સહાય", "Capital and interest subsidy, SGST and EPF reimbursement, quality, technology and patent support"), src: "SER2526", ref: "pdf p.95, para 4.19" },
    ],
  },
  {
    slug: "ports",
    color: "#1f4e79",
    intro: t("દેશના સૌથી લાંબા દરિયાકાંઠે બંદરો અને રાજ્યની બસ સેવા.", "Ports along the country's longest coastline, and the state's bus network."),
    headline: { figure: same("825 → 4,877"), unit: t("લાખ ટન માલસામાન", "lakh tonnes of cargo"), label: t("ગુજરાત મેરીટાઇમ બોર્ડનાં બંદરો, 2001-02 થી 2024-25", "Gujarat Maritime Board ports, 2001-02 to 2024-25"), sources: [{ src: "SER2526", ref: "S-65, st. 9.8" }] },
    indicators: [
      counter("cargo"),
      {
        id: "cargo-all",
        label: t("ગુજરાતનાં બધાં બંદરો પર માલસામાન (કંડલા સહિત)", "Cargo at all Gujarat ports (including Kandla)"),
        unit: t("લાખ ટન", "lakh tonnes"),
        dec: 0,
        note: t("કંડલા (દીનદયાળ) કેન્દ્ર સરકારનું મુખ્ય બંદર છે.", "Kandla (Deendayal) is a central government major port."),
        points: [p(2001, "2001-02", 1202.74, "SER2526", "S-65, st. 9.8"), p(2011, "2011-12", 3415.3, "SER2526", "S-65, st. 9.8"), p(2016, "2016-17", 4511.81, "SER2526", "S-65, st. 9.8"), p(2021, "2021-22", 5324.91, "SER2526", "S-65, st. 9.8"), p(2024, "2024-25", 6378.83, "SER2526", "S-65, st. 9.8")],
      },
    ],
    schemes: [
      { name: t("GSRTC બસ સેવા અને નવી બસો", "GSRTC bus services and new buses"), kind: K.state, who: t("બસ મુસાફરો અને વિદ્યાર્થીઓ", "Bus passengers and students"), what: t("રાજ્યનું બસ નેટવર્ક, 2025-26માં 1,894 નવી બસોનું આયોજન, વિદ્યાર્થીઓ માટે ઇ-પાસ", "The state bus network, 1,894 new buses planned for 2025-26, student e-passes"), reach: t("રોજ 19.40 લાખ મુસાફરો (2024-25); 1,475 નવી બસો સેવામાં; 14,96,378 વિદ્યાર્થી ઇ-પાસ", "19.40 lakh passengers a day (2024-25); 1,475 new buses in service; 14,96,378 student e-passes"), asOf: "Dec 2025", src: "SER2526", ref: "pdf p.123, paras 5.54-5.57" },
    ],
  },
  {
    slug: "roads",
    color: "#6e5c4f",
    intro: t("રાજ્ય ધોરીમાર્ગોથી ગામડાંના પાકા રસ્તા સુધી.", "From state highways to paved village roads."),
    headline: { figure: same("1,10,497 → 1,34,367"), unit: t("કિમી રસ્તા", "km of roads"), label: t("માર્ગ અને મકાન વિભાગ જાળવે તે રસ્તા, 2011-12 થી 2024-25", "Roads maintained by Roads & Building, 2011-12 to 2024-25"), sources: [{ src: "SER2526", ref: "S-57, st. 9.2" }] },
    indicators: [
      {
        id: "rb-roads",
        label: t("માર્ગ અને મકાન વિભાગના રસ્તા", "Roads maintained by Roads & Building"),
        unit: t("કિમી", "km"),
        dec: 0,
        note: t("પંચાયત, શહેરી, વન અને સિંચાઈના રસ્તા સામેલ નથી. 2003-04માં 1,02,481 કિમી.", "Excludes panchayat, urban, forest and irrigation roads. 1,02,481 km in 2003-04."),
        points: [p(2011, "2011-12", 110497, "SER2526", "S-57, st. 9.2"), p(2016, "2016-17", 117334, "SER2526", "S-57, st. 9.2"), p(2021, "2021-22", 131137, "SER2526", "S-57, st. 9.2"), p(2024, "2024-25 (P)", 134367, "SER2526", "S-57, st. 9.2")],
      },
    ],
    schemes: [
      { name: t("મુખ્યમંત્રી ગ્રામ સડક યોજના", "Mukhyamantri Gram Sadak Yojana"), kind: K.state, since: same("2016-17"), who: t("ગામો", "Villages"), what: t("કાચા રસ્તા પાકા, પહોળા કરવા, નાળાં-પુલનું સમારકામ, શાળા સુધીના રસ્તા", "Kachcha roads made pakka, widening, culvert and bridge repair, roads to schools"), reach: t("7,000 કિમીના લક્ષ્ય સામે 5,320 કિમી બન્યા", "5,320 km built against a 7,000 km target"), asOf: "2025-26 to Dec 2025", src: "SER2526", ref: "pdf p.121, para 5.45" },
    ],
  },
  {
    slug: "urban",
    color: "#8a4b2a",
    intro: t("ઘર, રસ્તા, પાણી અને મેટ્રો: ગુજરાતનાં વધતાં શહેરો.", "Homes, roads, water and metro: Gujarat's growing cities."),
    headline: { figure: same("9,10,716"), unit: t("ઘરો પૂર્ણ", "homes completed"), label: t("પ્રધાનમંત્રી આવાસ યોજના (શહેરી), 2015-16 થી ઑક્ટોબર 2025", "PMAY-Urban, 2015-16 to Oct 2025"), sources: [{ src: "SER2526", ref: "pdf p.171, para 6.133" }] },
    indicators: [
      {
        id: "urban-share",
        label: t("શહેરી વસ્તીનો હિસ્સો", "Share of people living in towns and cities"),
        unit: t("% વસ્તી (વસ્તી ગણતરી)", "% of population (Census)"),
        dec: 1,
        note: t("સંદર્ભ માટે; આ સરકારી સિદ્ધિ નથી.", "For context; not a government achievement."),
        points: [p(2001, "2001 (Census)", 37.36, "SER0607", "S-12, st. 1.5"), p(2011, "2011 (Census)", 42.6, "SER2526", "S-5, st. 1.2")],
      },
    ],
    schemes: [
      { name: t("પ્રધાનમંત્રી આવાસ યોજના (શહેરી)", "PMAY-Urban"), kind: K.centralState, since: t("25 જૂન 2015", "25 Jun 2015"), who: t("શહેરી ગરીબ અને મધ્યમ આવકના પરિવારો", "Urban poor and middle-income families"), what: t("ઘર બાંધવા કે ખરીદવા સહાય", "Help to build or buy a house"), reach: t("9,57,960 મંજૂર ઘરોમાંથી 9,10,716 પૂર્ણ", "9,10,716 homes completed of 9,57,960 approved"), asOf: "2015-16 – Oct 2025", src: "SER2526", ref: "pdf p.171, para 6.133" },
      { name: t("સ્વર્ણિમ જયંતી મુખ્યમંત્રી શહેરી વિકાસ યોજના", "Swarnim Jayanti Mukhyamantri Shaheri Vikas Yojana"), kind: K.state, since: same("2009"), who: t("શહેરો અને નગરો", "Cities and towns"), what: t("નગરપાલિકાઓ દ્વારા રસ્તા, પાણી, ગટર અને અન્ય કામો", "Roads, water, drainage and other works through municipal bodies"), reach: t("બીજા તબક્કા (2012-13 થી 2024-25) માટે ₹48,816.14 કરોડ; 2025-26 માટે ₹14,421.94 કરોડ", "₹48,816.14 crore for phase 2 (2012-13 to 2024-25); ₹14,421.94 crore for 2025-26"), asOf: "2025-26", src: "SER2526", ref: "pdf p.168, para 6.127", note: t("બજેટના આંકડા, લાભાર્થીની સંખ્યા નહીં.", "Budget figures, not a count of people.") },
      { name: t("પીએમ સ્વનિધિ", "PM SVANidhi"), kind: K.central, since: t("જૂન 2020", "Jun 2020"), who: t("શેરી ફેરિયા", "Street vendors"), what: t("₹10,000 લોન, સમયસર ચુકવણી પર ₹20,000 અને ₹50,000", "Loans of ₹10,000, then ₹20,000 and ₹50,000 on timely repayment"), reach: t("પ્રથમ લોન ₹482.92 કરોડ, બીજી ₹362.65 કરોડ, ત્રીજી ₹234.50 કરોડ", "₹482.92 crore first loans, ₹362.65 crore second, ₹234.50 crore third"), asOf: "Jun 2020 – Dec 2024", src: "SER2526", ref: "pdf p.172, para 6.134" },
    ],
  },
  {
    slug: "rural",
    color: "#4f6b2a",
    intro: t("ગામડાંમાં ઘર, રોજગાર, જમીનના હક અને ઓનલાઇન સેવાઓ.", "Homes, work, land records and online services in Gujarat's villages."),
    headline: { figure: same("16.24"), unit: t("લાખ મિલકત કાર્ડ", "lakh property cards"), label: t("સ્વામિત્વ: ડ્રોન સર્વે પછી ગામલોકોને મિલકતના કાનૂની કાર્ડ (14,878 ગામો)", "SVAMITVA: legal property cards after drone surveys (14,878 villages)"), sources: [{ src: "SER2526", ref: "pdf p.180, para 6.155" }] },
    indicators: [],
    schemes: [
      { name: t("પ્રધાનમંત્રી આવાસ યોજના (ગ્રામીણ) અને મુખ્યમંત્રી પ્રોત્સાહક યોજના", "PMAY-Gramin with Mukhyamantri Protsahak Yojana"), kind: K.centralState, since: t("20 નવેમ્બર 2016", "20 Nov 2016"), who: t("ગામડાંના ઘરવિહોણા અને કાચા ઘરવાળા પરિવારો", "Homeless and kachcha-house families in villages"), what: t("ઘર દીઠ ₹1.20 લાખ, છ મહિનામાં પૂરું કરવા રાજ્યનું ₹20,000 બોનસ અને બાથરૂમ માટે ₹5,000", "₹1.20 lakh a house, plus a ₹20,000 state bonus for finishing in six months and ₹5,000 for a bathroom"), reach: t("2,70,331ના લક્ષ્ય સામે 76,041 ઘરો પૂર્ણ", "76,041 houses completed of a 2,70,331 target"), asOf: "2025-26 to 20 Nov 2025", src: "SER2526", ref: "pdf pp.173-175, para 6.138" },
      { name: t("સ્વામિત્વ મિલકત કાર્ડ", "SVAMITVA property cards"), kind: K.centralState, who: t("ગામડાંના મિલકત માલિકો", "Rural property owners"), what: t("ગામની જમીનના ડ્રોન સર્વેથી મિલકતનું કાનૂની કાર્ડ", "A legal property card from a drone survey of village land"), reach: t("16.24 લાખ કાર્ડ તૈયાર; 14,878 ગામોનો સર્વે", "16.24 lakh cards prepared; 14,878 villages surveyed"), asOf: "17 Dec 2025", src: "SER2526", ref: "pdf p.180, para 6.155" },
      { name: t("મનરેગા", "MGNREGS"), kind: K.central, since: t("1 એપ્રિલ 2008 (બધા જિલ્લા)", "1 Apr 2008 (all districts)"), who: t("ગ્રામીણ પરિવારો", "Rural households"), what: t("રોજના ₹288ના દરે મજૂરી, સીધી બેંકમાં", "Wage work at ₹288 a day, paid to the bank"), reach: t("6.15 લાખ પરિવારોને 227.65 લાખ દિવસ કામ; 49.54 લાખ જોબ કાર્ડ", "6.15 lakh households given 227.65 lakh days of work; 49.54 lakh job cards"), asOf: "25 Nov 2025", src: "SER2526", ref: "pdf p.173, para 6.137" },
      { name: t("વતન પ્રેમ યોજના", "Vatan Prem Yojana"), kind: K.state, since: t("ઑગસ્ટ 2021", "Aug 2021"), who: t("દાતાઓના સહયોગથી ગામો", "Villages, with donors from Gujarat and abroad"), what: t("ગામનાં કામોમાં (વર્ગખંડ, હૉલ, આંગણવાડી, પુસ્તકાલય) 40% રાજ્ય, 60% દાતા", "The state pays 40% of village works (classrooms, halls, anganwadis, libraries); donors pay 60%"), reach: t("₹500 લાખમાંથી ₹50 લાખ ખર્ચ", "₹50 lakh spent of ₹500 lakh"), asOf: "2024-25", src: "SER2526", ref: "pdf p.180, para 6.154" },
    ],
  },
  {
    slug: "education",
    color: "#b23a1e",
    intro: t("શાળા પ્રવેશથી કૉલેજ સુધી: બાળકો શાળામાં ટકે અને આગળ ભણે તેની વાત.", "From school enrolment to college: children staying in school and studying further."),
    headline: { figure: same("11.75 → 19.57"), unit: t("લાખ વિદ્યાર્થીઓ ઉચ્ચ શિક્ષણમાં", "lakh students in higher education"), label: t("2011-12 થી 2024-25", "2011-12 to 2024-25"), sources: [{ src: "SER1617", ref: "Key Indicators" }, { src: "SER2526", ref: "S-70, st. 11.1" }] },
    indicators: [
      {
        id: "dropout",
        label: t("પ્રાથમિક શાળામાં ડ્રોપઆઉટ દર", "Primary school dropout rate"),
        unit: t("%", "%"),
        dec: 2,
        lowerIsBetter: true,
        noCompare: true,
        note: t("2012-13 સુધી ધોરણ 1-7, 2013-14 થી ધોરણ 1-8. સ્ત્રોત મુજબ 2004-05 સુધીના અને 2005-06 પછીના આંકડા સરખાવી શકાય તેવા નથી.", "Std 1-7 up to 2012-13, Std 1-8 from 2013-14. The source says figures up to 2004-05 and from 2005-06 are not comparable."),
        points: [p(2001, "2001-02", 37.22, "SER2526", "S-71, st. 11.2"), p(2011, "2011-12", 7.56, "SER2526", "S-71, st. 11.2"), p(2016, "2016-17", 6.06, "SER2526", "S-71, st. 11.2"), p(2021, "2021-22", 2.8, "SER2526", "S-71, st. 11.2"), p(2023, "2023-24", 2.42, "SER2526", "S-71, st. 11.2")],
      },
      {
        id: "he-students",
        label: t("ઉચ્ચ શિક્ષણમાં વિદ્યાર્થીઓ", "Students in higher education"),
        unit: t("લાખ", "lakh"),
        dec: 2,
        points: [p(2011, "2011-12", 11.75, "SER1617", "Key Indicators"), p(2016, "2016-17", 14.58, "SER2122", "Key Indicators"), p(2021, "2021-22", 17.79, "SER2526", "S-70, st. 11.1"), p(2024, "2024-25", 19.57, "SER2526", "S-70, st. 11.1")],
      },
      {
        id: "hei",
        label: t("ઉચ્ચ શિક્ષણ સંસ્થાઓ", "Higher education institutions"),
        unit: t("સંસ્થાઓ", "institutions"),
        dec: 0,
        points: [p(2011, "2011-12", 1664, "SER1617", "Key Indicators"), p(2016, "2016-17", 2094, "SER2122", "Key Indicators"), p(2021, "2021-22", 3120, "SER2526", "S-70, st. 11.1"), p(2024, "2024-25", 3576, "SER2526", "S-70, st. 11.1")],
      },
      {
        id: "literacy",
        label: t("સાક્ષરતા દર (7+ વર્ષ)", "Literacy rate (age 7+)"),
        unit: t("% (વસ્તી ગણતરી)", "% (Census)"),
        dec: 1,
        points: [p(2001, "2001 (Census)", 69.14, "SER0607", "pdf p.17"), p(2011, "2011 (Census)", 78.0, "SER2526", "pdf p.45")],
      },
      {
        id: "ptr",
        label: t("પ્રાથમિક શાળામાં શિક્ષક દીઠ વિદ્યાર્થી", "Pupils per teacher in primary schools"),
        unit: t("વિદ્યાર્થી", "pupils"),
        dec: 0,
        lowerIsBetter: true,
        note: t("શિક્ષકો 2,07,787 (2001-02) થી 3,19,179 (2014-15). 2005-06માં વિદ્યાર્થીઓની ગણતરીનો વ્યાપ બદલાયો.", "Teachers rose from 2,07,787 (2001-02) to 3,19,179 (2014-15). Pupil counts changed coverage in 2005-06."),
        points: [p(2001, "2001-02", 40, "SER1112", "Key Indicators"), p(2011, "2011-12", 31, "SER1516", "Key Indicators"), p(2014, "2014-15", 29, "SER1516", "Key Indicators")],
      },
    ],
    schemes: [
      { name: t("નમો લક્ષ્મી યોજના", "Namo Lakshmi Yojana"), kind: K.state, since: same("2024-25"), who: t("ધોરણ 9 થી 12ની દીકરીઓ", "Girls in Std 9 to 12"), what: t("શાળામાં ટકી રહેવા ચાર વર્ષમાં સહાય", "Support over four years to stay in school"), reach: t("10.84 લાખ દીકરીઓને ₹765.13 કરોડ", "10.84 lakh girls received ₹765.13 crore"), asOf: "Jun – Nov 2025", src: "SER2526", ref: "pdf p.143, para 6.33", note: t("દીકરી દીઠ રકમ શિક્ષણ વિભાગના પાનેથી ચકાસવાની બાકી.", "Amount per girl still to confirm on the Education Department's page.") },
      { name: t("મુખ્યમંત્રી યુવા સ્વાવલંબન યોજના (MYSY)", "Mukhyamantri Yuva Swavalamban Yojana (MYSY)"), kind: K.state, who: t("ધોરણ 10 કે 12માં 80 પર્સેન્ટાઇલથી વધુ અને પરિવારની આવક ₹6 લાખ સુધી", "Students with 80 percentile+ in Std 10 or 12, family income up to ₹6 lakh"), what: t("ટ્યૂશન ફીના 50%, ₹2 લાખ સુધી", "50% of tuition fees, up to ₹2 lakh"), reach: t("92,034 વિદ્યાર્થીઓ, ₹387.03 કરોડ", "92,034 students, ₹387.03 crore"), asOf: "2025-26", src: "SER2526", ref: "pdf p.144, para 6.37" },
      { name: t("મુખ્યમંત્રી પૌષ્ટિક અલ્પાહાર યોજના", "Chief Minister Paushtik Alpahar Yojana"), kind: K.state, since: t("11 ડિસેમ્બર 2024", "11 Dec 2024"), who: t("સરકારી અને અનુદાનિત શાળાઓમાં બાલવાટિકાથી ધોરણ 8", "Children from Balvatika to Std 8 in government and aided schools"), what: t("દરેક શાળા દિવસે પૌષ્ટિક નાસ્તો", "A nutritious breakfast every school day"), reach: t("₹224.35 કરોડ ખર્ચ", "₹224.35 crore spent"), asOf: "2024-25", src: "SER2526", ref: "pdf p.146, para 6.51" },
      { name: t("મુખ્યમંત્રી શિષ્યવૃત્તિ યોજના", "Chief Minister Scholarship Scheme"), kind: K.state, since: same("2014-15"), who: t("સાત શ્રેણીના જરૂરિયાતમંદ વિદ્યાર્થીઓ, પરિવારની આવક ₹4.50 લાખથી ઓછી", "Needy students in seven categories, family income under ₹4.50 lakh"), what: t("ડિપ્લોમા અને ડિગ્રી અભ્યાસ માટે આર્થિક સહાય", "Financial help for diploma and degree courses"), reach: t("3,395 વિદ્યાર્થીઓ, ₹39.67 કરોડ", "3,395 students, ₹39.67 crore"), asOf: "2024-25", src: "SER2526", ref: "pdf p.144, paras 6.38, 6.39" },
    ],
  },
  {
    slug: "health",
    color: "#a8324a",
    intro: t("માતા અને બાળકની સલામતી, હોસ્પિટલ સુધી પહોંચ અને મફત સારવાર.", "Safer births, care closer to home and free hospital treatment."),
    headline: { figure: same("60 → 20"), unit: t("શિશુ મૃત્યુ દર 1,000 જીવિત જન્મે", "infant deaths per 1,000 live births"), label: t("2001 થી 2023, સેમ્પલ રજિસ્ટ્રેશન સિસ્ટમ", "2001 to 2023, Sample Registration System"), sources: [{ src: "SER2526", ref: "S-78, st. 12.1 (SRS)" }] },
    indicators: [
      counter("imr"),
      {
        id: "mmr",
        label: t("માતા મૃત્યુ દર", "Maternal deaths"),
        unit: t("દર 1,00,000 જીવિત જન્મે", "per 1,00,000 live births"),
        dec: 0,
        lowerIsBetter: true,
        note: t("ત્રણ વર્ષના SRS ગાળા. 2019-21માં 53, 2020-22માં 55: દર વખતે ઘટાડો નથી.", "Three-year SRS periods. 53 in 2019-21, then 55 in 2020-22: not a fall every period."),
        points: [p(2002, "2001-03", 172, "RBIHSIS5", "Table 5"), p(2011, "2010-12", 122, "RBIHSIS5", "Table 5"), p(2016, "2015-17", 87, "RBIHSIS5", "Table 5"), p(2021, "2020-22", 55, "RBIHSIS5", "Table 5"), p(2022, "2021-23", 51, "RBIHSIS5", "Table 5")],
      },
      {
        id: "institutional",
        label: t("હોસ્પિટલ કે આરોગ્ય કેન્દ્રમાં પ્રસૂતિ", "Births in a hospital or health centre"),
        unit: t("% પ્રસૂતિ", "% of births"),
        dec: 1,
        note: t("2003-04 સૌથી જૂનું આપેલું વર્ષ છે.", "2003-04 is the earliest year given."),
        points: [p(2003, "2003-04", 55.9, "SER2122", "overview"), p(2016, "2016-17", 98.9, "SER1718", "pdf p.25"), p(2020, "2020-21", 99.6, "SER2122", "overview")],
      },
      counter("phc"),
      {
        id: "chc",
        label: t("સામૂહિક આરોગ્ય કેન્દ્રો", "Community health centres"),
        unit: t("કેન્દ્રો", "centres"),
        dec: 0,
        points: [p(2001, "2000-01", 244, "SER2526", "S-79, st. 12.2"), p(2011, "2010-11", 305, "SER2526", "S-79, st. 12.2"), p(2016, "2015-16", 331, "SER2526", "S-79, st. 12.2"), p(2021, "2021-22", 348, "SER2526", "S-79, st. 12.2"), p(2024, "2024-25", 353, "SER2526", "S-79, st. 12.2")],
      },
    ],
    schemes: [
      { name: t("PMJAY-મા (આયુષ્માન ભારત અને મા યોજના)", "PMJAY-MA (Ayushman Bharat with the state's MA scheme)"), kind: K.centralState, since: t("મા યોજના 4 સપ્ટેમ્બર 2012; PMJAY સાથે 5 ઑગસ્ટ 2021", "MA from 4 Sep 2012; joined with PMJAY on 5 Aug 2021"), who: t("પાત્ર પરિવારો", "Eligible families"), what: t("2,087 હોસ્પિટલોમાં વર્ષે ₹10 લાખ સુધી મફત સારવાર", "Free hospital care up to ₹10 lakh a year at 2,087 hospitals"), reach: t("2.96 કરોડ આયુષ્માન કાર્ડ; 2024-25માં 13.72 લાખ દાવા (₹3,795.85 કરોડ)", "2.96 crore Ayushman cards; 13.72 lakh claims (₹3,795.85 crore) in 2024-25"), asOf: "20 Nov 2025", src: "SER2526", ref: "pdf pp.156-157, para 6.91" },
      { name: t("નમો શ્રી યોજના", "Namo Shree Yojana"), kind: K.state, since: t("1 એપ્રિલ 2024", "1 Apr 2024"), who: t("સગર્ભા મહિલાઓ અને નવી માતાઓ", "Pregnant women and new mothers"), what: t("PMMVY અને JSY ઉપરાંત હપ્તામાં ₹12,000, સીધા ખાતામાં", "₹12,000 in instalments to the bank, on top of PMMVY and JSY"), reach: t("32,017 લાભાર્થી, ₹216.17 કરોડ", "32,017 beneficiaries, ₹216.17 crore"), asOf: "2025-26 to Oct 2025", src: "SER2526", ref: "pdf p.156, para 6.90" },
      { name: t("ખિલખિલાટ વાન", "Khilkhilat drop-back vans"), kind: K.state, who: t("સરકારી હોસ્પિટલમાં પ્રસૂતિ પછી માતા અને નવજાત", "Mothers and newborns after delivery in government hospitals"), what: t("ઘર સુધી મફત મુસાફરી", "A free ride home"), reach: t("270.35 લાખ માતા અને બાળકો ઘરે પહોંચ્યાં; 434 વાન", "270.35 lakh mothers and children taken home; 434 vans"), asOf: "Sep 2025", src: "SER2526", ref: "pdf p.152, para 6.78" },
    ],
  },
  {
    slug: "women-children",
    color: "#9b3d6b",
    intro: t("દીકરીનું ભણતર, માતાનું પોષણ અને મહિલાઓને આર્થિક સહારો.", "Girls' education, mothers' nutrition and support for women."),
    headline: { figure: same("3.31"), unit: t("લાખ દીકરીઓ નોંધાઈ", "lakh girls registered"), label: t("વહાલી દીકરી યોજના, 2 ઑગસ્ટ 2018 પછી જન્મેલી દીકરીઓ", "Vahali Dikari Yojana, daughters born from 2 Aug 2018"), sources: [{ src: "SER2526", ref: "pdf p.165, para 6.116" }] },
    indicators: [
      {
        id: "csr",
        label: t("બાળ જાતિ પ્રમાણ (0-6 વર્ષ, 1,000 છોકરા દીઠ છોકરીઓ)", "Child sex ratio (girls per 1,000 boys, age 0-6)"),
        unit: t("વસ્તી ગણતરી", "Census"),
        dec: 0,
        note: t("ફક્ત વસ્તી ગણતરીના આંકડા; પછીની સત્તાવાર ગણતરી નથી.", "Census figures only; no later official count."),
        points: [p(2001, "2001 (Census)", 883, "SER0607", "S-8, st. 1.2"), p(2011, "2011 (Census)", 890, "SER2526", "S-5, st. 1.2")],
      },
    ],
    schemes: [
      { name: t("વહાલી દીકરી યોજના", "Vahali Dikari Yojana"), kind: K.state, since: t("2 ઑગસ્ટ 2018 પછી જન્મેલી દીકરીઓ", "Daughters born on or after 2 Aug 2018"), who: t("દંપતીનાં પ્રથમ ત્રણ સંતાનોમાંની દીકરીઓ, આવક ₹2 લાખ સુધી", "Girls among a couple's first three children, couple income up to ₹2 lakh"), what: t("ધોરણ 1માં ₹4,000, ધોરણ 9માં ₹6,000, 18 વર્ષે ₹1 લાખ", "₹4,000 at Std 1, ₹6,000 at Std 9, ₹1 lakh at age 18"), reach: t("લગભગ 3.31 લાખ દીકરીઓ નોંધાઈ", "About 3.31 lakh girls registered"), asOf: "Nov 2025", src: "SER2526", ref: "pdf p.165, para 6.116" },
      { name: t("ગંગા સ્વરૂપા માસિક સહાય", "Ganga Swaroopa monthly aid"), kind: K.state, since: t("1979 થી ચાલુ", "Running since 1979"), who: t("18 વર્ષથી વધુ ઉંમરની વિધવા, પરિવારની આવક ગ્રામ્ય ₹1.20 લાખ, શહેરી ₹1.50 લાખ સુધી", "Widows over 18, family income up to ₹1.20 lakh rural, ₹1.50 lakh urban"), what: t("આજીવન મહિને ₹1,250, સીધા ખાતામાં", "₹1,250 a month for life, paid to the bank"), reach: t("17.24 લાખ મહિલાઓ, ₹2,146.32 કરોડ", "17.24 lakh women, ₹2,146.32 crore"), asOf: "2025-26 to Dec 2025", src: "SER2526", ref: "pdf p.164, para 6.112" },
      { name: t("મુખ્યમંત્રી માતૃશક્તિ યોજના", "Mukhyamantri Matrushakti Yojana"), kind: K.state, who: t("આંગણવાડીમાં નોંધાયેલી સગર્ભા અને ધાત્રી મહિલાઓ", "Pregnant and nursing women registered at anganwadis"), what: t("બાળક બે વર્ષનું થાય ત્યાં સુધી દર મહિને 1 કિલો ચણા, 1 કિલો તુવેર દાળ, 1 લિટર તેલ", "Each month until the child turns two: 1 kg chana, 1 kg tur dal, 1 litre oil"), reach: t("5.08 લાખ મહિલાઓ", "5.08 lakh women"), asOf: "2024-25", src: "SER2526", ref: "pdf p.161, para 6.102" },
      { name: t("પૂર્ણા યોજના", "Purna Yojana"), kind: K.state, since: t("એપ્રિલ 2018", "Apr 2018"), who: t("15 થી 18 વર્ષની કિશોરીઓ", "Girls aged 15 to 18"), what: t("પૂર્ણા દિવસે આંગણવાડીમાં પોષણ પેકેટ અને સેવાઓ", "Nutrition packets and services at anganwadis on Purna Day"), src: "SER2526", ref: "pdf p.161, para 6.103" },
    ],
  },
  {
    slug: "tribal",
    color: "#7a5a1f",
    intro: t("પૂર્વ પટ્ટાના આદિજાતિ વિસ્તારોમાં શિક્ષણ, પાણી, આરોગ્ય અને રોજગાર.", "Education, water, health and jobs in Gujarat's tribal belt."),
    headline: { figure: same("₹20,437.52"), unit: t("કરોડ ખર્ચ", "crore spent"), label: t("વનબંધુ કલ્યાણ યોજના, 2024-25 (બધા વિભાગોનો મળીને)", "Vanbandhu Kalyan Yojana, 2024-25 (across all departments)"), sources: [{ src: "SER2526", ref: "pdf p.181, para 6.158" }] },
    indicators: [
      {
        id: "tribal-tap",
        label: t("નળ જોડાણ ધરાવતા આદિજાતિ પરિવારો", "Tribal households with a tap connection"),
        unit: t("% પરિવારો", "% of households"),
        dec: 1,
        noCompare: true,
        note: t("2001નો આંકડો રાજ્યનો છે; તેની ગણતરીની રીત જણાવેલ નથી. ઑક્ટોબર 2021: 21.64 લાખમાંથી 13.39 લાખ પરિવારો.", "The 2001 figure is the state's own; how it was counted is not stated. Oct 2021: 13.39 lakh of 21.64 lakh families."),
        points: [p(2001, "2001", 4, "SER2122", "pdf p.138, para 6.134"), p(2021, "Oct 2021", 61.91, "SER2122", "pdf p.138, para 6.134")],
      },
    ],
    schemes: [
      { name: t("વનબંધુ કલ્યાણ યોજના (આદિજાતિ વિસ્તાર પેટા યોજના)", "Vanbandhu Kalyan Yojana (Tribal Area Sub-Plan)"), kind: K.state, since: same("2007-08"), who: t("અનુસૂચિત જનજાતિ પરિવારો અને આદિજાતિ વિસ્તારો", "Scheduled Tribe families and tribal areas"), what: t("દસ મુદ્દાનો કાર્યક્રમ: રોજગાર, શિક્ષણ, આરોગ્ય, ઘર, પાણી, સિંચાઈ, રસ્તા અને વધુ", "A ten-point programme: jobs, education, health, housing, water, irrigation, roads and more"), reach: t("₹22,026 કરોડમાંથી ₹20,437.52 કરોડ ખર્ચ (2024-25)", "₹20,437.52 crore spent of ₹22,026 crore (2024-25)"), asOf: "2024-25", src: "SER2526", ref: "pdf p.181, para 6.158", note: t("ખર્ચ બધા વિભાગોનો મળીને છે.", "Spending is across all departments.") },
      { name: t("એકલવ્ય મોડેલ નિવાસી શાળાઓ અને કન્યા સાક્ષરતા નિવાસી શાળાઓ", "Eklavya Model Residential Schools and Girls Literacy Residential Schools"), kind: K.centralState, who: t("અનુસૂચિત જનજાતિના વિદ્યાર્થીઓ", "Scheduled Tribe students"), what: t("મફત નિવાસી શિક્ષણ", "Free residential schooling"), reach: t("EMRSમાં 14,656; કન્યા સાક્ષરતા નિવાસી શાળાઓમાં 15,716; મોડેલ શાળાઓમાં 5,093 વિદ્યાર્થીઓ", "14,656 in EMRS; 15,716 in girls' literacy residential schools; 5,093 in model schools"), asOf: "Oct 2025", src: "SER2526", ref: "pdf p.182" },
    ],
  },
  {
    slug: "social-justice",
    color: "#3d4f7a",
    intro: t("અનુસૂચિત જાતિના પરિવારો માટે શિક્ષણ અને પ્રસંગે સહાય.", "Education and life-event support for Scheduled Caste families."),
    indicators: [],
    schemes: [
      { name: t("સરસ્વતી સાધના યોજના", "Sarasvati Sadhana Yojana"), kind: K.state, who: t("ધોરણ 9ની અનુસૂચિત જાતિની દીકરીઓ, વાલીની આવક ₹6 લાખ સુધી", "Scheduled Caste girls in Std 9, guardian income up to ₹6 lakh"), what: t("મફત સાઇકલ", "A free bicycle"), reach: t("₹13.51 કરોડ ખર્ચ", "₹13.51 crore spent"), asOf: "2024-25", src: "SER2526", ref: "pdf p.184, para 6.165" },
      { name: t("કુંવરબાઈનું મામેરું યોજના", "Kunwarbainu Mameru Yojana"), kind: K.state, since: t("1991 થી ચાલુ", "Running since 1991"), who: t("અનુસૂચિત જાતિના પરિવારો, આવક ₹6 લાખ સુધી", "Scheduled Caste families, income up to ₹6 lakh"), what: t("દીકરીના લગ્ન વખતે ₹12,000, બે દીકરી સુધી", "₹12,000 at a daughter's marriage, for up to two daughters"), src: "SER2526", ref: "pdf p.184, para 6.164" },
      { name: t("માઈ રમાબાઈ આંબેડકર સાત ફેરા સમૂહ લગ્ન યોજના", "Mai Ramabai Ambedkar Sat Fera Samuh Lagna Yojana"), kind: K.state, who: t("10 કે વધુ યુગલોના સમૂહ લગ્નમાં અનુસૂચિત જાતિનાં યુગલો", "Scheduled Caste couples marrying in group weddings of 10 or more"), what: t("યુગલો અને આયોજકોને સહાય", "Assistance to couples and organisers"), reach: t("845 લાભાર્થી", "845 beneficiaries"), asOf: "2024-25", src: "SER2526", ref: "pdf p.183, para 6.163" },
    ],
  },
  {
    slug: "science-technology",
    color: "#2a6b6b",
    intro: t("ગામડાં સુધી ઇન્ટરનેટ અને સરકારી સેવાઓ ઓનલાઇન.", "Internet to the villages and government services online."),
    headline: { figure: same("8,029"), unit: t("ગ્રામ પંચાયતો ફાઇબરથી જોડાઈ", "gram panchayats on optical fibre"), label: t("ભારતનેટ તબક્કો 2, ગુજરાત ફાઇબર ગ્રીડ નેટવર્ક દ્વારા (22 જિલ્લા, 35,000+ કિમી)", "BharatNet Phase 2 through Gujarat Fibre Grid Network (22 districts, 35,000+ km)"), sources: [{ src: "SER2526", ref: "pdf p.196, para 7.4" }] },
    indicators: [],
    schemes: [
      { name: t("ભારતનેટ તબક્કો 2 (ગુજરાત ફાઇબર ગ્રીડ નેટવર્ક)", "BharatNet Phase 2 (Gujarat Fibre Grid Network)"), kind: t("કેન્દ્રનો પ્રોજેક્ટ, રાજ્યની કંપની દ્વારા", "Central project, run by a state company"), who: t("ગ્રામ પંચાયતો", "Gram panchayats"), what: t("ગામડાં સુધી ઑપ્ટિકલ ફાઇબર બ્રોડબેન્ડ", "Optical fibre broadband to villages"), reach: t("22 જિલ્લાની 8,029 ગ્રામ પંચાયતો, 35,000+ કિમી ફાઇબર", "8,029 gram panchayats in 22 districts, 35,000+ km of fibre"), asOf: "2025-26", src: "SER2526", ref: "pdf p.196, para 7.4" },
      { name: t("ડિજિટલ સેવા સેતુ", "Digital Seva Setu"), kind: K.state, who: t("ગામડાંના નાગરિકો", "Village citizens"), what: t("ગ્રામ પંચાયતમાંથી જ સરકારી સેવાઓ", "Government services at the gram panchayat"), reach: t("1.6 કરોડથી વધુ નાગરિકોને સેવા", "1.6 crore+ citizens served"), asOf: "2025-26", src: "SER2526", ref: "pdf p.196, para 7.5" },
    ],
  },
  {
    slug: "climate-environment",
    color: "#2f6b3a",
    intro: t("મેન્ગ્રોવ, જંગલ અને સ્વચ્છ હવા: આબોહવા માટે ગુજરાતનાં પગલાં.", "Mangroves, forests and cleaner air: Gujarat's climate action."),
    headline: { figure: same("+253"), unit: t("ચોરસ કિમી મેન્ગ્રોવ", "sq km of mangroves"), label: t("2001 થી 2023 વચ્ચે મેન્ગ્રોવ વિસ્તારમાં વધારો (ભારતીય વન સર્વે)", "Growth in mangrove cover, 2001 to 2023 (Forest Survey of India)"), sources: [{ src: "PIB2100252", ref: "Rajya Sabha Q379" }], note: t("2021ની સરખામણીએ 2023માં 36.39 ચોરસ કિમી ઘટાડો નોંધાયો હતો.", "The 2023 survey also showed a fall of 36.39 sq km compared with 2021.") },
    indicators: [
      {
        id: "mangrove",
        label: t("મેન્ગ્રોવ વિસ્તાર", "Mangrove cover"),
        unit: t("ચોરસ કિમી", "sq km"),
        dec: 0,
        note: t("2001 થી 253.06 ચોરસ કિમી વધ્યો; 2021ની સરખામણીએ 36.39 ચોરસ કિમી ઓછો.", "Up 253.06 sq km since 2001; 36.39 sq km lower than in 2021."),
        points: [p(2023, "ISFR 2023", 1164, "SER2526", "pdf p.36")],
      },
      {
        id: "forest",
        label: t("જંગલ વિસ્તાર", "Forest cover"),
        unit: t("ચોરસ કિમી", "sq km"),
        dec: 0,
        note: t("ભૌગોલિક વિસ્તારના 7.65%; વૃક્ષાચ્છાદિત વિસ્તાર સાથે 21,649 ચોરસ કિમી (11.03%).", "7.65% of the state's area; 21,649 sq km (11.03%) with tree cover."),
        points: [p(2023, "ISFR 2023", 15017, "SER2526", "pdf p.36")],
      },
    ],
    schemes: [
      { name: t("કરુણા અભિયાન", "Karuna Abhiyan"), kind: K.state, who: t("ઉત્તરાયણમાં પતંગની દોરીથી ઘાયલ પક્ષીઓ", "Birds injured by kite strings at Uttarayan"), what: t("10 થી 20 જાન્યુઆરી દરમિયાન બચાવ અને સારવાર", "Rescue and treatment, 10 to 20 January"), reach: t("1,29,331 પક્ષીઓની સારવાર (કુલ)", "1,29,331 birds treated (cumulative)"), asOf: "2025-26", src: "SER2526", ref: "pdf p.83, para 3.72" },
    ],
  },
  {
    slug: "tourism",
    color: "#c06a14",
    intro: t("વિભાગ તરીકે પ્રવાસન: મુલાકાતીઓની સંખ્યા અને વિકાસનાં કામો.", "Tourism as a department: visitor numbers and development works."),
    headline: { figure: same("1,941.94"), unit: t("લાખ પ્રવાસી મુલાકાતો", "lakh tourist visits"), label: t("2024-25, દેશ અને વિદેશના પ્રવાસીઓ (અતિથ્યમ ડેશબોર્ડ)", "2024-25, domestic and foreign (Atithyam dashboard)"), sources: [{ src: "SER2526", ref: "pdf p.218" }], note: t("ગણતરીની રીત બદલાઈ છે, તેથી પહેલાંનાં વર્ષો સાથે ગણું ન સરખાવો.", "The counting method changed, so do not compare it with earlier years as a multiple.") },
    indicators: [],
    schemes: [],
  },
];

export function getDepartment(slug: string): Department | undefined {
  return DEPARTMENTS.find((d) => d.slug === slug);
}
