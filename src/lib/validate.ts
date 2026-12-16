import { z } from "zod";
import { hotel, rooms } from "@/data/hotel";
import { nightsBetween, todayIST } from "./pricing";

const phone = z
  .string()
  .transform((s) => s.replace(/[\s\-()]/g, ""))
  .refine((s) => /^(\+?91|0)?[6-9]\d{9}$/.test(s), "Enter a valid 10-digit Indian mobile number")
  .transform((s) => s.replace(/^(\+?91|0)/, ""));

const optionalText = (max: number) =>
  z
    .string()
    .max(max, `Please keep this under ${max} characters`)
    .optional()
    .transform((s) => (s && s.trim() ? s.trim() : null));

const base = {
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone,
  email: z
    .string()
    .trim()
    .max(120)
    .optional()
    .transform((s) => (s ? s : null))
    .refine((s) => s === null || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s), "Enter a valid email"),
  website: z.string().optional(), // honeypot
};

const slugs = rooms.map((r) => r.slug);

export const bookingSchema = z
  .object({
    ...base,
    roomSlug: z.string().refine((s) => slugs.includes(s), "Please choose a room"),
    checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a check-in date"),
    checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a check-out date"),
    adults: z.coerce.number().int().min(1).max(6),
    children: z.coerce.number().int().min(0).max(4),
    rooms: z.coerce.number().int().min(1).max(hotel.maxRooms),
    occasion: optionalText(60),
    message: optionalText(500),
  })
  .superRefine((v, ctx) => {
    if (v.checkIn < todayIST()) ctx.addIssue({ code: "custom", path: ["checkIn"], message: "Check-in can't be in the past" });
    const n = nightsBetween(v.checkIn, v.checkOut);
    if (n < 1) ctx.addIssue({ code: "custom", path: ["checkOut"], message: "Check-out must be after check-in" });
    if (n > hotel.maxNights)
      ctx.addIssue({ code: "custom", path: ["checkOut"], message: `Maximum stay is ${hotel.maxNights} nights — please call us` });
    const room = rooms.find((r) => r.slug === v.roomSlug);
    if (room && v.adults > room.maxAdults * v.rooms)
      ctx.addIssue({ code: "custom", path: ["adults"], message: `${room.name} fits ${room.maxAdults} adults per room — add rooms or pick a bigger room` });
  });

export const enquirySchema = z.object({
  ...base,
  message: z.string().trim().min(5, "Please write a short message").max(800),
});
