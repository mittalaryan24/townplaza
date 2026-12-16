import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validate";
import { insertBooking } from "@/lib/db";
import { notify } from "@/lib/mail";
import { clientIp, rateLimited } from "@/lib/ratelimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (rateLimited("e:" + clientIp(req))) {
    return NextResponse.json({ error: "Too many messages. Please call us." }, { status: 429 });
  }
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = enquirySchema.safeParse(json);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const i of parsed.error.issues) fields[String(i.path[0] ?? "form")] ??= i.message;
    return NextResponse.json({ error: "Please fix the highlighted fields", fields }, { status: 422 });
  }
  const v = parsed.data;
  if (v.website) return NextResponse.json({ ok: true });
  const ref = insertBooking({
    type: "enquiry", name: v.name, phone: v.phone, email: v.email, room_slug: null,
    check_in: null, check_out: null, adults: 1, children: 0, rooms: 1, occasion: null, message: v.message, est_total: null,
  });
  void notify(`New enquiry ${ref} — ${v.name}`, `${v.name} (+91 ${v.phone})${v.email ? " / " + v.email : ""}\n\n${v.message}`);
  return NextResponse.json({ ok: true, ref });
}
