"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Img = { src: string; alt: string };

export default function GalleryGrid({ images }: { images: Img[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  return (
    <>
      <ul className="columns-2 md:columns-3 gap-4 md:gap-6 [&>li]:mb-4 md:[&>li]:mb-6">
        {images.map((im, i) => (
          <li key={im.src} className="break-inside-avoid reveal">
            <button onClick={() => setOpen(i)} className={`block w-full overflow-hidden bg-sand img-zoom ${i % 5 === 0 ? "arch" : ""}`} aria-label={`Open photo: ${im.alt}`}>
              <Image src={im.src} alt={im.alt} width={960} height={1280} sizes="(min-width:768px) 33vw, 50vw" className="w-full h-auto" />
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={ref} onClose={() => setOpen(null)} onClick={(e) => { if (e.target === ref.current) setOpen(null); }} className="m-auto w-full max-w-3xl bg-transparent backdrop:bg-ink/95 p-0 outline-none">
        {open !== null && (
          <div className="relative">
            <Image src={images[open].src} alt={images[open].alt} width={960} height={1280} sizes="90vw" className="mx-auto max-h-[85vh] w-auto object-contain" />
            <p className="mt-4 text-center caps text-ivory/70">{images[open].alt}</p>
            <button onClick={() => setOpen(null)} aria-label="Close" className="absolute top-2 right-2 grid size-10 place-items-center bg-ink/70 text-ivory hover:bg-gold hover:text-ink transition-colors"><X size={20} /></button>
            <button onClick={() => setOpen((open - 1 + images.length) % images.length)} aria-label="Previous" className="absolute left-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center bg-ink/70 text-ivory hover:bg-gold hover:text-ink transition-colors"><ChevronLeft /></button>
            <button onClick={() => setOpen((open + 1) % images.length)} aria-label="Next" className="absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center bg-ink/70 text-ivory hover:bg-gold hover:text-ink transition-colors"><ChevronRight /></button>
          </div>
        )}
      </dialog>
    </>
  );
}
