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
- Deploy on a host with a persistent disk (VPS/Render disk/Railway volume). Serverless hosts (Vercel) won't keep SQLite data.
