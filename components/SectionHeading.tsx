export default function SectionHeading({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      {eyebrow && <div className="uppercase tracking-widest text-gold-300/80 text-xs mb-2">{eyebrow}</div>}
      <h2 className="display-font text-3xl md:text-4xl gold-text">{title}</h2>
      {subtitle && <p className="text-white/80 mt-3">{subtitle}</p>}
    </div>
  );
}
