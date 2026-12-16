# Stayyonn — Research Findings & Blueprint

Executes `01_research_prompt.md`. **Confidence legend:** ✅ sourced from web search this session · 🧠 industry knowledge / my synthesis (verify before relying) · ⚠️ sources conflicted.

## 0. Honesty note on evidence
Web search returned mostly vendor blogs (Simplotel etc.) with self-reported stats, and could not give live structural teardowns of Taj/Lemon Tree/Treebo. The benchmark observations in §2 are 🧠 from general knowledge of those sites and should be spot-checked in a browser. Nothing below depends on an unverifiable statistic.

## 1. Verified facts
| Topic | Finding | Source |
|---|---|---|
| Mobile | Majority of bookings are on phones; Indian-specific "70%+" claim is unsourced → design mobile-first regardless | [Simplotel](https://www.simplotel.com/blogs/essential-elements-for-building-a-high-converting-hotel-website), [Dev.to](https://dev.to/buildbyravirai/hotel-website-development-in-india-what-booking-features-ota-integrations-and-2026-pricing-4fa0) |
| Conversion | Typical hotel site ≈2–3%; integrated booking engine + low friction is the main lever; ask minimal info at checkout; clear booking summary | [HotelChamp](https://www.hotelchamp.com/blog/booking-engine-user-experience), [HospitalityNet](https://www.hospitalitynet.org/news/4121722.html) |
| Direct-booking levers | Best-price guarantee, direct-only offers, OTA-style urgency messaging | [Simplotel](https://www.simplotel.com/blogs/how-should-hotels-increase-more-direct-bookings) |
| Ginger | Menu = Destinations, Memberships; search; featured hotels; offers; widget has rooms stepper + promo code | [gingerhotels.com](https://www.gingerhotels.com) |
| Treebo | Charges a convenience fee on web/app bookings — a friction/trust point to avoid | [Treebo FAQ](https://treebo.com/faq) |
| Google SEO | Use schema.org `Hotel` / `HotelRoom` in JSON-LD; marked-up total price must include taxes & match what users see | [Google Hotels docs](https://developers.google.com/hotels/hotel-prices/structured-data/hotel-price-structured-data) |
| GST ⚠️ | Sources say from 22 Sep 2025: ≤₹1,000 → 0%; ₹1,001–7,500 → 5%; >₹7,500 → 18%. Older guides show 12%/18%. Basis (declared vs invoiced tariff) disputed. **Confirm with a CA / CBIC notification before launch.** | [Razorpay](https://razorpay.com/learn/gst-on-hotel-rooms/), [AxisRooms](https://blog.axisrooms.com/hotel-gst/) |
| Payments | Razorpay: strong Next.js docs/SDK, hotel/travel guidance, RateGain partnership; Cashfree comparable, cheaper promos (vendor claims). Both are RBI-authorised PAs — confirm | [Razorpay travel](https://razorpay.com/blog/payment-gateway-travel-business/), [Cashfree](https://cashfree.com/payment-gateway-india) |

## 2. Benchmark patterns (🧠 spot-check)
| Site | Strength to borrow | Weakness to avoid |
|---|---|---|
| Treebo / FabHotels | City-first search, price-forward cards, clear amenity chips, strong mobile | Fees surfaced late; dense/noisy |
| Lemon Tree / Ginger | Destination-organised listing, simple widget, membership | Dated visuals in places |
| Taj / Oberoi | Editorial imagery, calm whitespace, experiences | Too brand-heavy, slow, for luxury not volume |
| MakeMyTrip / Booking.com | Filters, sort, sticky price, urgency, reviews, price breakdown | Cluttered, dark patterns |
| Airbnb / CitizenM | Minimal, big photos, simple flow | Less India-specific |

## 3. Patterns that win (adopt)
1. Search widget above the fold: **City/Hotel · Check-in/out · Guests & rooms** + one big CTA; sensible defaults (tonight+1, 2 adults).
2. Max 5 top-nav items + persistent "Book Now" / "My Booking".
3. Sticky bottom "Book" bar on mobile; thumb-reachable CTAs.
4. Price shown **all-inclusive of GST** with expandable breakdown — no surprise fees.
5. Free-cancellation / pay-at-hotel badges on room cards.
6. Real photos, gallery lightbox, consistent amenity icons.
7. Reviews/rating summary near the price.
8. WhatsApp + call click-to-contact on every page.
9. Guest checkout (no forced signup); phone-OTP optional; only name/phone/email required.
10. UPI-first payment ordering; pay-now vs pay-at-hotel option.
11. Booking summary persistent through steps (3 steps max).
12. Instant confirmation page + email + WhatsApp, with downloadable invoice (GST).
13. Offers page + coupon field (collapsed by default).
14. Fast: static-rendered pages, optimised images (AVIF/WebP), <2.5 s LCP on 4G.
15. Accessible (WCAG 2.2 AA), English + Hindi toggle (phase 2).

## 4. Anti-patterns
Auto-play carousels · pop-ups on load · forced login · hidden taxes · countdown fake urgency · more than 3 booking steps · tiny tap targets · stock photos of other hotels.

## 5. Sitemap
```
/                         Home
/hotels                   All locations (city grid + filters)
/hotels/[city]            City page (hotel list)
/hotels/[city]/[hotel]    Hotel detail (rooms, amenities, gallery, reviews, map, policies)
/rooms/[id]               Room detail (optional modal on mobile)
/book                     Booking: 1 Select → 2 Details → 3 Pay
/booking/confirmation/[ref]
/manage-booking           Lookup by ref + phone/email; cancel; invoice
/offers
/about
/contact                  Form, phone, WhatsApp, map
/faq
/policies/{terms,privacy,cancellation,refund}
/corporate (phase 2)      Group & corporate enquiry
```
**Nav:** Hotels · Offers · About · Contact · Manage Booking · [Book Now]
**Footer:** destinations, quick links, policies, contact, social, payment badges, GST/CIN placeholders.

## 6. Page blueprints (ordered blocks)
- **Home:** Hero + search → Featured hotels/cities → Why Stayyonn (4 USPs: clean rooms, best price, free cancellation, 24×7 help) → Offers strip → Room types/Experiences → Testimonials → App/WhatsApp CTA → FAQ teaser → Footer.
- **Hotel detail:** Gallery → Title/rating/address → Sticky availability bar → Rooms & rates → Amenities → About → Location map & nearby → Policies → Reviews → FAQs → Similar hotels.
- **Booking:** Step 1 room/rate confirm (+ add-ons) · Step 2 guest details (name, phone, email, special requests, GST number optional) · Step 3 payment (UPI/cards/netbanking/wallets/pay-at-hotel) · right-hand/top summary with tax breakdown.
- **Confirmation:** Ref no., summary, directions, check-in time, add-to-calendar, invoice download, WhatsApp share.

## 7. Booking-flow spec (summary)
Inputs: hotel, checkIn, checkOut (≥1 night, ≤30), rooms (1–5), adults/children per room. Availability check server-side with inventory per room-type per date. Price = base × nights + taxes (slab by per-night tariff) − coupon. Hold inventory 10 min during payment. States: available / sold-out / few-left. Errors: invalid dates, sold out mid-checkout, payment failed (retry keeps hold), duplicate-submit guard (idempotency key).

## 8. Design direction
- **Feel:** warm, calm, trustworthy — white/ivory background, one confident accent.
- **Palette (proposed, replace with brand assets when supplied):** Ink `#1B1B1F`, Ivory `#FAF8F4`, Surface `#FFFFFF`, Accent (deep teal) `#0F766E`, Warm highlight (saffron) `#E8A33D`, Muted `#6B7280`, Border `#E7E5E4`, Success `#15803D`, Error `#B91C1C`.
- **Type:** headings *Fraunces* or *Playfair Display* (subtle serif, premium), body *Inter* (Devanagari-safe fallback *Noto Sans Devanagari*).
- **Components:** 12-col grid, 8-px spacing, 12–16 px radius cards, soft shadows, 44-px min tap targets.
- **Motion:** subtle fades/hover only; respect reduced-motion.

## 9. Tech recommendation
| Option | Pros | Cons |
|---|---|---|
| **A. Next.js (App Router) + TypeScript + Tailwind + Postgres (Prisma) + Razorpay** — *recommended* | SSR/SEO, one codebase, full control, real bookings & inventory | You host/maintain; needs DB hosting |
| B. Static site + 3rd-party booking engine (Cloudbeds/eZee/Hotelogix) | Fast to launch, PMS/channel-manager ready | Less control, per-room fees, UX limits |
| C. WordPress + plugin | Familiar | Slower, plugin bloat, weaker booking UX |

Recommend **A** for "end-to-end functional". Dev stage: SQLite locally → Postgres (Neon/Supabase) in prod. Email via Resend/SMTP; WhatsApp via Cloud API (phase 2). Admin panel for hotels/rooms/inventory/bookings. Channel-manager sync is a later phase.

## 10. SEO / performance / compliance
JSON-LD `Hotel`+`HotelRoom`+`BreadcrumbList`+`FAQPage`; sitemap.xml/robots; per-page meta/OG; `next/image`; Lighthouse ≥90. DPDP Act 2023 privacy notice & consent, cookie banner (analytics only after consent), T&C, cancellation/refund policy, GST invoice. Collect ID-proof at check-in, not online.

## 11. Open questions (to client)
See chat — hotel count/locations, real content & images, logo/colours, payment gateway account, admin needs, languages, domain/hosting.
