import Image from "next/image";

/** Editorial page header used by inner pages. */
export default function PageHero({ eyebrow, title, italic, intro, image }: { eyebrow: string; title: string; italic?: string; intro?: string; image?: string }) {
  return (
    <section className="relative bg-ink text-ivory on-dark overflow-hidden grain">
      {image && (
        <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-3 opacity-35" aria-hidden>
          <div className="relative hidden md:block" />
          <div className="relative"><Image src={image} alt="" fill sizes="(min-width:768px) 34vw, 100vw" className="object-cover kb" /></div>
          <div className="relative hidden md:block" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/70" aria-hidden />
      <div className="relative container-x py-24 md:py-32 text-center">
        <p className="eyebrow rise">{eyebrow}</p>
        <h1 className="display text-5xl sm:text-7xl mt-5 rise" style={{ animationDelay: ".15s" }}>{title}{italic && <> <em className="text-gold">{italic}</em></>}</h1>
        {intro && <p className="lede mt-6 max-w-xl mx-auto rise" style={{ animationDelay: ".3s" }}>{intro}</p>}
      </div>
    </section>
  );
}
