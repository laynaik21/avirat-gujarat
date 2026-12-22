import { HEADS } from "@/content/budget";
import { getDistrict } from "@/content/districts";
import { saveSubmission } from "@/lib/store";

/**
 * Saves one play of તમે નાણામંત્રી without sign-in, for "the people's budget".
 * No name or number is taken. Signed-in shares go through /api/submit as type "budget".
 */
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 60_000);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > 10;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) return Response.json({ ok: false, error: "slow_down" }, { status: 429 });
  const body = await request.json().catch(() => ({}));
  const raw = body?.shares ?? {};
  const shares: Record<string, number> = {};
  for (const h of HEADS) {
    const v = raw[h.id];
    if (!Number.isInteger(v) || v < 0 || v > 100) return Response.json({ ok: false, error: "bad_shares" }, { status: 400 });
    shares[h.id] = v;
  }
  if (Object.values(shares).reduce((a, b) => a + b, 0) !== 100) return Response.json({ ok: false, error: "bad_shares" }, { status: 400 });
  const district = typeof body.district === "string" && getDistrict(body.district) ? body.district : "";
  const score = Number.isInteger(body.score) && body.score >= 0 && body.score <= 100 ? body.score : undefined;
  try {
    const r = await saveSubmission({
      type: "budget-guest", name: "", phone: "", district, lang: body.lang === "en" ? "en" : "gu",
      data: { score, shares },
    });
    return Response.json({ ok: true, stored: r.stored });
  } catch {
    return Response.json({ ok: false, error: "store_failed" }, { status: 502 });
  }
}
