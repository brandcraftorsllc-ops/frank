import { useState } from 'react';
import { useShop } from '../context/ShopContext.jsx';
import { NAV_LINKS } from '../data/content.js';
import { Wordmark, TreeMark } from './Logo.jsx';
import { Search, Heart, ShoppingBag, Menu, X } from './Icons.jsx';

const mobileLink = 'rounded-2xl px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]/80 transition hover:bg-white/5 hover:text-[#FF9E1B]';

export default function Header() {
  const { count, setCartOpen, setSearchOpen, setSavedOpen } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-[#E4007C] text-[#0E0B0A]">
        <p className="mx-auto max-w-[1500px] px-4 py-1.5 text-center text-[9.5px] font-semibold uppercase tracking-[0.16em] sm:text-[11px] sm:tracking-[0.2em]">
          Every purchase helps send a student to college<span className="mx-2 opacity-50">·</span>Free shipping over $75
        </p>
      </div>
      <div className="px-3 pt-3 sm:px-5">
        <div className="glass mx-auto flex max-w-[1500px] items-center justify-between gap-4 rounded-[28px] px-3 py-2.5 sm:px-5">
          <a href="#top" className="flex items-end gap-2" aria-label="Goodlife Roots home">
            <Wordmark size="sm" skulls={false} display="flex sm:hidden" />
            <Wordmark size="md" display="hidden sm:flex" />
            <TreeMark className="mb-0.5 hidden h-11 w-9 text-[#FF9E1B]/80 sm:block" />
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} className="group relative text-[12px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]/75 transition-colors hover:text-[#FF9E1B]">
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-[#FF9E1B] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search the mercado" className="grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/80 transition hover:bg-white/10 hover:text-[#FF9E1B]">
              <Search className="h-[18px] w-[18px]" />
            </button>
            <button type="button" onClick={() => setSavedOpen(true)} aria-label="Saved pieces" className="hidden h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/80 transition hover:bg-white/10 hover:text-[#E4007C] sm:grid">
              <Heart className="h-[18px] w-[18px]" />
            </button>
            <button type="button" onClick={() => setCartOpen(true)} aria-label={`La bolsa, ${count} items`} className="relative grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/90 transition hover:bg-white/10 hover:text-[#FF9E1B]">
              <ShoppingBag className="h-[19px] w-[19px]" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#FF9E1B] px-1 text-[10px] font-bold text-[#0E0B0A]">{count}</span>
              )}
            </button>
            <button type="button" onClick={() => setMenuOpen(o => !o)} aria-label="Menu" aria-expanded={menuOpen} className="grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/80 transition hover:bg-white/10 lg:hidden">
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="glass-deep mx-auto mt-2 max-w-[1500px] rounded-[28px] p-3 lg:hidden">
            <div className="grid grid-cols-2 gap-1">
              {NAV_LINKS.map(l => (
                <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className={mobileLink}>{l.label}</a>
              ))}
              <a href="#contact" onClick={() => setMenuOpen(false)} className={mobileLink}>Contact</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
