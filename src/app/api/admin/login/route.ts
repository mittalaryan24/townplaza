import { NextResponse } from "next/server";
import { COOKIE, adminEnabled, checkPassword, makeToken } from "@/lib/auth";
import { clientIp, rateLimited } from "@/lib/ratelimit";

export async function POST(req: Request) {
  const url = new URL("/admin", req.url);
  const back = new URL("/admin/login?error=1", req.url);
  if (!adminEnabled() || rateLimited("a:" + clientIp(req), 8, 10 * 60_000)) return NextResponse.redirect(back, 303);
  const form = await req.formData();
  if (!checkPassword(String(form.get("password") ?? ""))) return NextResponse.redirect(back, 303);
  const res = NextResponse.redirect(url, 303);
  res.cookies.set(COOKIE, makeToken(), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 12 });
  return res;
}
