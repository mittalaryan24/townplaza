import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { countsByStatus, listBookings, setStatus, type Booking } from "@/lib/db";
import { getRoom } from "@/data/hotel";
import { fmtDate, inr } from "@/lib/pricing";

export const metadata: Metadata = { title: "Admin — Requests", robots: { index: false } };
export const dynamic = "force-dynamic";

const STATUSES = ["new", "confirmed", "completed", "cancelled"] as const;
const tone: Record<string, string> = { new: "bg-gold text-ink", confirmed: "bg-green-100 text-green-900", completed: "bg-line text-ink", cancelled: "bg-red-100 text-red-900" };

async function update(formData: FormData) {
  "use server";
  if (!(await isAdmin())) redirect("/admin/login");
  const id = Number(formData.get("id"));
  const status = String(formData.get("status")) as Booking["status"];
  if (Number.isInteger(id) && (STATUSES as readonly string[]).includes(status)) setStatus(id, status);
  revalidatePath("/admin");
}

export default async function Admin({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const filter = (await searchParams).status ?? "all";
  const rows = listBookings(filter);
  const counts = countsByStatus();
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div className="container-x py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold">Booking requests & enquiries</h1>
        <div className="flex gap-2">
          <a href="/admin/export" className="btn btn-outline !min-h-10 text-sm">Export CSV</a>
          <form action="/api/admin/logout" method="post"><button className="btn btn-dark !min-h-10 text-sm">Sign out</button></form>
        </div>
      </div>

      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Filter">
        {[["all", `All (${total})`], ...STATUSES.map((s) => [s, `${s[0].toUpperCase() + s.slice(1)} (${counts[s] ?? 0})`])].map(([k, l]) => (
          <Link key={k} href={`/admin?status=${k}`} className={`rounded-full px-4 py-1.5 text-sm border ${filter === k ? "bg-ink text-white border-ink" : "bg-white border-line"}`}>{l}</Link>
        ))}
      </nav>

      {rows.length === 0 ? <p className="mt-10 text-muted">Nothing here yet.</p> : (
        <div className="mt-6 space-y-3">
          {rows.map((b) => {
            const room = b.room_slug ? getRoom(b.room_slug) : null;
            return (
              <article key={b.id} className="card p-4 sm:p-5 grid gap-3 md:grid-cols-[1fr_auto] items-start">
                <div className="space-y-1 text-sm">
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-base">{b.name}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone[b.status]}`}>{b.status}</span>
                    <span className="text-xs text-muted">{b.type === "enquiry" ? "Enquiry" : "Booking"} · {b.ref} · {b.created_at} UTC</span>
                  </p>
                  <p><a className="underline" href={`tel:+91${b.phone}`}>+91 {b.phone}</a>{b.email && <> · <a className="underline" href={`mailto:${b.email}`}>{b.email}</a></>} · <a className="underline" href={`https://wa.me/91${b.phone}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
                  {b.type === "booking" && b.check_in && (
                    <p className="text-muted">{room?.name ?? b.room_slug} × {b.rooms} · {fmtDate(b.check_in)} → {fmtDate(b.check_out!)} · {b.adults} adults{b.children ? `, ${b.children} children` : ""}{b.est_total != null && <> · est. {inr(b.est_total)}</>}</p>
                  )}
                  {b.occasion && <p>Occasion: <strong>{b.occasion}</strong></p>}
                  {b.message && <p className="text-muted whitespace-pre-wrap">“{b.message}”</p>}
                </div>
                <form action={update} className="flex gap-2">
                  <input type="hidden" name="id" value={b.id} />
                  <label className="sr-only" htmlFor={`s${b.id}`}>Status</label>
                  <select id={`s${b.id}`} name="status" defaultValue={b.status} className="field !min-h-10 !py-1.5 text-sm">{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
                  <button className="btn btn-dark !min-h-10 !py-1.5 text-sm">Save</button>
                </form>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
