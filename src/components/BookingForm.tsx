"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Check } from "lucide-react";
import { rooms, hotel } from "@/data/hotel";
import { estimate, inr, nightsBetween, todayIST, gstRate, fmtDate } from "@/lib/pricing";

type Defaults = { room?: string; checkIn?: string; checkOut?: string; adults?: string; rooms?: string };

const OCCASIONS = ["", "Birthday", "Anniversary", "Honeymoon", "Proposal", "Other celebration"];

export default function BookingForm({ defaults }: { defaults: Defaults }) {
  const router = useRouter();
  const today = todayIST();
  const [roomSlug, setRoomSlug] = useState(rooms.some((r) => r.slug === defaults.room) ? defaults.room! : rooms[1].slug);
  const [checkIn, setCheckIn] = useState(defaults.checkIn && defaults.checkIn >= today ? defaults.checkIn : todayIST());
  const [checkOut, setCheckOut] = useState(defaults.checkOut && defaults.checkOut > (defaults.checkIn ?? "") ? defaults.checkOut : todayIST(1));
  const [adults, setAdults] = useState(Math.min(6, Math.max(1, Number(defaults.adults) || 2)));
  const [children, setChildren] = useState(0);
  const [roomCount, setRoomCount] = useState(Math.min(hotel.maxRooms, Math.max(1, Number(defaults.rooms) || 1)));
  const [occasion, setOccasion] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  const room = rooms.find((r) => r.slug === roomSlug)!;
  const nights = nightsBetween(checkIn, checkOut);
  const est = useMemo(() => estimate(room, nights, roomCount), [room, nights, roomCount]);

  function onCheckIn(v: string) {
    setCheckIn(v);
    if (v >= checkOut) {
      const d = new Date(v + "T00:00:00Z");
      d.setUTCDate(d.getUTCDate() + 1);
      setCheckOut(d.toISOString().slice(0, 10));
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setErrors({}); setFormError("");
    const fd = new FormData(e.currentTarget);
    const body = { ...Object.fromEntries(fd.entries()), roomSlug, checkIn, checkOut, adults, children, rooms: roomCount, occasion };
    try {
      const res = await fetch("/api/bookings", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (res.ok) { router.push(`/book/success?ref=${encodeURIComponent(data.ref)}`); return; }
      setErrors(data.fields ?? {}); setFormError(data.error ?? "Something went wrong. Please call us.");
    } catch {
      setFormError("Network problem. Please try again or call us.");
    }
    setBusy(false);
  }

  const err = (k: string) => errors[k] ? <p className="text-xs text-red-800 mt-1.5" role="alert">{errors[k]}</p> : null;
  const Step = ({ n, title }: { n: string; title: string }) => (
    <div className="flex items-baseline gap-4 mb-8"><span className="caps text-gold-deep">{n}</span><h2 className="display text-4xl">{title}</h2></div>
  );

  return (
    <form onSubmit={submit} className="grid lg:grid-cols-[1fr_24rem] gap-12 xl:gap-20 items-start" noValidate>
      <div className="space-y-16">
        {/* Step 1 — room */}
        <fieldset>
          <legend className="sr-only">Choose your room</legend>
          <Step n="01" title="Choose your room" />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4" role="radiogroup" aria-label="Room type">
            {rooms.map((r) => {
              const on = r.slug === roomSlug;
              return (
                <label key={r.slug} className={`group relative cursor-pointer border transition-all duration-500 ${on ? "border-gold-deep bg-paper shadow-[0_20px_50px_-25px_rgba(14,12,10,.45)]" : "border-line hover:border-muted"}`}>
                  <input type="radio" name="room" value={r.slug} checked={on} onChange={() => setRoomSlug(r.slug)} className="sr-only" />
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={r.image} alt="" fill sizes="(min-width:640px) 20vw, 45vw" className={`object-cover transition-transform duration-[1200ms] ${on ? "scale-105" : "group-hover:scale-105"}`} />
                    {on && <span className="absolute top-2 right-2 grid size-7 place-items-center bg-gold text-ink"><Check size={15} aria-hidden /></span>}
                  </div>
                  <div className="p-3.5">
                    <p className="display text-xl leading-tight">{r.name}</p>
                    <p className="caps text-[0.6rem] text-muted mt-1">{inr(r.price)} / night</p>
                  </div>
                </label>
              );
            })}
          </div>
          {err("roomSlug")}
        </fieldset>

        {/* Step 2 — stay */}
        <fieldset>
          <legend className="sr-only">Your stay</legend>
          <Step n="02" title="Your stay" />
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className="label" htmlFor="checkIn">Arrival</label>
              <input id="checkIn" type="date" className="field" min={today} value={checkIn} onChange={(e) => onCheckIn(e.target.value)} aria-invalid={!!errors.checkIn} />{err("checkIn")}</div>
            <div><label className="label" htmlFor="checkOut">Departure</label>
              <input id="checkOut" type="date" className="field" min={checkIn} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} aria-invalid={!!errors.checkOut} />{err("checkOut")}</div>
            <div className="grid grid-cols-3 gap-4 sm:col-span-2">
              <div><label className="label" htmlFor="adults">Adults</label>
                <select id="adults" className="field" value={adults} onChange={(e) => setAdults(+e.target.value)} aria-invalid={!!errors.adults}>{[1,2,3,4,5,6].map((n) => <option key={n}>{n}</option>)}</select></div>
              <div><label className="label" htmlFor="children">Children</label>
                <select id="children" className="field" value={children} onChange={(e) => setChildren(+e.target.value)}>{[0,1,2,3,4].map((n) => <option key={n}>{n}</option>)}</select></div>
              <div><label className="label" htmlFor="rooms">Rooms</label>
                <select id="rooms" className="field" value={roomCount} onChange={(e) => setRoomCount(+e.target.value)}>{Array.from({ length: hotel.maxRooms }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}</select></div>
            </div>
            {err("adults") && <div className="sm:col-span-2 -mt-3">{err("adults")}</div>}
            <div className="sm:col-span-2">
              <p className="label">Celebrating something? <span className="normal-case tracking-normal font-normal">(optional)</span></p>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map((o) => (
                  <button type="button" key={o || "none"} onClick={() => setOccasion(o)} aria-pressed={occasion === o}
                    className={`px-4 py-2.5 text-sm border transition-colors ${occasion === o ? "bg-ink text-ivory border-ink" : "border-line hover:border-ink"}`}>{o || "Just staying"}</button>
                ))}
              </div>
            </div>
          </div>
        </fieldset>

        {/* Step 3 — guest */}
        <fieldset>
          <legend className="sr-only">Your details</legend>
          <Step n="03" title="Your details" />
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className="label" htmlFor="name">Full name</label>
              <input id="name" name="name" className="field" autoComplete="name" required aria-invalid={!!errors.name} />{err("name")}</div>
            <div><label className="label" htmlFor="phone">Mobile number</label>
              <div className="flex"><span className="field !w-auto border-r-0 text-muted grid place-items-center px-3">+91</span>
                <input id="phone" name="phone" type="tel" inputMode="numeric" maxLength={14} className="field" placeholder="98XXXXXXXX" autoComplete="tel-national" required aria-invalid={!!errors.phone} /></div>{err("phone")}</div>
            <div className="sm:col-span-2"><label className="label" htmlFor="email">Email <span className="normal-case tracking-normal font-normal">(optional)</span></label>
              <input id="email" name="email" type="email" className="field" autoComplete="email" aria-invalid={!!errors.email} />{err("email")}</div>
            <div className="sm:col-span-2"><label className="label" htmlFor="message">Special requests <span className="normal-case tracking-normal font-normal">(optional)</span></label>
              <textarea id="message" name="message" rows={3} className="field" placeholder="Early check-in, decoration ideas, extra bed…" />{err("message")}</div>
            <div className="hidden" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          </div>
        </fieldset>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-28 bg-ink text-ivory on-dark">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image key={room.image} src={room.image} alt="" fill sizes="384px" className="object-cover rise" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
          <p className="absolute bottom-4 left-6 display text-3xl">{room.name}</p>
        </div>
        <div className="p-6 sm:p-7">
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-ivory/55">Dates</dt><dd>{fmtDate(checkIn)} → {fmtDate(checkOut)}</dd></div>
            <div className="flex justify-between"><dt className="text-ivory/55">Guests</dt><dd>{adults} adult{adults > 1 ? "s" : ""}{children ? `, ${children} child${children > 1 ? "ren" : ""}` : ""} · {roomCount} room{roomCount > 1 ? "s" : ""}</dd></div>
            {occasion && <div className="flex justify-between"><dt className="text-ivory/55">Occasion</dt><dd className="text-gold">{occasion}</dd></div>}
            <div className="hairline !my-5 opacity-40" />
            <div className="flex justify-between"><dt className="text-ivory/55">{inr(room.price)} × {Math.max(nights, 0)} night{nights === 1 ? "" : "s"}{roomCount > 1 ? ` × ${roomCount}` : ""}</dt><dd>{inr(est.base)}</dd></div>
            <div className="flex justify-between"><dt className="text-ivory/55">GST ({Math.round(gstRate(room.price) * 100)}%)</dt><dd>{inr(est.gst)}</dd></div>
            <div className="flex justify-between items-baseline pt-3"><dt className="caps text-ivory/70">Estimated total</dt><dd className="display text-4xl text-gold">{inr(est.total)}</dd></div>
          </dl>
          {formError && <p className="mt-5 border border-red-400/40 bg-red-950/40 text-red-100 text-sm p-3" role="alert">{formError}</p>}
          <button disabled={busy || nights < 1} className="btn btn-gold w-full mt-7">
            {busy ? <><Loader2 size={16} className="animate-spin" aria-hidden /> Sending</> : "Send reservation request"}
          </button>
          <ul className="mt-6 space-y-2 text-xs text-ivory/55">
            <li className="flex gap-2"><Check size={14} className="text-gold shrink-0" aria-hidden /> No payment now — pay at the hotel</li>
            <li className="flex gap-2"><Check size={14} className="text-gold shrink-0" aria-hidden /> Confirmation by call or WhatsApp</li>
            <li className="flex gap-2"><Check size={14} className="text-gold shrink-0" aria-hidden /> Check-in {hotel.checkIn} · Check-out {hotel.checkOut}</li>
          </ul>
        </div>
      </aside>
    </form>
  );
}
