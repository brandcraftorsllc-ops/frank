import { useCallback, useEffect, useState } from 'react';
import { useShop } from '../context/ShopContext.jsx';
import { useEscape } from '../hooks/useEscape.js';
import { PRODUCTS } from '../data/products.js';
import { formatPrice } from '../utils/format.js';
import Img from '../components/Img.jsx';
import { Search, X } from '../components/Icons.jsx';

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen, setQuickView } = useShop();
  const [q, setQ] = useState('');
  const close = useCallback(() => setSearchOpen(false), [setSearchOpen]);
  useEffect(() => { if (!searchOpen) setQ(''); }, [searchOpen]);
  useEscape(searchOpen, close);
  if (!searchOpen) return null;

  const term = q.trim().toLowerCase();
  const results = term ? PRODUCTS.filter(p => `${p.name} ${p.artist} ${p.category}`.toLowerCase().includes(term)) : PRODUCTS.slice(0, 4);

  return (
    <div className="fixed inset-0 z-[85] flex items-start justify-center pt-24 sm:pt-32">
      <button type="button" aria-label="Close search" onClick={close} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div role="dialog" aria-modal="true" aria-label="Search the mercado" className="glass-deep bloom relative z-10 mx-4 w-full max-w-xl rounded-[28px] p-4">
        <div className="flex items-center gap-3 rounded-2xl bg-white/[0.05] px-4 ring-1 ring-white/12 focus-within:ring-[#FF9E1B]/60">
          <Search className="h-4 w-4 shrink-0 text-[#FF9E1B]" />
          <input autoFocus aria-label="Search pieces" value={q} onChange={e => setQ(e.target.value)} placeholder="Search tiles, tees, leather…" className="min-h-[52px] w-full bg-transparent text-[15px] text-[#F4EDE1] outline-none placeholder:text-[#F4EDE1]/30" />
          <button type="button" onClick={close} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full text-[#F4EDE1]/50 hover:text-[#F4EDE1]"><X className="h-4 w-4" /></button>
        </div>
        <ul className="mt-3 max-h-[52vh] space-y-1.5 overflow-y-auto">
          {results.length === 0 && <li className="px-3 py-6 text-center text-[14px] text-[#F4EDE1]/50">Nothing by that name yet — try “tile” or “tee”.</li>}
          {results.map(p => (
            <li key={p.id}>
              <button type="button" onClick={() => { close(); setQuickView(p); }} className="flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition hover:bg-white/5">
                <Img src={p.image} alt={p.name} sizes="96px" className="h-14 w-12 shrink-0 rounded-xl object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-[15px] font-bold uppercase text-[#F4EDE1]">{p.name}</span>
                  <span className="mt-0.5 block text-[10px] uppercase tracking-[0.14em] text-[#F4EDE1]/40">{p.artist}</span>
                </span>
                <span className="text-[13px] font-semibold text-[#FF9E1B]">{formatPrice(p.price)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
