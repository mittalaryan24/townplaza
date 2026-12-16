"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle } from "lucide-react";
import { hotel } from "@/data/hotel";

/** Sticky thumb-reach action bar, mobile only. */
export default function MobileBar() {
  const p = usePathname();
  if (p.startsWith("/admin") || p === "/book") return null;
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-ink/95 backdrop-blur-xl border-t border-white/10 grid grid-cols-[1fr_1fr_1.3fr]" aria-label="Quick actions">
      <a href={`tel:${hotel.phones[0].tel}`} className="flex flex-col items-center justify-center gap-1 py-2.5 text-ivory/85 text-[0.6rem] tracking-[0.2em] uppercase"><Phone size={18} strokeWidth={1.4} aria-hidden /> Call</a>
      <a href={`https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent("Hi, I'd like to book a room at " + hotel.name)}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1 py-2.5 text-ivory/85 text-[0.6rem] tracking-[0.2em] uppercase border-x border-white/10"><MessageCircle size={18} strokeWidth={1.4} aria-hidden /> WhatsApp</a>
      <Link href="/book" className="flex items-center justify-center bg-gold text-ink caps">Reserve</Link>
    </nav>
  );
}
