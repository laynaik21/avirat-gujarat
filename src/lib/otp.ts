import { createHmac, randomInt, timingSafeEqual } from "node:crypto";

/**
 * Stateless OTP: the server never stores codes. It hands the browser a signed challenge
 * (expiry + HMAC of phone, code and expiry) and checks the code against it on verify.
 *
 * Demo mode (no SMS provider configured): the code is always 123456 and is shown on screen.
 * To send real SMS, set MSG91_AUTH_KEY and MSG91_TEMPLATE_ID (see docs/SETUP.md).
 */

const SECRET = process.env.OTP_SECRET || "dev-only-secret-change-me";
const TTL_MS = 10 * 60 * 1000;

export const smsEnabled = Boolean(process.env.MSG91_AUTH_KEY && process.env.MSG91_TEMPLATE_ID);

const sign = (data: string) => createHmac("sha256", SECRET).update(data).digest("base64url");

export function isIndianMobile(phone: string) {
  return /^[6-9]\d{9}$/.test(phone);
}

export function newChallenge(phone: string) {
  const code = smsEnabled ? String(randomInt(100000, 1000000)) : "123456";
  const exp = Date.now() + TTL_MS;
  const challenge = `${exp}.${sign(`${phone}|${code}|${exp}`)}`;
  return { code, challenge };
}

export function checkCode(phone: string, code: string, challenge: string) {
  const [expStr, sig] = challenge.split(".");
  const exp = Number(expStr);
  if (!exp || Date.now() > exp || !sig) return false;
  const expected = Buffer.from(sign(`${phone}|${code}|${exp}`));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** Token proving a phone was verified; sent with every submission. */
export function phoneToken(phone: string) {
  return sign(`verified|${phone}`);
}

export function checkPhoneToken(phone: string, token: string) {
  const expected = Buffer.from(phoneToken(phone));
  const given = Buffer.from(token || "");
  return expected.length === given.length && timingSafeEqual(expected, given);
}

export async function sendSms(phone: string, code: string) {
  if (!smsEnabled) return;
  // MSG91 OTP API (v5). Adjust if your provider differs.
  const res = await fetch("https://control.msg91.com/api/v5/otp", {
    method: "POST",
    headers: { "Content-Type": "application/json", authkey: process.env.MSG91_AUTH_KEY as string },
    body: JSON.stringify({ template_id: process.env.MSG91_TEMPLATE_ID, mobile: `91${phone}`, otp: code }),
  });
  if (!res.ok) throw new Error(`SMS provider error ${res.status}`);
}
