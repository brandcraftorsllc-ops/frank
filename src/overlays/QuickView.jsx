import { useCallback, useEffect, useState } from 'react';
import { useShop } from '../context/ShopContext.jsx';
import { useEscape } from '../hooks/useEscape.js';
import { formatPrice } from '../utils/format.js';
import Img from '../components/Img.jsx';
import { X, Heart } from '../components/Icons.jsx';

const chip = on => (on ? 'bg-white/10 text-[#F4EDE1] ring-1 ring-[#FF9E1B]/70' : 'text-[#F4EDE1]/55 ring-1 ring-white/12 hover:text-[#F4EDE1]');

export default function QuickView() {
  const { quickView: p, setQuickView, addItem, saved, toggleSaved } = useShop();
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');
  const [photo, setPhoto] = useState(0);
  const close = useCallback(() => setQuickView(null), [setQuickView]);

  useEffect(() => {
    if (p) { setColor(p.colors?.[0] || ''); setSize(p.sizes?.[0] || ''); setPhoto(0); }
  }, [p]);
  useEscape(!!p, close);
  if (!p) return null;

  const photos = [p.image, p.altImage].filter(Boolean);
  const isSaved = saved.includes(p.id);

  return (
    <div className="fixed inset-0 z-[85] flex items-end justify-center sm:items-center">
      <button type="button" aria-label="Close quick view" onClick={close} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div role="dialog" aria-modal="true" aria-label={p.name} className="glass-deep bloom relative z-10 max-h-[94vh] w-full overflow-y-auto rounded-t-[28px] sm:max-w-4xl sm:rounded-[28px]">
        <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-black/40 text-[#F4EDE1]/80 ring-1 ring-white/15 backdrop-blur transition hover:text-[#FF9E1B]">
          <X className="h-5 w-5" />
        </button>
        <div className="grid gap-0 sm:grid-cols-2">
          <div className="p-3 sm:p-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-[#1C1411]">
              <Img src={photos[photo]} alt={p.name} sizes="(max-width: 640px) 100vw, 450px" className="absolute inset-0 h-full w-full object-cover" />
              {p.oneOfOne && <span className="absolute left-3 top-3 rounded-full bg-[#E4007C] px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-white">1 of 1</span>}
            </div>
            {photos.length > 1 && (
              <div className="mt-2 flex gap-2">
                {photos.map((src, i) => (
                  <button key={i} type="button" onClick={() => setPhoto(i)} aria-label={`Photo ${i + 1}`} className={`h-16 w-14 overflow-hidden rounded-xl ring-1 transition ${photo === i ? 'ring-[#FF9E1B]' : 'ring-white/15 hover:ring-white/40'}`}>
                    <Img src={src} alt="" sizes="112px" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col p-5 sm:p-7">
            <p className="label text-[9px] text-[#FF9E1B]">{p.category}</p>
            <h3 className="mt-2 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold uppercase leading-[0.9] text-[#F4EDE1]">{p.name}</h3>
            <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4EDE1]/45">by {p.artist}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#F4EDE1]/70">{p.blurb}</p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-[#F4EDE1]/40">{p.materials}</p>
            {p.colors?.length > 0 && (
              <div className="mt-5">
                <p className="label text-[9px] text-[#F4EDE1]/45">Color</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {p.colors.map(c => (
                    <button key={c} type="button" onClick={() => setColor(c)} aria-pressed={color === c} className={`flex min-h-[38px] items-center gap-2 rounded-full px-3 text-[11px] font-medium transition ${chip(color === c)}`}>
                      <span className="h-3 w-3 rounded-full ring-1 ring-white/25" style={{ background: p.colorHex?.[c] || '#6b625c' }} />{c}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {p.sizes?.length > 0 && (
              <div className="mt-4">
                <p className="label text-[9px] text-[#F4EDE1]/45">Size</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {p.sizes.map(s => (
                    <button key={s} type="button" onClick={() => setSize(s)} aria-pressed={size === s} className={`min-h-[38px] rounded-full px-4 text-[11px] font-medium transition ${chip(size === s)}`}>{s}</button>
                  ))}
                </div>
              </div>
            )}
            <div className="mt-auto pt-6">
              <div className="flex items-center justify-between">
                <span className="text-[22px] font-semibold tracking-[0.04em] text-[#FF9E1B]">{formatPrice(p.price)}</span>
                <button type="button" onClick={() => toggleSaved(p.id)} aria-label={isSaved ? 'Remove from saved' : 'Save this piece'} aria-pressed={isSaved} className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/15 transition hover:ring-[#E4007C]/70">
                  <Heart className={`h-4 w-4 ${isSaved ? 'fill-[#E4007C] text-[#E4007C]' : 'text-[#F4EDE1]'}`} />
                </button>
              </div>
              <button type="button" onClick={() => addItem(p, { color, size })} className="mt-4 min-h-[54px] w-full rounded-full bg-[#FF9E1B] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A] transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)]">
                Add to Bolsa
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
