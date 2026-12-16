import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Crown from "@/components/Crown";
import { hotel } from "@/data/hotel";

export const metadata: Metadata = { title: "Celebrations & Romantic Decor", description: "Balloon, rose-petal and candle-light room decoration for birthdays, anniversaries, proposals and honeymoons at Hotel Town Plaza, Delhi.", alternates: { canonical: "/celebrations" } };

const occ = [
  { t: "Anniversary", d: "Rose petals, heart balloons, warm fairy lights and towel art on the bed." },
  { t: "Proposal", d: "A private candle-lit table for two, petals leading to the door — the perfect stage." },
  { t: "Birthday", d: "Balloons, a dressed table and a surprise waiting the moment you open the door." },
  { t: "Honeymoon", d: "Our Romantic Canopy Room with lace drapes, petals and soft lamplight." },
];

export default function Celebrations() {
  const wa = `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent("Hi, I'd like to plan a room decoration for a celebration.")}`;
  return (
    <>
      <PageHero eyebrow="Celebrations" title="Moments," italic="made unforgettable." intro="Tell us the occasion — we'll have your room dressed and waiting before you arrive. Decoration is arranged on request and charged separately." image="/images/room-romantic.jpg" />
      <section className="py-24 md:py-36">
        <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
          <div className="reveal mx-auto w-full max-w-sm arch border border-gold/40 p-3">
            <div className="arch relative aspect-[9/16] bg-ink">
              <video className="absolute inset-0 h-full w-full object-cover" poster="/video/celebration-poster.jpg" autoPlay muted loop playsInline controls preload="metadata" aria-label="Room decoration walkthrough">
                <source src="/video/celebration.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
          <div>
            <ul className="border-t border-line">
              {occ.map((o, i) => (
                <li key={o.t} className="reveal border-b border-line py-8 grid grid-cols-[3rem_1fr] gap-4">
                  <span className="caps text-gold-deep pt-3">0{i + 1}</span>
                  <div><h2 className="display text-4xl">{o.t}</h2><p className="text-muted mt-2">{o.d}</p></div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4 reveal">
              <Link href="/book?room=romantic-suite" className="btn btn-dark">Reserve the Canopy Room</Link>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-line">Ask about packages</a>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-sand py-24 md:py-32">
        <div className="container-x text-center">
          <Crown className="reveal" />
          <p className="display text-4xl sm:text-5xl max-w-3xl mx-auto mt-8 reveal">Mention your occasion when you reserve — we&apos;ll call you to <em className="text-gold-deep">plan every detail.</em></p>
          <div className="relative mx-auto mt-14 w-64 aspect-[3/4] overflow-hidden reveal"><Image src="/images/room-romantic.jpg" alt="Canopy bed with towel swans and rose petals" fill sizes="256px" className="object-cover" /></div>
        </div>
      </section>
    </>
  );
}
