import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const ShopContext = createContext(null);
const BAG_KEY = 'glr-bolsa';
const SAVED_KEY = 'glr-saved';

export function ShopProvider({ children }) {
  const [items, setItems] = useState([]);
  const [saved, setSaved] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [artist, setArtist] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);

  // Restore bag + saved pieces from localStorage
  useEffect(() => {
    try {
      const b = JSON.parse(localStorage.getItem(BAG_KEY) || '[]');
      const s = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
      if (Array.isArray(b)) setItems(b);
      if (Array.isArray(s)) setSaved(s);
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) localStorage.setItem(BAG_KEY, JSON.stringify(items)); }, [items, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem(SAVED_KEY, JSON.stringify(saved)); }, [saved, hydrated]);

  // Lock page scroll while any overlay is open
  const anyOpen = cartOpen || !!quickView || !!artist || searchOpen || savedOpen;
  useEffect(() => {
    if (!anyOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [anyOpen]);

  const addItem = useCallback((product, opts = {}, qty = 1) => {
    const key = `${product.id}|${opts.color || ''}|${opts.size || ''}`;
    setItems(prev =>
      prev.find(i => i.key === key)
        ? prev.map(i => (i.key === key ? { ...i, qty: i.qty + qty } : i))
        : [...prev, { key, id: product.id, name: product.name, artist: product.artist, price: product.price, image: product.image, color: opts.color || '', size: opts.size || '', qty }]
    );
    setQuickView(null);
    setCartOpen(true);
  }, []);
  const setQty = useCallback((key, qty) => {
    setItems(prev => prev.flatMap(i => (i.key === key ? (qty <= 0 ? [] : [{ ...i, qty }]) : [i])));
  }, []);
  const removeItem = useCallback(key => setItems(prev => prev.filter(i => i.key !== key)), []);
  const clearCart = useCallback(() => setItems([]), []);
  const toggleSaved = useCallback(id => setSaved(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])), []);

  const value = useMemo(() => ({
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    subtotal: items.reduce((n, i) => n + i.qty * i.price, 0),
    addItem, setQty, removeItem, clearCart,
    saved, toggleSaved,
    cartOpen, setCartOpen,
    quickView, setQuickView,
    artist, setArtist,
    searchOpen, setSearchOpen,
    savedOpen, setSavedOpen,
  }), [items, saved, cartOpen, quickView, artist, searchOpen, savedOpen, addItem, setQty, removeItem, clearCart, toggleSaved]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
