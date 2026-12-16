import { gstSlabs, type Room } from "@/data/hotel";

export function nightsBetween(checkIn: string, checkOut: string): number {
  const a = Date.parse(checkIn + "T00:00:00Z");
  const b = Date.parse(checkOut + "T00:00:00Z");
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.round((b - a) / 86_400_000);
}

export function gstRate(perNight: number): number {
  return gstSlabs.find((s) => perNight <= s.upTo)?.rate ?? 0.18;
}

export type Estimate = { nights: number; base: number; gst: number; total: number; rate: number };

export function estimate(room: Pick<Room, "price">, nights: number, rooms: number): Estimate {
  const base = room.price * Math.max(nights, 0) * Math.max(rooms, 0);
  const rate = gstRate(room.price);
  const gst = Math.round(base * rate);
  return { nights, base, gst, total: base + gst, rate };
}

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Today's date (YYYY-MM-DD) in India time. */
export function todayIST(offsetDays = 0): string {
  const d = new Date(Date.now() + offsetDays * 86_400_000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(d);
}

export function fmtDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
