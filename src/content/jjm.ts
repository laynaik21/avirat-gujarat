/**
 * Jal Jeevan Mission: rural homes with a tap connection, by district.
 * Source: JJM dashboard (ejalshakti.gov.in), Gujarat district table, read 22 Dec 2026.
 * homes = rural households (all now connected, 100%); from2019 = % connected in the portal's April 2019 baseline.
 * Vav-Tharad is still counted within Banaskantha on the portal.
 */
export const JJM_SOURCE = "Jal Jeevan Mission dashboard, ejalshakti.gov.in (Dec 2026)";
export const jjm: Record<string, { homes: number; from2019: number }> = {
  "ahmedabad": { homes: 364552, from2019: 89.4 },
  "amreli": { homes: 253485, from2019: 54.29 },
  "anand": { homes: 401409, from2019: 75.44 },
  "aravalli": { homes: 280643, from2019: 72.75 },
  "banaskantha": { homes: 629379, from2019: 78.81 },
  "bharuch": { homes: 336863, from2019: 73.72 },
  "bhavnagar": { homes: 254497, from2019: 84.65 },
  "botad": { homes: 99640, from2019: 89.42 },
  "chhota-udepur": { homes: 232985, from2019: 29.58 },
  "dahod": { homes: 320768, from2019: 32.43 },
  "dang": { homes: 47511, from2019: 77.39 },
  "devbhumi-dwarka": { homes: 115529, from2019: 77.24 },
  "gandhinagar": { homes: 284911, from2019: 100.0 },
  "gir-somnath": { homes: 172472, from2019: 49.76 },
  "jamnagar": { homes: 142084, from2019: 90.19 },
  "junagadh": { homes: 200119, from2019: 93.38 },
  "kutch": { homes: 392043, from2019: 92.69 },
  "kheda": { homes: 369324, from2019: 63.2 },
  "mehsana": { homes: 510503, from2019: 64.94 },
  "mahisagar": { homes: 221848, from2019: 55.45 },
  "morbi": { homes: 181725, from2019: 94.08 },
  "narmada": { homes: 150861, from2019: 68.73 },
  "navsari": { homes: 279766, from2019: 71.01 },
  "panchmahal": { homes: 356227, from2019: 44.69 },
  "patan": { homes: 284832, from2019: 92.18 },
  "porbandar": { homes: 63572, from2019: 89.31 },
  "rajkot": { homes: 323224, from2019: 91.65 },
  "sabarkantha": { homes: 345649, from2019: 80.21 },
  "surat": { homes: 383576, from2019: 76.08 },
  "surendranagar": { homes: 276504, from2019: 83.48 },
  "tapi": { homes: 239248, from2019: 41.89 },
  "vadodara": { homes: 295351, from2019: 65.44 },
  "valsad": { homes: 307439, from2019: 31.75 },
};
