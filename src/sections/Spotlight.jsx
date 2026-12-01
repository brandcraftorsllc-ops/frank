import { useRef } from 'react';
import { useShop } from '../context/ShopContext.jsx';
import { useSectionProgress } from '../hooks/useScrollProgress.js';
import { SPOTLIGHT_SLIDES } from '../data/content.js';
import { getProduct } from '../data/products.js';
import { formatPrice } from '../utils/format.js';
import Img from '../components/Img.jsx';

/** "Only one exists." — pinned scroll story on desktop, swipe carousel on mobile. */
export default function Spotlight() {
  const pinRef = useRef(null);
  const progress = useSectionProgress(pinRef);
  const { addItem } = useShop();
  const product = getProduct('leather-clutch');
  const active = Math.min(SPOTLIGHT_SLIDES.length - 1, Math.floor(progress * SPOTLIGHT_SLIDES.length));

  return (
    <section id="only-one" className="relative bg-[#080606]">
      {/* Desktop: sticky, scroll-driven */}
      <div ref={pinRef} className="relative hidden h-[280vh] lg:block">
        <div className="sticky top-0 z-10 flex h-screen items-center overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_0%,rgba(255,158,27,0.28),transparent_72%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080606] to-transparent" />
          <div className="relative mx-auto grid w-full max-w-[1450px] grid-cols-[1.05fr_0.95fr_0.85fr] items-center gap-10 px-10">
            <div>
              <p className="label flex items-center gap-2.5 text-[#E4007C]"><span className="node-dot" />The spotlight</p>
              <h2 className="mt-5 font-display text-[clamp(3.4rem,7vw,7rem)] font-extrabold uppercase leading-[0.8] text-[#F4EDE1]">
                Only<br /><span className="font-serif italic normal-case tracking-normal text-[#FF9E1B]">one</span><br />Exists.
              </h2>
            </div>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] ring-1 ring-[#FF9E1B]/25">
              {SPOTLIGHT_SLIDES.map((s, i) => (
                <Img
                  key={i}
                  src={s.src}
                  alt={product.name}
                  focalX={s.focalX}
                  focalY={s.focalY}
                  sizes="520px"
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out"
                  style={{ opacity: active === i ? 1 : 0, transform: `scale(${active === i ? 1 + progress * 0.06 : 1.04})` }}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080606]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                {SPOTLIGHT_SLIDES.map((_, i) => (
                  <span key={i} className="h-1 rounded-full transition-all duration-500" style={{ width: active === i ? 26 : 10, background: active === i ? '#FF9E1B' : 'rgba(244,237,225,0.35)' }} />
                ))}
              </div>
            </div>
            <div className="glass rounded-[28px] p-7">
              <span className="rounded-full bg-[#E4007C] px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.2em] text-white">1 of 1</span>
              <h3 className="mt-4 font-display text-[30px] font-bold uppercase leading-none text-[#F4EDE1]">{product.name}</h3>
              <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4EDE1]/45">by {product.artist}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#F4EDE1]/70">{product.blurb}</p>
              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-[#F4EDE1]/40">{product.materials}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-[20px] font-semibold tracking-[0.06em] text-[#FF9E1B]">{formatPrice(product.price)}</span>
                <button type="button" onClick={() => addItem(product, { color: product.colors?.[0] })} className="min-h-[48px] rounded-full bg-[#FF9E1B] px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0B0A] transition hover:shadow-[0_0_32px_rgba(255,158,27,0.75)]">
                  Make It Yours
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet */}
      <div className="relative px-5 py-20 lg:hidden">
        <p className="label flex items-center gap-2.5 text-[#E4007C]"><span className="node-dot" />The spotlight</p>
        <h2 className="mt-4 font-display text-[clamp(2.8rem,12vw,4rem)] font-extrabold uppercase leading-[0.82] text-[#F4EDE1]">
          Only <span className="font-serif italic normal-case text-[#FF9E1B]">one</span> exists.
        </h2>
        <div className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-3 overflow-x-auto">
          {SPOTLIGHT_SLIDES.map((s, i) => (
            <div key={i} className="relative aspect-[4/5] w-[78%] shrink-0 snap-center overflow-hidden rounded-[28px] ring-1 ring-[#FF9E1B]/20">
              <Img src={s.src} alt={product.name} focalX={s.focalX} focalY={s.focalY} sizes="78vw" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          ))}
        </div>
        <div className="glass mt-5 rounded-[28px] p-5">
          <span className="rounded-full bg-[#E4007C] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white">1 of 1</span>
          <h3 className="mt-3 font-display text-[24px] font-bold uppercase leading-none text-[#F4EDE1]">{product.name}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#F4EDE1]/65">{product.blurb}</p>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[18px] font-semibold text-[#FF9E1B]">{formatPrice(product.price)}</span>
            <button type="button" onClick={() => addItem(product, { color: product.colors?.[0] })} className="min-h-[48px] rounded-full bg-[#FF9E1B] px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0B0A]">
              Make It Yours
            </button>
          </div>
        </div>
      </div>

      <div className="relative border-t border-[#FF9E1B]/15 px-5 py-10 sm:px-8">
        <p className="mx-auto max-w-3xl text-center font-serif text-[clamp(1.3rem,2.6vw,2rem)] italic leading-snug text-[#F4EDE1]/80">
          Most of our pieces are one-of-a-kind. When it’s gone, it’s gone.
        </p>
      </div>
    </section>
  );
}
