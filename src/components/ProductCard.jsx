import { memo, useState } from 'react';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice, prefersReducedMotion } from '../utils/format.js';
import Img from './Img.jsx';
import { Heart } from './Icons.jsx';

/** Product tile used in "The drop" rail — 3D tilt on hover, hover-swap image. */
function ProductCard({ product, className = '' }) {
  const { setQuickView, addItem, saved, toggleSaved } = useShop();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const isSaved = saved.includes(product.id);

  const onMouseMove = e => {
    if (prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -7, y: ((e.clientX - r.left) / r.width - 0.5) * 9 });
  };

  return (
    <article
      onMouseMove={onMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      className={`glass r28 group flex flex-col p-3 transition-transform duration-300 ${className}`}
    >
      <div className="relative">
        <button type="button" onClick={() => setQuickView(product)} className="block w-full overflow-hidden rounded-[20px]" aria-label={`Quick view ${product.name}`}>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#1C1411]">
            <Img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover transition duration-[900ms] group-hover:scale-[1.05]" sizes="330px" />
            <Img src={product.altImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-[900ms] group-hover:opacity-100" sizes="330px" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B0A]/70 via-transparent to-transparent" />
          </div>
        </button>
        {product.oneOfOne && (
          <span className="absolute left-3 top-3 rounded-full bg-[#E4007C] px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-white">1 of 1</span>
        )}
        <button
          type="button"
          onClick={() => toggleSaved(product.id)}
          aria-label={isSaved ? 'Remove from saved' : 'Save this piece'}
          aria-pressed={isSaved}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-black/45 ring-1 ring-white/15 backdrop-blur-md transition hover:ring-[#E4007C]/70"
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-[#E4007C] text-[#E4007C]' : 'text-[#F4EDE1]'}`} />
        </button>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-1 pt-4">
        <h3 className="font-display text-[22px] font-bold uppercase leading-[0.95] tracking-tight text-[#F4EDE1]">{product.name}</h3>
        <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4EDE1]/45">by {product.artist}</p>
        {product.colors?.length > 0 && (
          <div className="mt-3 flex items-center gap-1.5">
            {product.colors.slice(0, 5).map(c => (
              <span key={c} title={c} className="h-3 w-3 rounded-full ring-1 ring-white/25" style={{ background: product.colorHex?.[c] || '#6b625c' }} />
            ))}
          </div>
        )}
        <div className="mt-auto pt-4">
          <span className="text-[15px] font-semibold tracking-[0.08em] text-[#FF9E1B]">{formatPrice(product.price)}</span>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setQuickView(product)} className="min-h-[44px] rounded-full border border-[#F4EDE1]/20 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4EDE1]/80 transition hover:border-[#FF9E1B]/60 hover:text-[#FF9E1B]">
              Quick View
            </button>
            <button type="button" onClick={() => addItem(product, { color: product.colors?.[0], size: product.sizes?.[0] })} className="min-h-[44px] rounded-full bg-[#FF9E1B] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0E0B0A] transition hover:shadow-[0_0_26px_rgba(255,158,27,0.7)]">
              Add to Bolsa
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
