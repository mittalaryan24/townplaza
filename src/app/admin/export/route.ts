import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { listBookings } from "@/lib/db";

export const dynamic = "force-dynamic";

const esc = (v: unknown) => {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@]/.test(s)) s = "'" + s; // neutralise spreadsheet formulas
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET() {
  if (!(await isAdmin())) return new NextResponse("Unauthorized", { status: 401 });
  const rows = listBookings();
  const head = ["ref", "type", "status", "name", "phone", "email", "room", "check_in", "check_out", "adults", "children", "rooms", "occasion", "message", "est_total", "created_at"];
  const csv = [head.join(",")]
    .concat(rows.map((r) => [r.ref, r.type, r.status, r.name, r.phone, r.email, r.room_slug, r.check_in, r.check_out, r.adults, r.children, r.rooms, r.occasion, r.message, r.est_total, r.created_at].map(esc).join(",")))
    .join("\n");
  return new NextResponse(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="bookings.csv"' } });
}
