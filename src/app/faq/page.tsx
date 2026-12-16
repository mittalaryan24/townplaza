import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import { faqs } from "@/data/hotel";

export const metadata: Metadata = { title: "FAQ", description: "Answers about booking, payment, check-in, ID and celebrations at Hotel Town Plaza.", alternates: { canonical: "/faq" } };

export default function FaqPage() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <PageHero eyebrow="Good to know" title="Questions," italic="answered." />
      <div className="container-x max-w-4xl py-20 md:py-28 reveal"><Faq items={faqs} /></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
