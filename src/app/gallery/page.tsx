import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import { gallery } from "@/data/hotel";

export const metadata: Metadata = { title: "Gallery", description: "Photos of rooms and interiors at Hotel Town Plaza, Uttam Nagar, Delhi.", alternates: { canonical: "/gallery" } };

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="A look" italic="inside." image="/images/room-damask.jpg" />
      <div className="container-x py-20 md:py-28"><GalleryGrid images={gallery} /></div>
    </>
  );
}
