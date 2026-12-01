import { useShop } from '../context/ShopContext.jsx';
import { getProducts } from '../data/products.js';
import { formatPrice } from '../utils/format.js';
import Drawer from '../components/Drawer.jsx';
import Img from '../components/Img.jsx';
import { X, Heart } from '../components/Icons.jsx';

export default function SavedDrawer() {
  const { savedOpen, setSavedOpen, saved, setQuickView } = useShop();
  const pieces = getProducts(saved);
  const close = () => setSavedOpen(false);
  return (
    <Drawer open={savedOpen} onClose={close} label="Saved pieces">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <p className="label text-[9px] text-[#E4007C]">Saved</p>
            <p className="mt-1 font-display text-2xl font-extrabold uppercase leading-none text-[#F4EDE1]">Your pieces</p>
          </div>
          <button type="button" onClick={close} aria-label="Close saved" className="grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/70 transition hover:bg-white/10"><X className="h-5 w-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {pieces.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-white/5 text-[#E4007C]"><Heart className="h-7 w-7" /></span>
              <p className="mt-5 font-display text-2xl font-extrabold uppercase text-[#F4EDE1]">Nothing saved yet</p>
              <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-[#F4EDE1]/55">Tap the heart on any piece to keep it here while you decide.</p>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {pieces.map(p => (
                <li key={p.id}>
                  <button type="button" onClick={() => { close(); setQuickView(p); }} className="flex w-full items-center gap-3 rounded-2xl bg-white/[0.03] p-2.5 text-left transition hover:bg-white/[0.06]">
                    <Img src={p.image} alt={p.name} sizes="112px" className="h-16 w-14 shrink-0 rounded-xl object-cover" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-[15px] font-bold uppercase text-[#F4EDE1]">{p.name}</span>
                      <span className="mt-0.5 block text-[11px] uppercase tracking-[0.14em] text-[#F4EDE1]/40">by {p.artist}</span>
                    </span>
                    <span className="text-[13px] font-semibold text-[#FF9E1B]">{formatPrice(p.price)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Drawer>
  );
}
