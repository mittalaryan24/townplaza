import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { rooms } from "@/data/hotel";
import { inr } from "@/lib/pricing";

export const metadata: Metadata = { title: "Rooms & Suites", description: "Six designer AC rooms at Hotel Town Plaza, Uttam Nagar, Delhi — Deluxe, Premium, Executive, Super Deluxe, Family and Romantic Canopy.", alternates: { canonical: "/rooms" } };

export default function RoomsPage() {
  return (
    <>
      <PageHero eyebrow="Rooms & Suites" title="Six rooms." italic="Six moods." intro="Every room is fully air-conditioned. Rates are per room, per night, before GST — and you pay at the hotel." image="/images/room-hexagon.jpg" />
      <div className="container-x py-24 md:py-32 space-y-28 md:space-y-40">
        {rooms.map((r, i) => (
          <article key={r.slug} className={`grid md:grid-cols-2 gap-10 md:gap-20 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <Link href={`/rooms/${r.slug}`} className={`reveal relative block aspect-[4/5] overflow-hidden img-zoom bg-sand ${i % 3 === 0 ? "arch" : ""}`}>
              <Image src={r.image} alt={`${r.name} at Hotel Town Plaza`} fill sizes="(min-width:768px) 45vw, 100vw" priority={i === 0} className="object-cover" />
            </Link>
            <div className="reveal">
              <p className="caps text-gold-deep">0{i + 1} — {r.bed}</p>
              <h2 className="display text-5xl sm:text-6xl mt-4">{r.name}</h2>
              <p className="lede mt-6">{r.description}</p>
              <ul className="mt-8 grid grid-cols-2 border-t border-line">
                {r.features.map((f) => <li key={f} className="border-b border-line py-3 text-sm">{f}</li>)}
                <li className="border-b border-line py-3 text-sm">Up to {r.maxAdults} adults</li>
              </ul>
              <div className="mt-10 flex flex-wrap items-center gap-8">
                <p><span className="display text-4xl">{inr(r.price)}</span> <span className="caps text-muted ml-1">/ night</span></p>
                <Link href={`/book?room=${r.slug}`} className="btn btn-dark">Reserve</Link>
                <Link href={`/rooms/${r.slug}`} className="link-u">Details <ArrowRight size={14} aria-hidden /></Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
