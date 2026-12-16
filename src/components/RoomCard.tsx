import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/data/hotel";
import { inr } from "@/lib/pricing";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <Link href={`/rooms/${room.slug}`} className="group block reveal">
      <div className="relative aspect-[4/5] overflow-hidden img-zoom bg-sand">
        <Image src={room.image} alt={`${room.name} at Hotel Town Plaza`} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="display text-3xl">{room.name}</h3>
        <span className="caps text-gold-deep">{inr(room.price)}</span>
      </div>
      <p className="mt-2 text-sm text-muted">{room.blurb}</p>
    </Link>
  );
}
