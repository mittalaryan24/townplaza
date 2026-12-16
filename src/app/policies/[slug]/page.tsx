import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { hotel } from "@/data/hotel";

/* DRAFT policy text — have it reviewed before launch. */
const policies: Record<string, { title: string; body: string[] }> = {
  terms: {
    title: "Terms & Conditions",
    body: [
      `These terms apply to bookings made with ${hotel.name}. A booking request on this website is not a confirmed reservation until our team confirms it by phone, WhatsApp or email.`,
      `Check-in time is ${hotel.checkIn} and check-out time is ${hotel.checkOut}. Early check-in and late check-out depend on availability and may be charged.`,
      "All guests must present a valid original government photo ID at check-in. Foreign nationals must present a passport and valid visa. The hotel may refuse accommodation if valid ID is not provided.",
      "Rates are per room per night and exclude GST unless stated. Taxes are charged as applicable at the time of stay. Payment is made at the hotel at check-in.",
      "Guests are responsible for damage to hotel property. The hotel is not responsible for loss of valuables left in rooms. Illegal activity on the premises is prohibited and will be reported to the authorities.",
      "Maximum occupancy per room must be respected. Extra guests or extra beds may be charged.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "We collect the details you enter in booking and contact forms — your name, mobile number, optional email, stay details and any request you add — only to process your booking or reply to your enquiry.",
      "We do not sell your data. It is stored securely and visible only to hotel staff. We may share it with service providers strictly as needed to run the website (for example email delivery) or if required by law, including guest registration requirements.",
      "You may ask us to access, correct or delete your information at any time by calling or writing to us. We keep booking records for as long as needed for business and legal purposes.",
      "This website uses only essential cookies. If analytics are added in future, we will ask for your consent first. This policy is intended to align with India's Digital Personal Data Protection Act, 2023.",
    ],
  },
  cancellation: {
    title: "Cancellation Policy",
    body: [
      "Because no advance payment is taken online, you can cancel a booking request at no charge. Please call or WhatsApp us as early as possible so the room can be offered to another guest.",
      "For confirmed bookings, cancellations made at least 24 hours before check-in are free of charge. Cancellations or no-shows within 24 hours of check-in may be charged one night's tariff.",
      "Special celebration decoration that has already been arranged may be non-refundable.",
      "Policy details are placeholders pending the hotel's final decision.",
    ],
  },
};

export function generateStaticParams() { return Object.keys(policies).map((slug) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = policies[(await params).slug];
  return p ? { title: p.title } : {};
}

export default async function Policy({ params }: { params: Promise<{ slug: string }> }) {
  const p = policies[(await params).slug];
  if (!p) notFound();
  return (
    <>
      <PageHero eyebrow="Policies" title={p.title} />
      <div className="container-x max-w-3xl py-20 md:py-28 space-y-6 lede">{p.body.map((t) => <p key={t}>{t}</p>)}</div>
    </>
  );
}
