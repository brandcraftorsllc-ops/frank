import { MARQUEE_TOP, MARQUEE_BOTTOM } from '../data/content.js';

function MarqueeRow({ items, italic = false }) {
  const loop = [...items, ...items, ...items, ...items];
  const text = italic
    ? 'font-serif text-[clamp(1.6rem,3.4vw,2.9rem)] italic'
    : 'font-display text-[clamp(2rem,4.6vw,4rem)] font-extrabold uppercase tracking-[-0.01em]';
  return (
    <div className="flex w-max" style={{ willChange: 'transform' }}>
      <div className="flex items-center">
        {loop.map((item, i) => (
          <span key={`${item}-${i}`} className={`inline-flex items-center gap-6 px-6 ${text}`} aria-hidden={i >= items.length ? 'true' : undefined}>
            {item}
            <span className={italic ? 'text-[#0E0B0A]/50' : 'text-[#E4007C]'}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="relative overflow-hidden bg-[#FF9E1B] py-5 text-[#0E0B0A] sm:py-7" aria-label="What we make">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_50%_50%,rgba(255,255,255,0.25),transparent_70%)]" />
      <div className="relative flex overflow-hidden">
        <div className="marquee-left flex"><MarqueeRow items={MARQUEE_TOP} /></div>
      </div>
      <div className="relative mt-1 flex overflow-hidden border-t border-[#0E0B0A]/15 pt-1">
        <div className="marquee-right flex"><MarqueeRow items={MARQUEE_BOTTOM} italic /></div>
      </div>
    </section>
  );
}
