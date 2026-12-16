"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone, X } from "lucide-react";
import Logo from "./Logo";
import { hotel } from "@/data/hotel";

export const nav = [
  { href: "/rooms", label: "Rooms & Suites", img: "/images/room-hexagon.jpg" },
  { href: "/celebrations", label: "Celebrations", img: "/images/room-romantic.jpg" },
  { href: "/gallery", label: "Gallery", img: "/images/room-teal.jpg" },
  { href: "/about", label: "Our Story", img: "/images/signboard.jpg" },
  { href: "/contact", label: "Contact & Location", img: "/images/room-navy.jpg" },
];

export default function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const solid = !overHero || scrolled;
  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ease-[var(--ease-lux)] ${solid ? "bg-ink/92 backdrop-blur-xl border-b border-white/8 py-2.5" : "bg-gradient-to-b from-black/55 to-transparent py-5"}`}>
        <div className="container-x grid grid-cols-[1fr_auto_1fr] items-center">
          <button onClick={() => setOpen(true)} className="justify-self-start group flex items-center gap-3 text-ivory" aria-label="Open menu" aria-expanded={open}>
            <span className="flex flex-col gap-[5px]">
              <span className="block h-px w-7 bg-current transition-all group-hover:w-5" />
              <span className="block h-px w-5 bg-current transition-all group-hover:w-7" />
            </span>
            <span className="caps hidden sm:inline">Menu</span>
          </button>
          <Link href="/" aria-label={`${hotel.name} home`} className={`transition-transform duration-700 ${solid ? "scale-90" : ""}`}><Logo stacked /></Link>
          <div className="justify-self-end flex items-center gap-5">
            <a href={`tel:${hotel.phones[0].tel}`} className="hidden xl:inline-flex items-center gap-2 caps text-ivory/80 hover:text-gold transition-colors"><Phone size={13} aria-hidden /> {hotel.phones[0].display}</a>
            <Link href="/book" className={`btn !min-h-10 !px-5 hidden sm:inline-flex ${solid ? "btn-gold" : "btn-line text-ivory btn-line-light"}`}>Reserve</Link>
            <a href={`tel:${hotel.phones[0].tel}`} className="sm:hidden text-ivory" aria-label="Call the hotel"><Phone size={20} /></a>
          </div>
        </div>
      </header>
      {/* spacer for non-hero pages */}
      {!overHero && <div className="h-[5.25rem]" aria-hidden />}

      {/* Full-screen menu */}
      <div className={`fixed inset-0 z-[60] bg-ink text-ivory on-dark transition-[opacity,visibility] duration-700 ease-[var(--ease-lux)] ${open ? "opacity-100 visible" : "opacity-0 invisible"}`} role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open}>
        <div className="grid h-full lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col px-6 sm:px-12 lg:px-20 py-8 overflow-y-auto">
            <div className="flex items-center justify-between">
              <button onClick={() => setOpen(false)} className="flex items-center gap-3 caps text-ivory" aria-label="Close menu" tabIndex={open ? 0 : -1}><X size={22} strokeWidth={1.2} /> Close</button>
              <Link href="/book" className="btn btn-gold !min-h-10 !px-5" tabIndex={open ? 0 : -1}>Reserve</Link>
            </div>
            <nav className="my-auto py-10" aria-label="Main">
              <ul className="space-y-1">
                <li><Link href="/" tabIndex={open ? 0 : -1} className="group flex items-baseline gap-5 display text-4xl sm:text-6xl hover:text-gold transition-colors"><span className="font-sans text-xs tracking-[0.3em] text-gold/70">00</span><span className="group-hover:italic">Home</span></Link></li>
                {nav.map((n, i) => (
                  <li key={n.href} onMouseEnter={() => setHover(i)} style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }} className={`transition-all duration-700 ease-[var(--ease-lux)] ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
                    <Link href={n.href} tabIndex={open ? 0 : -1} className="group flex items-baseline gap-5 display text-4xl sm:text-6xl hover:text-gold transition-colors">
                      <span className="font-sans text-xs tracking-[0.3em] text-gold/70">0{i + 1}</span>
                      <span className="group-hover:italic">{n.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="grid sm:grid-cols-2 gap-6 text-sm text-ivory/65 border-t border-white/10 pt-6">
              <div>
                <p className="eyebrow mb-2">Reservations</p>
                {hotel.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} tabIndex={open ? 0 : -1} className="block hover:text-gold">{p.display}</a>)}
              </div>
              <div>
                <p className="eyebrow mb-2">Address</p>
                <p>{hotel.address.line}, {hotel.address.city} {hotel.address.pin}</p>
              </div>
            </div>
          </div>
          <div className="relative hidden lg:block overflow-hidden">
            {nav.map((n, i) => (
              <Image key={n.img} src={n.img} alt="" fill sizes="45vw" className={`object-cover transition-all duration-[1400ms] ease-[var(--ease-lux)] ${hover === i ? "opacity-100 scale-100" : "opacity-0 scale-110"}`} />
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/20 to-transparent" />
          </div>
        </div>
      </div>
    </>
  );
}
