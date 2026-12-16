import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Crown from "@/components/Crown";
import { hotel } from "@/data/hotel";

export const metadata: Metadata = { title: "Our Story", description: `About ${hotel.name}, Uttam Nagar East, West Delhi.`, alternates: { canonical: "/about" } };

const values = [
  ["Kept immaculate", "Fresh linen, spotless rooms and attentive housekeeping, every single day."],
  ["Honest & simple", "Clear prices, no advance payment, no hidden charges — you pay at the hotel."],
  ["Always there", "A front desk that's open around the clock, a phone call or WhatsApp away."],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="Our Story" title="A crown for" italic="every guest." image="/images/signboard.jpg" />
      <section className="py-24 md:py-36">
        <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
          <div className="reveal relative mx-auto w-full max-w-md aspect-[3/4] arch overflow-hidden bg-ink">
            <Image src="/images/signboard.jpg" alt="Hotel Town Plaza signboard glowing at night" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
          </div>
          <div className="reveal">
            <p className="eyebrow">Welcome</p>
            <h2 className="display text-5xl sm:text-6xl mt-4">Comfort, <em className="text-gold-deep">beautifully kept.</em></h2>
            <div className="lede mt-8 space-y-5">
              <p>{hotel.name} is a modern hotel in Uttam Nagar East, West Delhi. Our crown is a promise: that every guest — whether here for work, for family, or for a celebration — is treated like royalty.</p>
              <p>Each of our rooms has its own character, from gilded damask to deep teal and midnight art-deco, and every one is fully air-conditioned and kept immaculate.</p>
              <p>We keep booking simple too. Send a request in a minute, we confirm by call or WhatsApp, and you pay when you arrive.</p>
            </div>
            <Link href="/rooms" className="btn btn-dark mt-10">Explore the rooms</Link>
          </div>
        </div>
      </section>
      <section className="bg-ink text-ivory on-dark py-24 md:py-32 grain relative">
        <div className="container-x">
          <Crown className="reveal" />
          <ul className="mt-14 grid md:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {values.map(([t, d], i) => (
              <li key={t} className="reveal bg-ink p-10">
                <span className="caps text-gold">0{i + 1}</span>
                <h3 className="display text-4xl mt-6">{t}</h3>
                <p className="mt-4 text-ivory/60 leading-relaxed">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
