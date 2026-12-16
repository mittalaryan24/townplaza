import Image from "next/image";
/** Small crown ornament flanked by gold hairlines. */
export default function Crown({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-5 ${className}`} aria-hidden>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
      <Image src="/images/logo-crown.png" alt="" width={34} height={20} style={{ width: 34, height: "auto" }} />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
    </div>
  );
}
