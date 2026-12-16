import { todayIST } from "@/lib/pricing";

/** Glass availability bar (GET → /book). Works without JavaScript. */
export default function BookingBar() {
  return (
    <form action="/book" method="get" className="glass grid grid-cols-2 md:grid-cols-[1fr_1fr_.8fr_.8fr_auto] items-end gap-x-6 gap-y-4 p-5 md:p-6 md:pl-8">
      <div><label className="label" htmlFor="b-in">Arrival</label><input id="b-in" name="checkIn" type="date" min={todayIST()} defaultValue={todayIST()} className="field" required /></div>
      <div><label className="label" htmlFor="b-out">Departure</label><input id="b-out" name="checkOut" type="date" min={todayIST(1)} defaultValue={todayIST(1)} className="field" required /></div>
      <div className="hidden md:block"><label className="label" htmlFor="b-ad">Guests</label>
        <select id="b-ad" name="adults" className="field" defaultValue="2">{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n > 1 ? "Adults" : "Adult"}</option>)}</select></div>
      <div className="hidden md:block"><label className="label" htmlFor="b-rm">Rooms</label>
        <select id="b-rm" name="rooms" className="field" defaultValue="1">{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} {n > 1 ? "Rooms" : "Room"}</option>)}</select></div>
      <button className="btn btn-gold col-span-2 md:col-span-1 w-full md:w-auto">Check availability</button>
    </form>
  );
}
