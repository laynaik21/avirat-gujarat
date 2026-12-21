import { checkCode, isIndianMobile, phoneToken } from "@/lib/otp";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const phone = String(body.phone ?? "");
  const code = String(body.code ?? "").trim();
  const challenge = String(body.challenge ?? "");
  if (!isIndianMobile(phone) || !/^\d{6}$/.test(code) || !checkCode(phone, code, challenge)) {
    return Response.json({ ok: false, error: "wrong_code" }, { status: 400 });
  }
  return Response.json({ ok: true, token: phoneToken(phone) });
}
