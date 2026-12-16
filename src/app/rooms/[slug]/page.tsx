import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getRoom, rooms, hotel, SITE_URL } from "@/data/hotel";
import RoomCard from "@/components/RoomCard";
import Crown from "@/components/Crown";
import { gstRate, inr } from "@/lib/pricing";

export function generateStaticParams() { return rooms.map((r) => ({ slug: r.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const r = getRoom((await params).slug);
  if (!r) return {};
  return { title: r.name, description: r.blurb, alternates: { canonical: `/rooms/${r.slug}` }, openGraph: { images: [r.image] } };
}

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const room = getRoom((await params).slug);
  if (!room) notFound();
  const rate = gstRate(room.price);
  const i = rooms.indexOf(room);
  const others = rooms.filter((r) => r.slug !== room.slug).slice(0, 3);
  const ld = {
    "@context": "https://schema.org", "@type": "HotelRoom", name: room.name, description: room.description,
    image: SITE_URL + room.image, bed: { "@type": "BedDetails", typeOfBed: room.bed },
    occupancy: { "@type": "QuantitativeValue", maxValue: room.maxAdults + room.maxChildren },
    containedInPlace: { "@type": "Hotel", name: hotel.name },
    offers: { "@type": "Offer", price: room.price, priceCurrency: "INR" },
  };
  const specs = [["Bed", room.bed], ["Guests", `Up to ${room.maxAdults} adults${room.maxChildren ? ` + ${room.maxChildren} child` : ""}`], ["Check-in", hotel.checkIn], ["Check-out", hotel.checkOut]];
  return (
    <>
      <section className="bg-ink text-ivory on-dark">
        <div className="grid lg:grid-cols-2 min-h-[calc(100svh-5.25rem)]">
          <div className="relative min-h-[70svh] lg:min-h-0 overflow-hidden">
            <Image src={room.image} alt={`${room.name} at Hotel Town Plaza`} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover kb" />
          </div>
          <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-16">
            <Link href="/rooms" className="caps text-ivory/60 hover:text-gold inline-flex items-center gap-2"><ArrowLeft size={14} aria-hidden /> All rooms</Link>
            <p className="eyebrow mt-12 rise">Room 0{i + 1} of 0{rooms.length}</p>
            <h1 className="display text-6xl sm:text-7xl mt-4 rise" style={{ animationDelay: ".15s" }}>{room.name}</h1>
            <p className="lede mt-6 max-w-lg rise" style={{ animationDelay: ".3s" }}>{room.description}</p>
            <dl className="mt-10 grid grid-cols-2 border-t border-white/10 rise" style={{ animationDelay: ".45s" }}>
              {specs.map(([k, v]) => (
                <div key={k} className="border-b border-white/10 py-4 pr-4"><dt className="caps text-ivory/50 text-[0.6rem]">{k}</dt><dd className="mt-1.5">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap items-end gap-8 rise" style={{ animationDelay: ".6s" }}>
              <div>
                <p><span className="display text-5xl text-gold">{inr(room.price)}</span> <span className="caps text-ivory/50">/ night</span></p>
                <p className="text-xs text-ivory/50 mt-1">≈ {inr(Math.round(room.price * (1 + rate)))} incl. {Math.round(rate * 100)}% GST · Pay at hotel</p>
              </div>
              <Link href={`/book?room=${room.slug}`} className="btn btn-gold">Reserve this room</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <Crown className="reveal" />
          <h2 className="display text-4xl sm:text-5xl text-center mt-6 reveal">In this room</h2>
          <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line max-w-5xl mx-auto reveal">
            {room.features.map((f) => <li key={f} className="border-b border-r border-line p-6 display text-2xl text-center">{f}</li>)}
          </ul>
        </div>
      </section>

      <section className="pb-28">
        <div className="container-x">
          <div className="flex items-end justify-between mb-10">
            <h2 className="display text-4xl sm:text-5xl reveal">You may also <em className="text-gold-deep">like</em></h2>
            <Link href="/rooms" className="link-u reveal hidden sm:inline-flex">All rooms</Link>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{others.map((r) => <RoomCard key={r.slug} room={r} />)}</div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
