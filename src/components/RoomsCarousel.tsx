"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Room } from "@/data/hotel";
import { inr } from "@/lib/pricing";

export default function RoomsCarousel({ rooms }: { rooms: Room[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const el = track.current; if (!el) return;
    const on = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      setIdx(Math.min(rooms.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + 24))));
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, [rooms.length]);

  const go = (d: number) => {
    const el = track.current; const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: d * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <div>
      <ul ref={track} className="no-bar flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth px-5 md:px-10 pb-2 [scroll-padding-inline:1.25rem] md:[scroll-padding-inline:2.5rem]">
        {rooms.map((r, i) => (
          <li key={r.slug} className="snap-start shrink-0 w-[78vw] sm:w-[46vw] lg:w-[29vw]">
            <Link href={`/rooms/${r.slug}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden img-zoom bg-ink-2">
                <Image src={r.image} alt={`${r.name} at Hotel Town Plaza`} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 46vw, 78vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <span className="absolute top-5 left-5 caps text-ivory/80">0{i + 1}</span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                  <h3 className="display text-3xl sm:text-4xl">{r.name}</h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="caps text-gold">From {inr(r.price)}</span>
                    <span className="caps flex items-center gap-2 translate-x-[-8px] opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">Discover <ArrowRight size={14} /></span>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="container-x mt-8 flex items-center justify-between">
        <p className="caps flex items-center gap-4 tabular-nums"><span>0{idx + 1}</span><span className="block h-px w-16 bg-current/30 relative overflow-hidden"><span className="absolute inset-y-0 left-0 bg-gold transition-all duration-500" style={{ width: `${((idx + 1) / rooms.length) * 100}%` }} /></span><span className="opacity-50">0{rooms.length}</span></p>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} className="grid size-12 place-items-center border border-current/25 hover:bg-ink hover:text-ivory transition-colors" aria-label="Previous rooms"><ArrowLeft size={18} strokeWidth={1.3} /></button>
          <button onClick={() => go(1)} className="grid size-12 place-items-center border border-current/25 hover:bg-ink hover:text-ivory transition-colors" aria-label="Next rooms"><ArrowRight size={18} strokeWidth={1.3} /></button>
        </div>
      </div>
    </div>
  );
}
