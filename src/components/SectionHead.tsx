export default function SectionHead({ eyebrow, title, italic, intro, center = false, className = "" }: { eyebrow: string; title: string; italic?: string; intro?: string; center?: boolean; className?: string }) {
  return (
    <div className={`reveal max-w-3xl ${center ? "mx-auto text-center" : ""} ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display text-5xl sm:text-6xl mt-4">{title}{italic && <> <em className="text-gold-deep [.on-dark_&]:text-gold">{italic}</em></>}</h2>
      {intro && <p className={`lede mt-5 ${center ? "mx-auto" : ""} max-w-xl`}>{intro}</p>}
    </div>
  );
}
