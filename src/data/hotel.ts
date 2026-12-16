/**
 * SINGLE SOURCE OF TRUTH for all hotel content.
 * Edit this file to change the name, phone numbers, rooms, prices, FAQs, etc.
 * Items marked TODO(confirm) are placeholders/assumptions — please verify.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const hotel = {
  name: "Hotel Town Plaza",
  shortName: "Town Plaza",
  tagline: "Luxury AC rooms in Uttam Nagar, West Delhi",
  description:
    "Hotel Town Plaza offers designer, fully air-conditioned rooms in Uttam Nagar East, West Delhi — clean, comfortable and easy to book, with pay-at-hotel and romantic celebration decor on request.",
  // Numbers taken from the hotel signboard.
  phones: [
    { display: "+91 93191 19146", tel: "+919319119146" },
    { display: "+91 77019 75179", tel: "+917701975179" },
  ],
  whatsapp: "919319119146", // TODO(confirm) which number is on WhatsApp
  email: process.env.NEXT_PUBLIC_HOTEL_EMAIL ?? "", // shown only if set
  address: {
    line: "Ram Datt Enclave, Uttam Nagar East", // TODO(confirm) exact building / street address
    city: "New Delhi",
    state: "Delhi",
    pin: "110059",
  },
  geo: { lat: 28.62275505065918, lng: 77.06684875488281 },
  checkIn: "12:00 PM", // TODO(confirm)
  checkOut: "11:00 AM", // TODO(confirm)
  maxNights: 30,
  maxRooms: 5,
} as const;

export const fullAddress = `${hotel.address.line}, ${hotel.address.city}, ${hotel.address.state} ${hotel.address.pin}`;
export const mapsEmbed = `https://www.google.com/maps?q=${hotel.geo.lat},${hotel.geo.lng}&z=17&output=embed`;
export const mapsLink = `https://www.google.com/maps?q=${hotel.geo.lat},${hotel.geo.lng}&z=17&hl=en`;
export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${hotel.geo.lat},${hotel.geo.lng}`;

export type Room = {
  slug: string;
  name: string;
  image: string;
  blurb: string;
  description: string;
  price: number; // ₹ per night, before GST — TODO(confirm): PLACEHOLDER PRICES
  maxAdults: number;
  maxChildren: number;
  bed: string;
  features: string[];
  popular?: boolean;
};

export const rooms: Room[] = [
  {
    slug: "deluxe-room",
    name: "Deluxe Room",
    image: "/images/room-damask.jpg",
    blurb: "Gold damask feature wall with a comfortable double bed.",
    description:
      "A warm, classic room with a gold-and-black damask feature wall, a wooden headboard and crisp white linen. Ideal for solo travellers and couples on a short stay.",
    price: 1499,
    maxAdults: 2,
    maxChildren: 1,
    bed: "1 Double bed",
    features: ["Air conditioning", "Wardrobe", "Bedside tables", "Premium linen"],
  },
  {
    slug: "premium-deluxe",
    name: "Premium Deluxe",
    image: "/images/room-hexagon.jpg",
    blurb: "Upholstered headboard, geometric gold-line wall, marble floors.",
    description:
      "A bright, spacious room with a padded headboard, a sculpted geometric wall in warm bronze and gold, polished marble flooring and a work desk.",
    price: 1799,
    maxAdults: 2,
    maxChildren: 1,
    bed: "1 King bed",
    features: ["Air conditioning", "Work desk", "Wardrobe", "Marble flooring"],
    popular: true,
  },
  {
    slug: "executive-room",
    name: "Executive Room",
    image: "/images/room-teal.jpg",
    blurb: "Calm teal-and-gold wall design with a wooden headboard.",
    description:
      "A calm, modern room finished in deep teal with gold detailing, a wooden headboard and soft lighting — a relaxing space after a long day.",
    price: 1999,
    maxAdults: 2,
    maxChildren: 1,
    bed: "1 Queen bed",
    features: ["Air conditioning", "Wardrobe", "Bedside tables", "Premium linen"],
  },
  {
    slug: "super-deluxe",
    name: "Super Deluxe",
    image: "/images/room-navy.jpg",
    blurb: "Navy and copper art-deco wall with a plush double bed.",
    description:
      "A stylish room with a navy and copper art-deco feature wall, a wooden headboard and plush bedding. A favourite with couples.",
    price: 2199,
    maxAdults: 2,
    maxChildren: 1,
    bed: "1 King bed",
    features: ["Air conditioning", "Wardrobe", "Bedside tables", "Premium linen"],
  },
  {
    slug: "family-room",
    name: "Family Room",
    image: "/images/room-classic.jpg",
    blurb: "Extra-wide bed with seating area — space for three.",
    description:
      "An extra-wide bed with a teal padded headboard, gold motif wall and a seating corner. Comfortable for a small family or three adults.",
    price: 2499,
    maxAdults: 3,
    maxChildren: 2,
    bed: "Extra-wide bed",
    features: ["Air conditioning", "Seating area", "Wardrobe", "Marble flooring"],
  },
  {
    slug: "romantic-suite",
    name: "Romantic Canopy Room",
    image: "/images/room-romantic.jpg",
    blurb: "Lace canopy, warm lamps and optional rose-petal decor.",
    description:
      "Our most romantic room: a lace canopy over the bed, warm lamp lighting and towel-art with rose petals on request. Perfect for anniversaries and honeymoons.",
    price: 2999,
    maxAdults: 2,
    maxChildren: 0,
    bed: "1 King bed",
    features: ["Air conditioning", "Canopy bed", "Celebration decor on request", "Premium linen"],
  },
];

export const getRoom = (slug: string) => rooms.find((r) => r.slug === slug);
export const startingPrice = Math.min(...rooms.map((r) => r.price));

// TODO(confirm): only keep amenities the hotel actually provides.
export const amenities = [
  { icon: "snowflake", title: "Air-conditioned rooms", text: "Every room is fully AC." },
  { icon: "wifi", title: "Wi-Fi", text: "Stay connected during your stay." },
  { icon: "tv", title: "Television", text: "In-room TV for downtime." },
  { icon: "droplets", title: "Hot water", text: "Clean, attached bathrooms." },
  { icon: "clock", title: "24×7 front desk", text: "Help whenever you arrive." },
  { icon: "sparkles", title: "Daily housekeeping", text: "Fresh linen, spotless rooms." },
  { icon: "zap", title: "Power backup", text: "No interruptions." },
  { icon: "heart", title: "Celebration decor", text: "Birthdays, anniversaries & more." },
] as const;

export const faqs = [
  {
    q: "How does booking work?",
    a: "Choose your dates and room and send a booking request. Our team will confirm availability by phone or WhatsApp, usually within a short time. You don't pay anything online.",
  },
  {
    q: "How do I pay?",
    a: "You pay at the hotel at check-in — cash, UPI or card. There is no online payment or advance needed to place a request.",
  },
  {
    q: "What are the check-in and check-out times?",
    a: `Check-in is from ${hotel.checkIn} and check-out is by ${hotel.checkOut}. Early check-in or late check-out is subject to availability — just ask us.`,
  },
  {
    q: "What ID do I need at check-in?",
    a: "All guests must carry a valid original government photo ID (such as Aadhaar, driving licence, passport or voter ID). Foreign nationals need a passport and valid visa. Please call us if you are unsure which ID is accepted.",
  },
  {
    q: "Can I get room decoration for a celebration?",
    a: "Yes. We arrange rose-petal and balloon decoration for birthdays, anniversaries and honeymoons. Tell us the occasion in your request and we'll share the options and price.",
  },
  {
    q: "Can I cancel or change my booking?",
    a: "Yes — please call or WhatsApp us as early as you can. See our cancellation policy for details.",
  },
  {
    q: "How do I reach the hotel?",
    a: "We are in Ram Datt Enclave, Uttam Nagar East, New Delhi. Use the map on our Contact page for directions.",
  },
];

export const gallery = [
  { src: "/images/room-damask.jpg", alt: "Deluxe room with gold damask wall" },
  { src: "/images/room-romantic.jpg", alt: "Romantic canopy room with rose petals and towel art" },
  { src: "/images/room-teal.jpg", alt: "Executive room with teal and gold wall" },
  { src: "/images/room-hexagon.jpg", alt: "Premium deluxe room with geometric gold wall" },
  { src: "/images/room-navy.jpg", alt: "Super deluxe room with navy and copper wall" },
  { src: "/images/room-classic.jpg", alt: "Family room with extra-wide bed" },
  { src: "/images/signboard.jpg", alt: "Hotel Town Plaza illuminated signboard at night" },
];

/** GST on room tariff (per room per night). TODO(confirm with CA): slabs revised Sept 2025 per sources. */
export const gstSlabs = [
  { upTo: 1000, rate: 0 },
  { upTo: 7500, rate: 0.05 },
  { upTo: Infinity, rate: 0.18 },
];
