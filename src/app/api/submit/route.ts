import { checkPhoneToken, isIndianMobile } from "@/lib/otp";
import { saveSubmission, type Submission } from "@/lib/store";
import { getDistrict } from "@/content/districts";

const TYPES = new Set(["register", "pledge", "guess", "match", "budget", "bingo", "passport", "thennow", "order"]);
const clean = (v: unknown, max = 120) => String(v ?? "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, max);

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const phone = clean(body.phone, 10);
  if (!TYPES.has(body.type) || !isIndianMobile(phone) || !checkPhoneToken(phone, String(body.token ?? ""))) {
    return Response.json({ ok: false, error: "not_verified" }, { status: 401 });
  }
  const name = clean(body.name, 80);
  const district = clean(body.district, 40);
  if (!name || !getDistrict(district)) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }
  const email = clean(body.email, 120);
  if (body.type === "pledge" && (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || body.consent !== true)) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }
  const submission: Submission = {
    type: body.type,
    name,
    phone,
    email: email || undefined,
    district,
    taluka: clean(body.taluka, 60) || undefined,
    age: ["under-18", "18-25", "26-40", "41-60", "60+"].includes(body.age) ? body.age : undefined,
    consent: body.consent === true,
    lang: clean(body.lang, 2),
    ref: clean(body.ref, 40) || undefined,
    data: typeof body.data === "object" && body.data && JSON.stringify(body.data).length <= 2000 ? body.data : undefined,
  };
  try {
    const r = await saveSubmission(submission);
    return Response.json({ ok: true, stored: r.stored });
  } catch {
    return Response.json({ ok: false, error: "store_failed" }, { status: 502 });
  }
}
