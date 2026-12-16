import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { hotel, fullAddress, mapsEmbed, mapsDirections } from "@/data/hotel";

export const metadata: Metadata = { title: "Contact & Location", description: `Call, WhatsApp or visit ${hotel.name} in Uttam Nagar East, Delhi.`, alternates: { canonical: "/contact" } };

export default function Contact() {
  const rows: [string, React.ReactNode][] = [
    ["Reservations", <>{hotel.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="block hover:text-gold-deep">{p.display}</a>)}</>],
    ["WhatsApp", <a href={`https://wa.me/${hotel.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-gold-deep">Chat with us <ArrowUpRight size={16} aria-hidden /></a>],
    ...(hotel.email ? [["Email", <a key="e" href={`mailto:${hotel.email}`} className="hover:text-gold-deep">{hotel.email}</a>] as [string, React.ReactNode]] : []),
    ["Address", <>{fullAddress}</>],
    ["Hours", <>Front desk open 24 × 7<br />Check-in {hotel.checkIn} · Check-out {hotel.checkOut}</>],
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="We're a call" italic="away." image="/images/room-navy.jpg" />
      <section className="py-24 md:py-32">
        <div className="container-x grid lg:grid-cols-2 gap-16">
          <div className="reveal">
            <dl className="border-t border-line">
              {rows.map(([k, v]) => (
                <div key={k} className="grid sm:grid-cols-[10rem_1fr] gap-2 border-b border-line py-6">
                  <dt className="caps text-muted pt-1.5">{k}</dt>
                  <dd className="display text-2xl leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
            <a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-10">Get directions</a>
          </div>
          <div className="reveal">
            <p className="eyebrow">Write to us</p>
            <h2 className="display text-5xl mt-4 mb-8">Send a <em className="text-gold-deep">message</em></h2>
            <ContactForm />
          </div>
        </div>
      </section>
      <div className="relative h-[60vh] border-t border-line">
        <iframe title={`Map showing ${hotel.name}`} src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full grayscale-[85%] sepia-[15%]" />
      </div>
    </>
  );
}
