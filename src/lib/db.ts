import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

export type Booking = {
  id: number;
  ref: string;
  type: "booking" | "enquiry";
  name: string;
  phone: string;
  email: string | null;
  room_slug: string | null;
  check_in: string | null;
  check_out: string | null;
  adults: number;
  children: number;
  rooms: number;
  occasion: string | null;
  message: string | null;
  est_total: number | null;
  status: "new" | "confirmed" | "cancelled" | "completed";
  created_at: string;
};

const g = globalThis as unknown as { __db?: Database.Database };

export function db(): Database.Database {
  if (g.__db) return g.__db;
  const dir = path.join(process.cwd(), "data");
  fs.mkdirSync(dir, { recursive: true });
  const d = new Database(path.join(dir, "hotel.db"));
  d.pragma("journal_mode = WAL");
  d.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ref TEXT UNIQUE NOT NULL,
      type TEXT NOT NULL DEFAULT 'booking',
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      room_slug TEXT,
      check_in TEXT,
      check_out TEXT,
      adults INTEGER NOT NULL DEFAULT 1,
      children INTEGER NOT NULL DEFAULT 0,
      rooms INTEGER NOT NULL DEFAULT 1,
      occasion TEXT,
      message TEXT,
      est_total INTEGER,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status, created_at);
  `);
  g.__db = d;
  return d;
}

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function makeRef(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  let tail = "";
  for (let i = 0; i < 5; i++) tail += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  return `TP${yy}${mm}${dd}-${tail}`;
}

export type NewBooking = Omit<Booking, "id" | "ref" | "status" | "created_at">;

export function insertBooking(b: NewBooking): string {
  const d = db();
  const stmt = d.prepare(
    `INSERT INTO bookings (ref,type,name,phone,email,room_slug,check_in,check_out,adults,children,rooms,occasion,message,est_total)
     VALUES (@ref,@type,@name,@phone,@email,@room_slug,@check_in,@check_out,@adults,@children,@rooms,@occasion,@message,@est_total)`,
  );
  for (let attempt = 0; attempt < 5; attempt++) {
    const ref = makeRef();
    try {
      stmt.run({ ...b, ref });
      return ref;
    } catch (e) {
      if (!String(e).includes("UNIQUE")) throw e;
    }
  }
  throw new Error("Could not generate a unique reference");
}

export function getByRef(ref: string): Booking | undefined {
  return db().prepare("SELECT * FROM bookings WHERE ref = ?").get(ref) as Booking | undefined;
}

export function listBookings(status?: string): Booking[] {
  if (status && status !== "all") {
    return db().prepare("SELECT * FROM bookings WHERE status = ? ORDER BY id DESC LIMIT 500").all(status) as Booking[];
  }
  return db().prepare("SELECT * FROM bookings ORDER BY id DESC LIMIT 500").all() as Booking[];
}

export function countsByStatus(): Record<string, number> {
  const rows = db().prepare("SELECT status, COUNT(*) c FROM bookings GROUP BY status").all() as { status: string; c: number }[];
  return Object.fromEntries(rows.map((r) => [r.status, r.c]));
}

export function setStatus(id: number, status: Booking["status"]) {
  db().prepare("UPDATE bookings SET status = ? WHERE id = ?").run(status, id);
}
