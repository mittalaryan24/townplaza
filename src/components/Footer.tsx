"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { hotel, fullAddress, mapsLink } from "@/data/hotel";

export default function Footer() {
  if (usePathname().startsWith("/admin")) return null;
  return (
    <footer className="bg-ink text-ivory/70 on-dark relative overflow-hidden">
      <div className="container-x pt-20 pb-10">
        <div className="flex flex-col items-center text-center">
          <Logo stacked />
          <p className="display text-3xl sm:text-5xl text-ivory mt-10 max-w-3xl">Every night, <em className="text-gold">crowned.</em></p>
          <Link href="/book" className="btn btn-gold mt-8">Reserve your stay</Link>
        </div>
        <div className="hairline my-16 opacity-50" />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          <div>
            <p className="eyebrow mb-4">Visit</p>
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-gold leading-relaxed">{fullAddress}</a>
          </div>
          <div>
            <p className="eyebrow mb-4">Reservations</p>
            {hotel.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="block hover:text-gold leading-7">{p.display}</a>)}
            <a href={`https://wa.me/${hotel.whatsapp}`} target="_blank" rel="noopener noreferrer" className="block hover:text-gold leading-7">WhatsApp</a>
            {hotel.email && <a href={`mailto:${hotel.email}`} className="block hover:text-gold leading-7">{hotel.email}</a>}
          </div>
          <div>
            <p className="eyebrow mb-4">Explore</p>
            {[["/rooms", "Rooms & Suites"], ["/celebrations", "Celebrations"], ["/gallery", "Gallery"], ["/about", "Our Story"], ["/faq", "FAQ"]].map(([h, l]) => <Link key={h} href={h} className="block hover:text-gold leading-7">{l}</Link>)}
          </div>
          <div>
            <p className="eyebrow mb-4">Stay</p>
            <p className="leading-7">Check-in {hotel.checkIn}</p>
            <p className="leading-7">Check-out {hotel.checkOut}</p>
            <p className="leading-7">Front desk 24 × 7</p>
            <p className="leading-7">Pay at hotel</p>
          </div>
        </div>
        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 justify-between text-[0.7rem] tracking-[0.12em] uppercase text-ivory/40">
          <p>© {new Date().getFullYear()} {hotel.name}</p>
          <p className="flex gap-6">
            <Link href="/policies/terms" className="hover:text-gold">Terms</Link>
            <Link href="/policies/privacy" className="hover:text-gold">Privacy</Link>
            <Link href="/policies/cancellation" className="hover:text-gold">Cancellation</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
