import { useRef } from 'react';
import { useShop } from '../context/ShopContext.jsx';
import { HERO_PRODUCTS } from '../data/content.js';
import { getProducts } from '../data/products.js';
import { IMG } from '../data/images.js';
import { formatPrice, prefersReducedMotion } from '../utils/format.js';
import Img from '../components/Img.jsx';
import { ArrowRight } from '../components/Icons.jsx';

// Falling marigold petals
const PETALS = Array.from({ length: 18 }, (_, t) => ({
  left: (t * 41 + 7) % 100,
  delay: (t * 1.6) % 16,
  duration: 13 + (t % 6) * 2.4,
  drift: ((t % 7) - 3) * 24,
  scale: 0.65 + (t % 4) * 0.14,
  tilt: (t * 37) % 360,
  tone: ['#FF9E1B', '#F5B53C', '#E4007C'][t % 3],
}));

// String lights bulbs
const BULBS = Array.from({ length: 21 }, (_, t) => {
  const n = t / 20;
  return { left: n * 100, top: 7 + 21 * Math.sin(Math.PI * n) + (t % 3) * 2.2, delay: (t % 7) * 0.55, big: t % 5 === 0 };
});

function Petals() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[7] overflow-hidden" aria-hidden="true">
      {PETALS.map((p, i) => (
        <span key={i} className="petal absolute top-0 block" style={{ left: `${p.left}%`, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s`, '--drift': `${p.drift}px` }}>
          <span className="block h-3 w-2 rounded-[100%_0_100%_0] opacity-80" style={{ background: p.tone, boxShadow: `0 0 10px ${p.tone}55`, transform: `rotate(${p.tilt}deg) scale(${p.scale})` }} />
        </span>
      ))}
    </div>
  );
}

function StringLights() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-[38vh] overflow-hidden" aria-hidden="true">
      <div className="sway absolute inset-x-0 top-0 h-full">
        <svg className="absolute inset-x-0 top-0 h-full w-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 7 Q 25 34 50 12 T 100 9" stroke="#F4EDE1" strokeWidth="0.18" fill="none" vectorEffect="non-scaling-stroke" />
          <path d="M0 19 Q 30 46 60 22 T 100 20" stroke="#F4EDE1" strokeWidth="0.14" fill="none" vectorEffect="non-scaling-stroke" opacity="0.7" />
        </svg>
        {BULBS.map((b, i) => (
          <span key={i} className="absolute -translate-x-1/2" style={{ left: `${b.left}%`, top: `${b.top}%` }}>
            <span
              className="block rounded-full bg-[#FF9E1B]"
              style={{
                height: b.big ? 10 : 7,
                width: b.big ? 10 : 7,
                boxShadow: '0 0 16px 6px rgba(255,158,27,0.55), 0 0 42px 14px rgba(255,158,27,0.18)',
                animation: `glr-flicker ${5 + (i % 4)}s ease-in-out ${b.delay}s infinite`,
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const { setQuickView } = useShop();
  const ref = useRef(null);
  const products = getProducts(HERO_PRODUCTS);

  // Parallax: expose pointer position as --mx/--my (-0.5..0.5)
  const onMouseMove = e => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <section id="top" ref={ref} onMouseMove={onMouseMove} className="relative isolate overflow-hidden">
      <Img src={IMG.hero} alt="Night mercado in East Los Angeles with marigold string lights and handmade art booths" className="absolute inset-0 h-full w-full object-cover" sizes="100vw" priority />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(14,11,10,0.55)_0%,rgba(14,11,10,0.86)_55%,#0E0B0A_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#0E0B0A] to-transparent" />
      <StringLights />
      <Petals />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1500px] flex-col justify-center px-5 pb-16 pt-40 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-4xl text-center">
          <p className="label flex items-center justify-center gap-2.5 text-[#FF9E1B]">
            <span className="node-dot" />Los Angeles · Est. 1998 · 22 Artists
          </p>
          <h1 className="mt-7 font-display text-[clamp(3.1rem,10.5vw,10rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.02em] text-[#F4EDE1]">
            <span className="block overflow-hidden pb-1">
              <span className="rise-word block">Made by hand.</span>
            </span>
            <span className="mt-1 block overflow-hidden pb-2">
              <span className="rise-word inline-block font-serif text-[0.92em] font-normal italic normal-case tracking-[-0.01em] text-[#FF9E1B]" style={{ animationDelay: '0.16s' }}>Rooted</span>{' '}
              <span className="rise-word inline-block" style={{ animationDelay: '0.3s' }}>in LA.</span>
            </span>
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-[17px] leading-relaxed text-[#F4EDE1]/75" style={{ animation: 'glr-rise 1s cubic-bezier(.16,1,.3,1) .45s both' }}>
            One-of-a-kind art you can wear, hang and gift — and every piece helps send local youth to college.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3" style={{ animation: 'glr-rise 1s cubic-bezier(.16,1,.3,1) .55s both' }}>
            <a href="#drop" className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#FF9E1B] px-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A] transition duration-300 hover:shadow-[0_0_0_1px_rgba(255,158,27,0.7),0_18px_50px_-12px_rgba(255,158,27,0.75)]">
              Shop the Mercado<ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="#roots" className="glass-soft inline-flex min-h-[52px] items-center gap-2 rounded-full px-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1] transition duration-300 hover:border-[#FF9E1B]/60 hover:text-[#FF9E1B]">
              See Our Scholarships
            </a>
          </div>
        </div>
        <div className="mt-16 sm:mt-20">
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:justify-center sm:overflow-visible sm:px-0">
            {products.map((p, n) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setQuickView(p)}
                aria-label={`Quick view ${p.name}`}
                className="group relative w-[152px] shrink-0 snap-center sm:w-[168px] lg:w-[188px]"
                style={{
                  transform: `translate3d(calc(var(--mx, 0) * ${(n % 2 === 0 ? 1 : -1) * (10 + n * 5)}px), calc(var(--my, 0) * ${6 + n * 3}px), 0)`,
                  transition: 'transform 500ms cubic-bezier(.16,1,.3,1)',
                }}
              >
                <div className="glass flex aspect-square items-center justify-center overflow-hidden rounded-full p-3 transition duration-500 group-hover:border-[#FF9E1B]/60 group-hover:shadow-[0_0_60px_-10px_rgba(255,158,27,0.6)]">
                  <Img src={p.image} alt={p.name} className="h-full w-full rounded-full object-cover transition duration-700 group-hover:scale-110" sizes="200px" eager />
                </div>
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0E0B0A]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF9E1B] ring-1 ring-[#FF9E1B]/30">
                  {formatPrice(p.price)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
