import { isIndianMobile, newChallenge, sendSms, smsEnabled } from "@/lib/otp";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const phone = String(body.phone ?? "").replace(/\D/g, "").slice(-10);
  if (!isIndianMobile(phone)) {
    return Response.json({ ok: false, error: "invalid_phone" }, { status: 400 });
  }
  const { code, challenge } = newChallenge(phone);
  try {
    await sendSms(phone, code);
  } catch {
    return Response.json({ ok: false, error: "sms_failed" }, { status: 502 });
  }
  return Response.json({ ok: true, challenge, demo: !smsEnabled, ...(smsEnabled ? {} : { demoCode: code }) });
}
