import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import Hero from "@/components/Hero";
import RoomsCarousel from "@/components/RoomsCarousel";
import SectionHead from "@/components/SectionHead";
import Crown from "@/components/Crown";
import Icon from "@/components/Icon";
import Faq from "@/components/Faq";
import { hotel, rooms, amenities, faqs, gallery, mapsEmbed, mapsDirections, fullAddress, startingPrice } from "@/data/hotel";
import { inr } from "@/lib/pricing";

export default function Home() {
  const strip = gallery.filter((g) => g.src !== "/images/signboard.jpg");
  return (
    <>
      <Hero />

      {/* ——— Manifesto ——— */}
      <section className="py-28 md:py-40">
        <div className="container-x text-center">
          <Crown className="reveal" />
          <p className="eyebrow mt-8 reveal">Welcome to Hotel Town Plaza</p>
          <p className="display text-4xl sm:text-5xl lg:text-6xl max-w-5xl mx-auto mt-6 leading-[1.12] reveal">
            Six rooms, six moods — gilded damask, deep teal, midnight art-deco. A quiet, <em className="text-gold-deep">beautifully kept</em> retreat in the heart of West Delhi.
          </p>
          <dl className="mt-20 grid grid-cols-3 max-w-3xl mx-auto divide-x divide-line reveal">
            {[["06", "Room styles"], ["24×7", "Front desk"], [inr(startingPrice), "Nightly from"]].map(([v, l]) => (
              <div key={l} className="px-2">
                <dd className="display text-4xl sm:text-6xl text-gold-deep">{v}</dd>
                <dt className="caps text-muted mt-3 text-[0.6rem] sm:text-[0.68rem]">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ——— Rooms ——— */}
      <section className="pb-28 md:pb-40">
        <div className="container-x flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHead eyebrow="Rooms & Suites" title="Rest, in" italic="your colour." intro="Every room is fully air-conditioned and dressed with its own hand-picked feature wall." />
          <Link href="/rooms" className="link-u reveal self-start md:self-auto">View all rooms <ArrowRight size={14} aria-hidden /></Link>
        </div>
        <RoomsCarousel rooms={rooms} />
      </section>

      {/* ——— Celebrations ——— */}
      <section className="relative bg-ink text-ivory on-dark overflow-hidden grain py-28 md:py-40">
        <div className="container-x grid lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-24 items-center">
          <div className="relative mx-auto w-full max-w-sm reveal">
            <div className="arch border border-gold/30 p-3">
              <div className="arch relative aspect-[9/16] bg-ink-2">
                <video className="absolute inset-0 h-full w-full object-cover" poster="/video/celebration-poster.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Room decorated with balloons, rose petals and a candle-lit table">
                  <source src="/video/celebration.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
            <div className="hidden sm:block absolute -right-16 bottom-10 w-40 aspect-[3/4] overflow-hidden border-4 border-ink shadow-2xl">
              <Image src="/images/room-romantic.jpg" alt="Canopy bed with rose petals" fill sizes="160px" className="object-cover" />
            </div>
          </div>
          <div>
            <SectionHead eyebrow="Celebrations" title="Moments," italic="made unforgettable." intro="Anniversaries, birthdays, honeymoons or a surprise proposal — we dress your room with roses, balloons, fairy lights and a candle-lit table for two, ready before you arrive." />
            <ul className="mt-10 grid grid-cols-2 gap-px bg-white/10 border border-white/10 reveal">
              {["Anniversary", "Birthday", "Honeymoon", "Proposal"].map((o) => (
                <li key={o} className="bg-ink px-5 py-5 display text-2xl">{o}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4 reveal">
              <Link href="/celebrations" className="btn btn-gold">Plan a celebration</Link>
              <a href={`https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent("Hi, I'd like to know about room decoration packages.")}`} target="_blank" rel="noopener noreferrer" className="btn btn-line">Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* ——— The details ——— */}
      <section className="py-28 md:py-40">
        <div className="container-x grid lg:grid-cols-[0.9fr_1.1fr] gap-16">
          <div className="lg:sticky lg:top-32 self-start">
            <SectionHead eyebrow="The Details" title="Everything you need," italic="nothing you don't." intro="Thoughtful essentials, kept immaculate — so all you have to do is rest." />
            <div className="hidden lg:block relative mt-12 w-72 aspect-[3/4] arch overflow-hidden reveal">
              <Image src="/images/room-teal.jpg" alt="Teal and gold room interior" fill sizes="288px" className="object-cover" />
            </div>
          </div>
          <ul className="border-t border-line">
            {amenities.map((a, i) => (
              <li key={a.title} className="reveal group flex items-center gap-6 border-b border-line py-7">
                <span className="caps text-muted w-8 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <Icon name={a.icon} size={26} strokeWidth={1.1} className="text-gold-deep shrink-0" aria-hidden />
                <span className="flex-1">
                  <span className="block display text-3xl group-hover:italic transition-all">{a.title}</span>
                  <span className="block text-sm text-muted mt-1">{a.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ——— Gallery marquee ——— */}
      <section className="pb-28 md:pb-40 overflow-hidden" aria-label="Photo gallery preview">
        <div className="container-x flex items-end justify-between mb-10">
          <SectionHead eyebrow="Gallery" title="A look" italic="inside." />
          <Link href="/gallery" className="link-u reveal">Full gallery <ArrowRight size={14} aria-hidden /></Link>
        </div>
        <div className="flex w-max gap-5 marquee">
          {[...strip, ...strip].map((g, i) => (
            <Link key={i} href="/gallery" className={`relative shrink-0 overflow-hidden img-zoom ${i % 3 === 1 ? "w-56 sm:w-72 aspect-[3/4] mt-10" : "w-64 sm:w-80 aspect-[4/5]"} ${i % 4 === 0 ? "arch" : ""}`} tabIndex={i >= strip.length ? -1 : 0} aria-hidden={i >= strip.length}>
              <Image src={g.src} alt={i >= strip.length ? "" : g.alt} fill sizes="320px" className="object-cover" />
            </Link>
          ))}
        </div>
      </section>

      {/* ——— Location ——— */}
      <section className="bg-sand py-28 md:py-36">
        <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHead eyebrow="Location" title="In the heart of" italic="Uttam Nagar." intro="Easy to reach from across West Delhi, with the city's markets, metro and highways close at hand." />
            <div className="mt-10 reveal flex items-start gap-4">
              <MapPin size={20} strokeWidth={1.3} className="text-gold-deep mt-1 shrink-0" aria-hidden />
              <p className="text-lg">{fullAddress}</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-4 reveal">
              <a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="btn btn-dark">Get directions</a>
              <a href={`tel:${hotel.phones[0].tel}`} className="btn btn-line">Call {hotel.phones[0].display}</a>
            </div>
          </div>
          <div className="reveal relative aspect-[4/3] lg:aspect-square overflow-hidden border border-line">
            <iframe title={`Map showing ${hotel.name}`} src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full grayscale-[85%] sepia-[15%] contrast-[1.05]" />
          </div>
        </div>
      </section>

      {/* ——— FAQ ——— */}
      <section className="py-28 md:py-36">
        <div className="container-x grid lg:grid-cols-[0.8fr_1.2fr] gap-14">
          <div>
            <SectionHead eyebrow="Good to know" title="Before you" italic="arrive." />
            <Link href="/faq" className="link-u mt-8 reveal">All questions <ArrowRight size={14} aria-hidden /></Link>
          </div>
          <div className="reveal"><Faq items={faqs.slice(0, 5)} /></div>
        </div>
      </section>

      {/* ——— Closing CTA ——— */}
      <section className="relative bg-ink text-ivory on-dark overflow-hidden grain">
        <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr]" aria-hidden>
          <div className="hidden md:block" />
          <div className="relative w-full md:w-[34rem] opacity-30"><Image src="/images/signboard.jpg" alt="" fill sizes="(min-width:768px) 544px, 100vw" className="object-cover kb" /></div>
          <div className="hidden md:block" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent,rgba(14,12,10,.96)_62%)]" aria-hidden />
        <div className="relative container-x py-36 md:py-48 text-center">
          <p className="eyebrow reveal">Your night awaits</p>
          <h2 className="display text-6xl sm:text-8xl mt-6 reveal">Come, <em className="text-gold">stay a while.</em></h2>
          <p className="lede mt-6 max-w-md mx-auto reveal">No advance payment. Send a request and our team confirms quickly on call or WhatsApp.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4 reveal">
            <Link href="/book" className="btn btn-gold">Reserve now</Link>
            <a href={`tel:${hotel.phones[0].tel}`} className="btn btn-line">Call the hotel</a>
          </div>
        </div>
      </section>
    </>
  );
}
