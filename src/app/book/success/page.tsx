import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import Crown from "@/components/Crown";
import { getByRef } from "@/lib/db";
import { getRoom, hotel } from "@/data/hotel";
import { fmtDate, inr } from "@/lib/pricing";

export const metadata: Metadata = { title: "Request received", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Success({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const ref = (await searchParams).ref ?? "";
  const b = /^TP\d{6}-[A-Z0-9]{5}$/.test(ref) ? getByRef(ref) : undefined;
  const room = b?.room_slug ? getRoom(b.room_slug) : undefined;
  const msg = `Hi, I just sent a reservation request (Ref ${ref}) for ${room?.name ?? "a room"}${b?.check_in ? `, ${fmtDate(b.check_in)} to ${fmtDate(b.check_out!)}` : ""}. Please confirm.`;
  return (
    <section className="bg-ink text-ivory on-dark relative overflow-hidden grain min-h-[calc(100svh-5.25rem)]">
      {room && <div className="absolute inset-y-0 right-0 w-full md:w-1/3 opacity-25 md:opacity-60" aria-hidden><Image src={room.image} alt="" fill sizes="34vw" className="object-cover kb" /><div className="absolute inset-0 bg-gradient-to-r from-ink to-transparent" /></div>}
      <div className="relative container-x py-24 md:py-32 max-w-3xl md:mx-0 md:ml-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))]">
        <Crown className="!justify-start rise" />
        <p className="eyebrow mt-10 rise" style={{ animationDelay: ".1s" }}>Request received</p>
        <h1 className="display text-6xl sm:text-7xl mt-4 rise" style={{ animationDelay: ".2s" }}>Thank you{b ? `, ${b.name.split(" ")[0]}` : ""}. <em className="text-gold">We&apos;ll be in touch.</em></h1>
        <p className="lede mt-6 rise" style={{ animationDelay: ".3s" }}>Our team will confirm your room by call or WhatsApp shortly. No payment is needed now.</p>
        <div className="mt-12 border-t border-white/10 rise" style={{ animationDelay: ".4s" }}>
          <div className="flex justify-between border-b border-white/10 py-4"><span className="caps text-ivory/50">Reference</span><span className="tracking-[0.2em] font-semibold text-gold">{ref || "—"}</span></div>
          {b && room && <>
            <div className="flex justify-between border-b border-white/10 py-4"><span className="caps text-ivory/50">Room</span><span>{room.name} × {b.rooms}</span></div>
            <div className="flex justify-between border-b border-white/10 py-4"><span className="caps text-ivory/50">Stay</span><span>{fmtDate(b.check_in!)} → {fmtDate(b.check_out!)}</span></div>
            <div className="flex justify-between border-b border-white/10 py-4"><span className="caps text-ivory/50">Guests</span><span>{b.adults} adults{b.children ? `, ${b.children} children` : ""}</span></div>
            {b.est_total != null && <div className="flex justify-between border-b border-white/10 py-4"><span className="caps text-ivory/50">Estimate</span><span>{inr(b.est_total)} incl. GST</span></div>}
          </>}
        </div>
        <div className="mt-10 flex flex-wrap gap-4 rise" style={{ animationDelay: ".5s" }}>
          <a href={`https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer" className="btn btn-gold"><MessageCircle size={16} aria-hidden /> Confirm on WhatsApp</a>
          <a href={`tel:${hotel.phones[0].tel}`} className="btn btn-line"><Phone size={16} aria-hidden /> Call the hotel</a>
        </div>
        <Link href="/" className="link-u mt-10 rise" style={{ animationDelay: ".6s" }}>Back to home</Link>
      </div>
    </section>
  );
}
