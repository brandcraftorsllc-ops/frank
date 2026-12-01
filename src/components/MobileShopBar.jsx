import { useShop } from '../context/ShopContext.jsx';
import { ShoppingBag } from './Icons.jsx';

/** Floating bottom bar (below 1024px): Shop + Bolsa (count). */
export default function MobileShopBar() {
  const { count, setCartOpen } = useShop();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 lg:hidden">
      <div className="glass mx-auto flex max-w-md items-center gap-2 rounded-full p-1.5">
        <a href="#drop" className="min-h-[48px] flex-1 rounded-full bg-[#FF9E1B] text-center text-[11px] font-semibold uppercase leading-[48px] tracking-[0.18em] text-[#0E0B0A]">Shop</a>
        <button type="button" onClick={() => setCartOpen(true)} className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]">
          <ShoppingBag className="h-4 w-4" />Bolsa ({count})
        </button>
      </div>
    </div>
  );
}
