import { Plus } from "lucide-react";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 display text-2xl sm:text-[1.7rem] leading-snug [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus size={20} strokeWidth={1.2} className="shrink-0 text-gold-deep transition-transform duration-500 group-open:rotate-45" aria-hidden />
          </summary>
          <p className="pb-7 pr-10 text-muted leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
