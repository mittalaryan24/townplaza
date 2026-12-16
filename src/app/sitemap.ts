import type { MetadataRoute } from "next";
import { rooms, SITE_URL } from "@/data/hotel";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/rooms", "/celebrations", "/gallery", "/about", "/contact", "/faq", "/book", "/policies/terms", "/policies/privacy", "/policies/cancellation"];
  return [...pages, ...rooms.map((r) => `/rooms/${r.slug}`)].map((p) => ({ url: SITE_URL + p, changeFrequency: "weekly", priority: p === "" ? 1 : 0.7 }));
}
