import Image from "next/image";

/** Crown + wordmark. `stacked` = centred crown above the name (header / footer). */
export default function Logo({ stacked = false, light = true }: { stacked?: boolean; light?: boolean }) {
  const text = light ? "text-ivory" : "text-ink";
  if (stacked)
    return (
      <span className="flex flex-col items-center gap-1.5">
        <Image src="/images/logo-crown.png" alt="" width={44} height={26} priority style={{ width: 44, height: "auto" }} />
        <span className={`display text-[1.05rem] sm:text-[1.2rem] tracking-[0.34em] uppercase leading-none ${text}`}>Town Plaza</span>
        <span className="text-[0.52rem] tracking-[0.5em] uppercase text-gold leading-none">Hotel · Delhi</span>
      </span>
    );
  return (
    <span className="inline-flex items-center gap-3">
      <Image src="/images/logo-crown.png" alt="" width={54} height={32} style={{ width: 54, height: "auto" }} />
      <span className="leading-none">
        <span className={`block display text-2xl tracking-[0.28em] uppercase ${text}`}>Town Plaza</span>
        <span className="block mt-1.5 text-[0.55rem] tracking-[0.5em] uppercase text-gold">Hotel · Delhi</span>
      </span>
    </span>
  );
}
