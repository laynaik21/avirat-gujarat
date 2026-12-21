# Avirat Gujarat website: setup and handover

## Run it

```bash
npm install
npm run dev        # http://localhost:3000  (redirects to /gu)
npm run build && npm start
```

Node 20 or newer.

## Deploy on Vercel

1. In Vercel, **Add New → Project**, import this GitHub repository.
2. Framework: Next.js (detected automatically). No build settings to change.
3. Add the environment variables below under **Settings → Environment Variables**.
4. The domain can be connected later under **Settings → Domains**.

## Environment variables

| Name | Needed for | Notes |
| --- | --- | --- |
| `OTP_SECRET` | Always in production | Any long random string. Signs OTP challenges and phone tokens. |
| `SHEETS_WEBHOOK_URL` | Saving pledges and players to a Google Sheet | The Apps Script web-app URL (see below). Without it, submissions are only logged. |
| `SHEETS_WEBHOOK_SECRET` | Optional | A shared secret the Apps Script checks. |
| `MSG91_AUTH_KEY`, `MSG91_TEMPLATE_ID` | Real SMS OTP | Without them the site runs in **demo mode**: the OTP is always `123456` and is shown on screen. **Do not launch publicly in demo mode.** |

Copy `.env.example` to `.env.local` for local work.

## Google Sheet for pledges and players

1. Create a Google Sheet, for example "Avirat Gujarat – registrations".
2. **Extensions → Apps Script**, paste the script below, and save.
3. **Deploy → New deployment → Web app**. Execute as: *Me*. Who has access: *Anyone*.
4. Copy the web-app URL into `SHEETS_WEBHOOK_URL` on Vercel.

```js
const SECRET = ""; // same as SHEETS_WEBHOOK_SECRET, or leave empty

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (SECRET && d.secret !== SECRET) return ContentService.createTextOutput("forbidden");
  const ss = SpreadsheetApp.getActive();
  const sheet = ss.getSheetByName(d.type) || ss.insertSheet(d.type);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["at", "name", "phone", "email", "district", "taluka", "consent", "lang", "ref", "data"]);
  }
  sheet.appendRow([d.at, d.name, d.phone, d.email || "", d.district, d.taluka || "", d.consent ? "yes" : "", d.lang || "", d.ref || "", d.data ? JSON.stringify(d.data) : ""]);
  return ContentService.createTextOutput("ok");
}
```

Each type gets its own tab: `pledge`, `register`, `guess`, `match`. The `district` column holds the district slug (for example `kutch`), so a pivot table by district and taluka shows where reach is strong.

## Privacy rules built in

- Play first, register later: games never ask for details until the player wants to share a result with their name.
- Phone numbers and emails are never shown on the site. Only district totals are meant to be public.
- Pledge requires an explicit consent tick. The privacy-policy link is a placeholder to replace.
- Under-18 players: add an age question and parental consent before collecting their data (DPDP Act).

## Where the content lives

| What | File |
| --- | --- |
| Interface text (both languages) | `src/lib/i18n.ts` |
| The 4 pillars, stats, sectors, schemes | `src/content/pillars.ts` |
| 33 districts, Kutch full page, highlights | `src/content/districts.ts` |
| Guess-the-number questions | `src/content/guess.ts` |
| Match-the-district cards | `src/content/match.ts` |
| District map outlines | `src/content/gujarat-map.json` (2011 census outlines, 33 districts; Vav-Tharad still to add) |
| Photos | `public/images` (Unsplash, credited in the footer) |

Text in `[square brackets]` is a placeholder still to be filled. Every figure without brackets comes from the 4-year booklet.

To give another district a full page like Kutch, add an entry to `districtDetails` in `src/content/districts.ts`.
