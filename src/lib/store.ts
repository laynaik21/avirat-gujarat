import { getDistrict } from "@/content/districts";

/**
 * Where submissions go. Two options (see docs/SETUP.md):
 *
 * 1. Excel on OneDrive / SharePoint (preferred): set MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET,
 *    MS_DRIVE_ID and MS_ITEM_ID. Each submission becomes a row in a table of
 *    "Avirat Gujarat - Registrations.xlsx": tblPledges, tblPlayers or tblGames.
 * 2. Google Sheet: set SHEETS_WEBHOOK_URL to a Google Apps Script web app.
 *
 * With neither, submissions are only logged on the server.
 */
export type Submission = {
  type: "register" | "pledge" | "guess" | "match" | "budget" | "budget-guest" | "bingo" | "passport" | "thennow" | "order";
  name: string;
  phone: string;
  email?: string;
  district: string;
  taluka?: string;
  age?: string;
  consent?: boolean;
  lang?: string;
  ref?: string;
  data?: Record<string, unknown>;
};

const excelEnabled = () =>
  Boolean(process.env.MS_TENANT_ID && process.env.MS_CLIENT_ID && process.env.MS_CLIENT_SECRET && process.env.MS_DRIVE_ID && process.env.MS_ITEM_ID);

let cachedToken: { value: string; exp: number } | null = null;

async function graphToken() {
  if (cachedToken && Date.now() < cachedToken.exp) return cachedToken.value;
  const res = await fetch(`https://login.microsoftonline.com/${process.env.MS_TENANT_ID}/oauth2/v2.0/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.MS_CLIENT_ID as string,
      client_secret: process.env.MS_CLIENT_SECRET as string,
      scope: "https://graph.microsoft.com/.default",
      grant_type: "client_credentials",
    }),
  });
  if (!res.ok) throw new Error(`Microsoft sign-in failed ${res.status}`);
  const j = (await res.json()) as { access_token: string; expires_in: number };
  cachedToken = { value: j.access_token, exp: Date.now() + (j.expires_in - 120) * 1000 };
  return j.access_token;
}

/** Column order must match the tables in the workbook. */
function excelRow(s: Submission, at: string): { table: string; values: (string | number)[] } {
  const districtName = getDistrict(s.district)?.name.en ?? s.district;
  const taluka = s.taluka ?? "";
  const lang = s.lang ?? "";
  const ref = s.ref ?? "";
  if (s.type === "pledge") {
    return { table: "tblPledges", values: [at, s.name, s.phone, s.email ?? "", districtName, s.district, taluka, s.consent ? "Yes" : "No", lang, ref] };
  }
  if (s.type === "register") {
    return { table: "tblPlayers", values: [at, s.name, s.phone, districtName, s.district, taluka, lang, ref, s.age ?? ""] };
  }
  const score = typeof s.data?.score === "number" ? (s.data.score as number) : "";
  return { table: "tblGames", values: [at, s.type, s.name, s.phone, districtName, s.district, taluka, score, s.data ? JSON.stringify(s.data) : ""] };
}

async function saveToExcel(s: Submission, at: string) {
  const { table, values } = excelRow(s, at);
  const token = await graphToken();
  const url = `https://graph.microsoft.com/v1.0/drives/${process.env.MS_DRIVE_ID}/items/${process.env.MS_ITEM_ID}/workbook/tables/${table}/rows`;
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ values: [values] }),
  });
  if (!res.ok) throw new Error(`Excel write failed ${res.status}`);
}

async function saveToSheet(s: Submission, at: string) {
  const res = await fetch(process.env.SHEETS_WEBHOOK_URL as string, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: process.env.SHEETS_WEBHOOK_SECRET || "", ...s, at }),
  });
  if (!res.ok) throw new Error(`Sheet webhook error ${res.status}`);
}

export async function saveSubmission(s: Submission) {
  const at = new Date().toISOString();
  if (excelEnabled()) {
    await saveToExcel(s, at);
    return { stored: true };
  }
  if (process.env.SHEETS_WEBHOOK_URL) {
    await saveToSheet(s, at);
    return { stored: true };
  }
  console.log("[submission:not-stored]", JSON.stringify({ ...s, at, phone: s.phone ? `xxxxxx${s.phone.slice(-4)}` : "" }));
  return { stored: false };
}
