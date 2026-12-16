import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import RevealObserver from "@/components/RevealObserver";
import { hotel, SITE_URL } from "@/data/hotel";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${hotel.name} — Luxury AC Rooms in Uttam Nagar, Delhi`, template: `%s | ${hotel.name}` },
  description: hotel.description,
  openGraph: { title: hotel.name, description: hotel.description, type: "website", locale: "en_IN", images: ["/images/room-damask.jpg"] },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { themeColor: "#0e0c0a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: hotel.name,
    description: hotel.description,
    url: SITE_URL,
    image: [`${SITE_URL}/images/room-damask.jpg`, `${SITE_URL}/images/room-romantic.jpg`],
    telephone: hotel.phones[0].tel,
    priceRange: "₹₹",
    address: { "@type": "PostalAddress", streetAddress: hotel.address.line, addressLocality: hotel.address.city, addressRegion: hotel.address.state, postalCode: hotel.address.pin, addressCountry: "IN" },
    geo: { "@type": "GeoCoordinates", latitude: hotel.geo.lat, longitude: hotel.geo.lng },
    checkinTime: "12:00",
    checkoutTime: "11:00",
    amenityFeature: ["Air conditioning", "Wi-Fi", "24-hour front desk"].map((n) => ({ "@type": "LocationFeatureSpecification", name: n, value: true })),
    hasMap: `https://www.google.com/maps?q=${hotel.geo.lat},${hotel.geo.lng}`,
  };
  return (
    <html lang="en-IN" className={`${manrope.variable} ${cormorant.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen flex flex-col pb-[4.25rem] lg:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-gold focus:text-ink focus:px-3 focus:py-2">Skip to content</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <MobileBar />
        <RevealObserver />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
