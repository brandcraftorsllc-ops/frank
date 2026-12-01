import { useRef, useState } from 'react';
import { PRODUCTS, FILTERS } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';

export default function TheDrop() {
  const [filter, setFilter] = useState('all');
  const railRef = useRef(null);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false });
  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  // Mouse drag-to-scroll (touch uses native scrolling)
  const onPointerDown = e => {
    const el = railRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    drag.current = { down: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false };
  };
  const onPointerMove = e => {
    const el = railRef.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 6) drag.current.moved = true;
    el.scrollLeft = drag.current.startScroll - dx;
  };
  const endDrag = () => { drag.current.down = false; };

  return (
    <section id="drop" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8">
        <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="label flex items-center gap-2.5 text-[#FF9E1B]"><span className="node-dot" />New &amp; featured</p>
            <h2 className="mt-4 font-display text-[clamp(3rem,7vw,6rem)] font-extrabold uppercase leading-[0.84] text-[#F4EDE1]">
              The <span className="font-serif italic normal-case tracking-normal text-[#FF9E1B]">drop.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter pieces">
            {FILTERS.map(f => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={`min-h-[44px] rounded-full px-5 text-[11px] font-semibold uppercase tracking-[0.16em] transition ${filter === f.id ? 'bg-[#FF9E1B] text-[#0E0B0A] shadow-[0_0_28px_-6px_rgba(255,158,27,0.8)]' : 'glass-soft text-[#F4EDE1]/70 hover:text-[#FF9E1B]'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div
        ref={railRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={e => { if (drag.current.moved) { e.stopPropagation(); e.preventDefault(); drag.current.moved = false; } }}
        onDragStart={e => e.preventDefault()}
        className="no-scrollbar relative z-10 mt-12 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 active:cursor-grabbing sm:px-8 lg:px-[max(2rem,calc((100vw_-_1500px)/2_+_2rem))]"
      >
        {list.map(p => <ProductCard key={p.id} product={p} className="w-[286px] shrink-0 snap-start sm:w-[330px]" />)}
        <span className="w-2 shrink-0" />
      </div>
      <p className="relative z-10 mx-auto max-w-[1500px] px-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F4EDE1]/30 sm:px-8">Drag or swipe to browse the table</p>
    </section>
  );
}
