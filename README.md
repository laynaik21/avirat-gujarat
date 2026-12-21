# અવિરત ગુજરાત · Avirat Gujarat

The website on Gujarat's growth, governance and policy — every claim with its source. Gujarati first, with a full English version.

**What's in this first build**

- Home page: hero, key numbers, the 4 pillars, a section per pillar, the interactive district map, heritage, stories, proof, pledge.
- 4 pillar pages (`/gu/pillars/growth`, `welfare`, `future`, `governance`) with sectors, then-and-now bars, schemes and a district picker.
- District pages for all 33 districts (`/gu/districts/kutch` is the fully written example; the others use the same template with placeholders).
- Games (`/gu/play`): **અંદાજ લગાવો** (guess the number) and **જિલ્લો ઓળખો** (drag highlights onto the right district).
- Pledge (`/gu/pledge`) with mobile OTP, email, district and taluka, and a shareable certificate.
- Play first, register only to share: a 30-second OTP sign-up appears only when someone wants their result card with their name.

Built with Next.js (App Router) and plain CSS. Setup, environment variables, the Google Sheet script and where to edit content: see [docs/SETUP.md](docs/SETUP.md).
