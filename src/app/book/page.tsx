import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = { title: "Reserve", description: "Send a reservation request to Hotel Town Plaza. Pay at the hotel.", alternates: { canonical: "/book" } };

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Book({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  return (
    <div className="container-x py-16 md:py-24">
      <div className="max-w-2xl mb-16">
        <p className="eyebrow rise">Reservations</p>
        <h1 className="display text-6xl sm:text-7xl mt-4 rise" style={{ animationDelay: ".1s" }}>Reserve your <em className="text-gold-deep">stay.</em></h1>
        <p className="lede mt-5 rise" style={{ animationDelay: ".2s" }}>Three short steps. We confirm by call or WhatsApp — and you pay only when you arrive.</p>
      </div>
      <BookingForm defaults={{ room: one(sp.room), checkIn: one(sp.checkIn), checkOut: one(sp.checkOut), adults: one(sp.adults), rooms: one(sp.rooms) }} />
    </div>
  );
}
