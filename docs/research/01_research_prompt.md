# Research Prompt — Stayyonn Hotel Website

## Role
You are a senior UX researcher and hospitality-web strategist with deep knowledge of the Indian travel market. You are researching to inform the design and build of the official website for **Stayyonn**, a new Indian hotel brand.

## Brand brief (given)
- Brand: **Stayyonn** (hotel brand, India)
- Vibe: typical Indian hotel website — **clean, minimal, easy to use**
- Audience: a large number of everyday customers (families, business travellers, couples, pilgrims/leisure travellers, many on mid-range Android phones and 4G)
- Priority: **information architecture (structure) must be excellent** — users find, trust, and book in as few steps as possible

## Objectives
1. Understand how the best hotel websites (India + global) structure pages, navigation, and the booking flow.
2. Identify patterns that raise direct-booking conversion and trust for Indian users specifically.
3. Produce a concrete, prioritised blueprint: sitemap, page-by-page content blocks, booking-flow spec, design tokens, feature list, tech/SEO/performance requirements.

## Research scope — benchmark set
**Indian brands:** Taj Hotels, Oberoi, ITC Hotels, Lemon Tree, Ginger, Treebo, FabHotels, OYO, Sarovar, Radisson India, Leela, The Park, Fern, Clarks, Zostel/Zo Rooms-style budget brands.
**Aggregators / OTAs (for booking UX & expectations):** MakeMyTrip, Goibibo, Booking.com, Agoda, Airbnb, Cleartrip.
**Global references (clean/minimal):** Marriott, Hilton, Hyatt, Citizen M, Moxy, Aman, Selina.

For each, capture: navigation, homepage hero & above-the-fold content, search/booking widget, room listing & detail layout, pricing display, trust signals, offers, footer content, mobile behaviour, speed/perceived quality.

## Research questions
**A. Information architecture**
1. What top-level navigation items do the best sites use? What is the ideal count?
2. What pages exist in a complete hotel site (single-property vs multi-property brand)?
3. How is the multi-location → property → room hierarchy handled?

**B. Booking flow**
4. Fields in the search widget (destination, dates, guests/rooms) and their defaults.
5. Steps from search → room selection → guest details → payment → confirmation; how many steps, what's shown at each.
6. Indian-specific needs: UPI/cards/netbanking/wallets, pay-at-hotel, partial payment, GST display & invoice, ID proof (Aadhaar etc.), couple-friendly policy, check-in/out times, free cancellation messaging, WhatsApp support.

**C. Trust & conversion**
7. Which trust signals matter (reviews, ratings, "best price", cancellation policy, safety, GST, real photos)?
8. Offer / coupon / loyalty patterns that work in India.

**D. Content & visuals**
9. Photography requirements, room descriptions, amenities iconography, policies.
10. Tone of voice for Indian audiences (English first; Hindi toggle?).

**E. Design system**
11. Colour palettes, typography, spacing for "clean & minimal" Indian hospitality.
12. Mobile-first patterns (sticky book bar, bottom sheets, thumb-reachable CTAs).

**F. Technical**
13. Performance (Core Web Vitals on 4G), accessibility (WCAG 2.2 AA), SEO (local, schema.org Hotel/LodgingBusiness, hotel-specific rich results), analytics.
14. Booking-engine/backend options: custom vs channel manager/PMS integrations (e.g., Cloudbeds, eZee, Hotelogix, StayFlexi), payment gateways (Razorpay, Cashfree, PhonePe, Stripe), notifications (email/WhatsApp/SMS).
15. Legal/compliance for India: DPDP Act 2023 privacy, GST, T&Cs, cancellation/refund policy, cookie consent.

## Method
- Search the live web for each benchmark; record concrete observations (not generalities).
- Prefer primary sources (the sites themselves, official docs) over blog opinions.
- Note where sources disagree, and flag any claim you could not verify.
- Cite sources (URL) for every non-obvious claim.

## Deliverables
1. **Benchmark matrix** — site × feature table.
2. **Patterns that win** — top 15 patterns with rationale.
3. **Anti-patterns** — what to avoid.
4. **Recommended sitemap** and navigation.
5. **Page blueprints** — ordered content blocks for Home, Locations, Hotel detail, Room detail, Booking, Confirmation, Offers, About, Contact, Policies, FAQ, My Booking.
6. **Booking-flow spec** (fields, validation, states, errors).
7. **Design direction** — palette, type, components, motion.
8. **Tech & integration recommendation** with trade-offs.
9. **Open questions for the client.**

## Quality bar
Be specific, evidence-based, and actionable. Every recommendation must map to a build decision. Length: as long as needed, but scannable (tables, bullets).
