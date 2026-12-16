import Image from "next/image";
import BookingBar from "./BookingBar";

/**
 * Triptych hero: three portrait panels crossfading with a slow Ken Burns drift.
 * Portrait phone photos are never stretched beyond their native width.
 */
const panels: [string, string][] = [
  ["/images/room-damask.jpg", "/images/room-navy.jpg"],
  ["/images/room-romantic.jpg", "/images/room-teal.jpg"],
  ["/images/room-hexagon.jpg", "/images/room-classic.jpg"],
];

export default function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[680px] bg-ink text-ivory on-dark overflow-hidden grain" aria-label="Welcome">
      <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-3 gap-px bg-ink" aria-hidden>
        {panels.map(([a, b], i) => (
          <div key={a} className={`relative overflow-hidden ${i === 1 ? "" : "hidden md:block"}`}>
            <Image src={a} alt="" fill priority={i === 1} sizes="(min-width:768px) 34vw, 100vw" className="object-cover kb" style={{ animationDelay: `${-i * 6}s` }} />
            <Image src={b} alt="" fill sizes="(min-width:768px) 34vw, 100vw" className="object-cover kb-xfade" style={{ animationDelay: `${-i * 4.6}s, ${-i * 4.6}s` }} />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,12,10,.35),rgba(14,12,10,.85))]" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" aria-hidden />

      <div className="relative z-10 h-full container-x flex flex-col items-center justify-center text-center pb-40 md:pb-32">
        <p className="eyebrow rise" style={{ animationDelay: ".2s" }}>Uttam Nagar · West Delhi</p>
        <h1 className="display mt-6 text-[3.6rem] leading-[0.95] sm:text-8xl lg:text-[8.5rem]">
          <span className="block rise" style={{ animationDelay: ".35s" }}>Every night,</span>
          <em className="block text-gold rise" style={{ animationDelay: ".55s" }}>crowned.</em>
        </h1>
        <p className="lede mt-7 max-w-md rise" style={{ animationDelay: ".8s" }}>Designer air-conditioned rooms, each with its own mood. Reserve in a minute — pay only when you arrive.</p>
      </div>

      <div className="absolute z-20 inset-x-0 bottom-0 pb-6 md:pb-10 rise" style={{ animationDelay: "1s" }}>
        <div className="container-x"><BookingBar /></div>
      </div>
      <div className="hidden md:flex absolute z-20 right-10 bottom-36 flex-col items-center gap-3 text-ivory/50" aria-hidden>
        <span className="caps [writing-mode:vertical-rl]">Scroll</span>
        <span className="block h-14 w-px bg-ivory/20 overflow-hidden"><span className="block h-full w-px bg-gold scrollcue" /></span>
      </div>
    </section>
  );
}
