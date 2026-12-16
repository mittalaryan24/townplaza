import crypto from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE = "tp_admin";
const secret = () => process.env.SESSION_SECRET ?? "";
const sign = (v: string) => crypto.createHmac("sha256", secret()).update(v).digest("hex");

export const adminEnabled = () => Boolean(process.env.ADMIN_PASSWORD && secret());

export function checkPassword(input: string): boolean {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return false;
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(pw).digest();
  return crypto.timingSafeEqual(a, b);
}

export function makeToken(): string {
  const exp = String(Date.now() + 1000 * 60 * 60 * 12);
  return `${exp}.${sign(exp)}`;
}

export function verifyToken(token?: string): boolean {
  if (!token || !adminEnabled()) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const expected = sign(exp);
  return sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}

export async function isAdmin(): Promise<boolean> {
  return verifyToken((await cookies()).get(COOKIE)?.value);
}
