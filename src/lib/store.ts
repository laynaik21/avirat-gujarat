/**
 * Where submissions go. Set SHEETS_WEBHOOK_URL to a Google Apps Script web app
 * (see docs/SETUP.md) and every pledge, registration and game result becomes a row in a Google Sheet.
 * Without it, submissions are only logged on the server.
 */
export type Submission = {
  type: "register" | "pledge" | "guess" | "match";
  name: string;
  phone: string;
  email?: string;
  district: string;
  taluka?: string;
  consent?: boolean;
  lang?: string;
  ref?: string;
  data?: Record<string, unknown>;
};

export async function saveSubmission(s: Submission) {
  const row = { ...s, at: new Date().toISOString() };
  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url) {
    console.log("[submission:not-stored]", JSON.stringify({ ...row, phone: `xxxxxx${s.phone.slice(-4)}` }));
    return { stored: false };
  }
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: process.env.SHEETS_WEBHOOK_SECRET || "", ...row }),
  });
  if (!res.ok) throw new Error(`Sheet webhook error ${res.status}`);
  return { stored: true };
}
