# Design Research — Premium Hotel Websites (v2 redesign)

## Sources studied
- Live screenshots (16 Dec 2026): Aman, Rosewood, The Leela, The Hoxton. (Four Seasons, Six Senses, Oberoi, Belmond blocked headless capture.)
- Awwwards Hotel/Restaurant SOTD list (Casa Momo, Tengile, White Desert — 2026): https://www.awwwards.com/websites/hotel-restaurant/
- Roundups: https://mediaboom.com/news/luxury-hotel-website-design/ · https://colorlib.com/wp/hotel-websites/ · https://www.cloudbeds.com/articles/hotel-website-design/

## What the best sites do
| Pattern | Seen at | Use in v2 |
|---|---|---|
| Centred wordmark, "Menu" left, single dark "Reserve" right | Aman, Rosewood, Leela | Header |
| Transparent header over full-bleed hero, solid on scroll | Leela | Header |
| Glass booking bar laid over hero | Leela | Hero booking bar |
| Huge, light-weight serif headings + tiny spaced-caps eyebrows | Aman, Rosewood | Type system |
| Warm off-white backgrounds (not pure white) | Aman (#F2EEE8), Hoxton | Ivory canvas |
| Horizontal portrait carousel with "1 — 6" counter | Rosewood | Rooms carousel |
| Underlined text links ("Discover more") instead of many buttons | Aman, Rosewood | Secondary CTAs |
| Sharp-cornered, uppercase, letter-spaced buttons | Rosewood, Aman | Buttons |
| Negative space; few words; photography carries emotion | Aman | Everywhere |
| Video for emotion | Leela, Hoxton | Romance section |

## Stayyonn-specific decisions
- **Concept: "Midnight & Gold — every night, crowned."** Comes from the hotel's own identity: crown logo, black-and-gold damask walls, night signboard.
- **Photos are phone-quality 960×1280 portraits** → never stretch one across 1440px. Hero = **triptych** of three portraits (each ≤480px wide on desktop) with slow crossfade + Ken Burns; portrait carousels; arches.
- **Indian touch:** arch (jharokha) masks on images, gold hairlines — restrained, not kitsch.
- **Palette:** warm black #0E0C0A, ivory #F5F0E8, sand #EAE2D4, champagne gold #C8A24A (logo yellow refined to gold for premium feel).
- **Type:** Cormorant Garamond (display, light + italic) + Manrope (UI/body).
- **Motion:** reveal-on-scroll, Ken Burns, slow marquee gallery; all disabled under prefers-reduced-motion.
- **Ease of use kept:** booking bar above the fold, mobile Call/WhatsApp/Reserve bar, max two taps to the booking form.
