import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validate";
import { insertBooking } from "@/lib/db";
import { estimate, nightsBetween, fmtDate } from "@/lib/pricing";
import { getRoom, hotel } from "@/data/hotel";
import { notify } from "@/lib/mail";
import { clientIp, rateLimited } from "@/lib/ratelimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (rateLimited("b:" + clientIp(req))) {
    return NextResponse.json({ error: "Too many requests. Please call us to book." }, { status: 429 });
  }
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = bookingSchema.safeParse(json);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const i of parsed.error.issues) fields[String(i.path[0] ?? "form")] ??= i.message;
    return NextResponse.json({ error: "Please fix the highlighted fields", fields }, { status: 422 });
  }
  const v = parsed.data;
  // Honeypot: pretend success, store nothing.
  if (v.website) return NextResponse.json({ ref: "TP000000-XXXXX" });

  const room = getRoom(v.roomSlug)!;
  const est = estimate(room, nightsBetween(v.checkIn, v.checkOut), v.rooms);
  const ref = insertBooking({
    type: "booking",
    name: v.name,
    phone: v.phone,
    email: v.email,
    room_slug: v.roomSlug,
    check_in: v.checkIn,
    check_out: v.checkOut,
    adults: v.adults,
    children: v.children,
    rooms: v.rooms,
    occasion: v.occasion,
    message: v.message,
    est_total: est.total,
  });

  void notify(
    `New booking request ${ref} — ${v.name}`,
    [
      `Ref: ${ref}`,
      `Guest: ${v.name} (+91 ${v.phone})${v.email ? " / " + v.email : ""}`,
      `Room: ${room.name} x ${v.rooms}`,
      `Stay: ${fmtDate(v.checkIn)} → ${fmtDate(v.checkOut)} (${est.nights} night${est.nights > 1 ? "s" : ""})`,
      `Guests: ${v.adults} adults, ${v.children} children`,
      v.occasion ? `Occasion: ${v.occasion}` : "",
      v.message ? `Note: ${v.message}` : "",
      `Estimate incl. GST: Rs ${est.total}`,
      `Hotel: ${hotel.name}`,
    ]
      .filter(Boolean)
      .join("\n"),
  );
  return NextResponse.json({ ref });
}
