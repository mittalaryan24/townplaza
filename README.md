# Hotel Town Plaza — website

Next.js 15 · TypeScript · Tailwind v4 · SQLite (better-sqlite3)

## Run
    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start

## Edit content
All hotel content (name, phones, address, rooms, prices, amenities, FAQs, GST slabs) lives in `src/data/hotel.ts`.
Items tagged `TODO(confirm)` are assumptions. Policy text is in `src/app/policies/[slug]/page.tsx` (draft).
Photos: `public/images`, video: `public/video`.

## Bookings & admin
- Booking requests and contact enquiries are saved to `data/hotel.db` (SQLite).
- Admin: `/admin` (password = `ADMIN_PASSWORD` in `.env.local`). Change status, export CSV.
- Email alerts: set SMTP_* and NOTIFY_EMAIL in `.env.local` (see `.env.example`).
- Database file location: `DATA_DIR` env var (defaults to `./data`).
- **Vercel:** the site builds and runs, but Vercel's disk is temporary (`/tmp`), so stored
  requests/enquiries can disappear and the admin list is unreliable. Guests still get the
  WhatsApp/call confirmation, and SMTP email alerts work. For permanent storage use a host
  with a persistent volume (Railway/Render/VPS, set `DATA_DIR` to the volume) or move to a hosted DB.
