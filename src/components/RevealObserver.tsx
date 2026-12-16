"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Adds `.in` to every `.reveal` element as it scrolls into view. Re-scans on route change. */
export default function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const scan = () => document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    scan();
    const t = setTimeout(scan, 300);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [pathname]);
  return null;
}
