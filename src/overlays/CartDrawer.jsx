import { useEffect, useState } from 'react';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice, EMAIL_RE } from '../utils/format.js';
import Drawer from '../components/Drawer.jsx';
import Img from '../components/Img.jsx';
import { TreeMark } from '../components/Logo.jsx';
import { ShoppingBag, Minus, Plus, Trash2, X, ArrowLeft, Lock } from '../components/Icons.jsx';

const FREE_SHIPPING = 75;
const SHIPPING_FEE = 6;
const inputCls = (err, extra = '') => `mt-2 min-h-[48px] w-full rounded-2xl bg-white/[0.04] px-4 text-[15px] ${extra} text-[#F4EDE1] outline-none ring-1 ${err ? 'ring-[#D3261F]' : 'ring-white/12'} transition placeholder:text-[#F4EDE1]/25 focus:ring-[#FF9E1B]/60`;
const primaryBtn = 'mt-5 min-h-[54px] w-full rounded-full bg-[#FF9E1B] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A] transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)]';

function Bag({ onCheckout }) {
  const { items, count, subtotal, setQty, removeItem, setCartOpen } = useShop();
  const shipping = subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : SHIPPING_FEE;
  const toFree = Math.max(0, FREE_SHIPPING - subtotal);

  if (items.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-16 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-white/5 text-[#FF9E1B]"><ShoppingBag className="h-7 w-7" /></span>
        <p className="mt-5 font-display text-2xl font-extrabold uppercase text-[#F4EDE1]">La bolsa is empty</p>
        <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-[#F4EDE1]/55">Every piece you add helps fund a scholarship. Start at the table.</p>
        <button type="button" onClick={() => setCartOpen(false)} className="mt-6 min-h-[48px] rounded-full bg-[#FF9E1B] px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0B0A]">Shop the Mercado</button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="glass-soft flex items-center gap-3 rounded-2xl px-4 py-3">
        <svg viewBox="0 0 60 26" className="h-7 w-16 shrink-0 text-[#FF9E1B]" aria-hidden="true">
          <path d="M2 24 C12 24 12 13 22 13 C32 13 32 5 42 5 C50 5 50 16 58 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - Math.min(1, count / 6)} style={{ transition: 'stroke-dashoffset 600ms ease' }} />
        </svg>
        <p className="text-[11px] leading-snug text-[#F4EDE1]/70">Your order helps fund youth scholarships 🌱</p>
      </div>
      <ul className="mt-5 space-y-3">
        {items.map(i => (
          <li key={i.key} className="flex gap-3 rounded-2xl bg-white/[0.03] p-3">
            <Img src={i.image} alt={i.name} sizes="128px" className="h-[76px] w-[64px] shrink-0 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[16px] font-bold uppercase leading-tight text-[#F4EDE1]">{i.name}</p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-[#F4EDE1]/40">by {i.artist}</p>
              {(i.color || i.size) && <p className="mt-1 text-[11px] text-[#F4EDE1]/55">{[i.color, i.size].filter(Boolean).join(' · ')}</p>}
              <div className="mt-2 flex items-center justify-between">
                <div className="flex items-center gap-1 rounded-full bg-white/5 p-0.5">
                  <button type="button" onClick={() => setQty(i.key, i.qty - 1)} aria-label="Decrease quantity" className="grid h-8 w-8 place-items-center rounded-full text-[#F4EDE1]/70 transition hover:bg-white/10"><Minus className="h-3.5 w-3.5" /></button>
                  <span className="w-5 text-center text-[13px] font-semibold text-[#F4EDE1]">{i.qty}</span>
                  <button type="button" onClick={() => setQty(i.key, i.qty + 1)} aria-label="Increase quantity" className="grid h-8 w-8 place-items-center rounded-full text-[#F4EDE1]/70 transition hover:bg-white/10"><Plus className="h-3.5 w-3.5" /></button>
                </div>
                <span className="text-[13px] font-semibold text-[#FF9E1B]">{formatPrice(i.price * i.qty)}</span>
              </div>
            </div>
            <button type="button" onClick={() => removeItem(i.key)} aria-label={`Remove ${i.name}`} className="self-start rounded-full p-2 text-[#F4EDE1]/35 transition hover:text-[#E4007C]"><Trash2 className="h-4 w-4" /></button>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        {toFree > 0
          ? <p className="mb-3 text-[11px] uppercase tracking-[0.14em] text-[#F4EDE1]/45">{formatPrice(toFree)} from free shipping</p>
          : <p className="mb-3 text-[11px] uppercase tracking-[0.14em] text-[#10A5A3]">Free shipping unlocked</p>}
        <div className="space-y-1.5 border-t border-white/10 pt-4 text-[13px]">
          <div className="flex justify-between text-[#F4EDE1]/60"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="flex justify-between text-[#F4EDE1]/60"><span>Shipping</span><span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
          <div className="flex justify-between pt-2 text-[15px] font-semibold text-[#F4EDE1]"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
        </div>
        <button type="button" onClick={onCheckout} className={primaryBtn}>Checkout</button>
        <p className="mt-3 text-center text-[10px] uppercase tracking-[0.14em] text-[#F4EDE1]/30">Demo checkout · no real payment</p>
      </div>
    </div>
  );
}

const EMPTY = { name: '', email: '', address: '', city: '', zip: '', card: '', exp: '', cvc: '' };
const SHIP_FIELDS = [
  { name: 'name', label: 'Full name', placeholder: 'Frank Cruz', autoComplete: 'name' },
  { name: 'email', label: 'Email', placeholder: 'you@email.com', type: 'email', autoComplete: 'email' },
  { name: 'address', label: 'Street address', placeholder: '1234 Cesar Chavez Ave', autoComplete: 'street-address' },
  { name: 'city', label: 'City', placeholder: 'Los Angeles', autoComplete: 'address-level2' },
  { name: 'zip', label: 'ZIP', placeholder: '90033', autoComplete: 'postal-code', inputMode: 'numeric' },
];

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Who’s it for?';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email.';
  if (!v.address.trim()) e.address = 'Add a shipping address.';
  if (!v.city.trim()) e.city = 'Add a city.';
  if (!/^\d{5}$/.test(v.zip.trim())) e.zip = '5-digit ZIP.';
  if (v.card.replace(/\s/g, '').length < 15) e.card = '16-digit card number.';
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(v.exp.trim())) e.exp = 'MM/YY';
  if (!/^\d{3,4}$/.test(v.cvc.trim())) e.cvc = '3 or 4 digits.';
  return e;
}

function Field({ label, error, children, className = 'block' }) {
  return (
    <label className={className}>
      <span className="label text-[9px] text-[#F4EDE1]/50">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-[11px] text-[#E4007C]">{error}</span>}
    </label>
  );
}

/** Simulated checkout — mirrors the reference ("Demo checkout · no real payment"). No payment data leaves the browser. */
function Checkout({ onBack, onDone }) {
  const { items, subtotal, clearCart } = useShop();
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const shipping = subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FEE;
  const set = (k, val) => { setV(p => ({ ...p, [k]: val })); setErrors(p => ({ ...p, [k]: undefined })); };

  const onSubmit = e => {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const order = `GLR-${Math.floor(1e4 + Math.random() * 89999)}`;
    clearCart();
    onDone(order);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex h-full flex-col">
      <button type="button" onClick={onBack} className="mb-4 inline-flex min-h-[40px] items-center gap-2 self-start text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]/50 transition hover:text-[#FF9E1B]">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to bolsa
      </button>
      <div className="space-y-4">
        {SHIP_FIELDS.map(f => (
          <Field key={f.name} label={f.label} error={errors[f.name]}>
            <input type={f.type || 'text'} name={f.name} inputMode={f.inputMode} autoComplete={f.autoComplete} value={v[f.name]} onChange={e => set(f.name, e.target.value)} placeholder={f.placeholder} className={inputCls(errors[f.name])} />
          </Field>
        ))}
        <div className="pt-2">
          <p className="label flex items-center gap-2 text-[9px] text-[#FF9E1B]"><Lock className="h-3 w-3" /> Payment (simulated)</p>
          <Field label="Card number" error={errors.card} className="mt-3 block">
            <input inputMode="numeric" autoComplete="off" value={v.card} onChange={e => { const d = e.target.value.replace(/\D/g, '').slice(0, 16); set('card', d.replace(/(.{4})/g, '$1 ').trim()); }} placeholder="4242 4242 4242 4242" className={inputCls(errors.card, 'tracking-[0.08em]')} />
          </Field>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Field label="Expiry" error={errors.exp}>
              <input inputMode="numeric" autoComplete="off" value={v.exp} onChange={e => { const d = e.target.value.replace(/\D/g, '').slice(0, 4); set('exp', d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d); }} placeholder="09/28" className={inputCls(errors.exp)} />
            </Field>
            <Field label="CVC" error={errors.cvc}>
              <input inputMode="numeric" autoComplete="off" value={v.cvc} onChange={e => set('cvc', e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="123" className={inputCls(errors.cvc)} />
            </Field>
          </div>
        </div>
      </div>
      <div className="mt-6 rounded-2xl bg-white/[0.03] p-4 text-[13px]">
        <div className="flex justify-between text-[#F4EDE1]/55"><span>{items.reduce((n, i) => n + i.qty, 0)} pieces</span><span>{formatPrice(subtotal)}</span></div>
        <div className="mt-1 flex justify-between text-[#F4EDE1]/55"><span>Shipping</span><span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
        <div className="mt-2 flex justify-between border-t border-white/10 pt-2 text-[15px] font-semibold text-[#F4EDE1]"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
      </div>
      <button type="submit" className={primaryBtn}>Place order</button>
      <p className="mt-3 text-center text-[10px] uppercase tracking-[0.14em] text-[#F4EDE1]/30">Demo checkout · no real payment</p>
    </form>
  );
}

const CONFETTI = Array.from({ length: 16 }, (_, t) => ({
  left: 8 + ((t * 23) % 84),
  delay: (t % 8) * 0.12,
  tone: ['#FF9E1B', '#E4007C', '#F5B53C'][t % 3],
  size: 8 + (t % 3) * 3,
}));

function OrderSuccess({ order, onClose }) {
  return (
    <div className="relative flex h-full flex-col items-center justify-center py-10 text-center" role="status">
      <div className="relative">
        {CONFETTI.map((c, t) => (
          <span key={t} className="petal-burst absolute top-1/2 block rounded-[100%_0_100%_0]" aria-hidden="true" style={{ left: `${c.left}%`, width: c.size, height: c.size, background: c.tone, '--bx': `${(t % 2 === 0 ? 1 : -1) * (18 + (t % 5) * 16)}px`, '--by': `${-40 - (t % 6) * 18}px`, '--br': `${180 + t * 24}deg`, animationDelay: `${c.delay}s` }} />
        ))}
        <TreeMark className="bloom h-40 w-32 text-[#FF9E1B] drop-shadow-[0_0_38px_rgba(255,158,27,0.6)]" />
      </div>
      <h3 className="mt-6 font-display text-[clamp(2rem,5vw,2.8rem)] font-extrabold uppercase leading-[0.9] text-[#F4EDE1]">¡Gracias!</h3>
      <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-[#F4EDE1]/70">Your order just helped grow a future.</p>
      <p className="mt-5 rounded-full bg-white/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF9E1B]">Order #{order}</p>
      <p className="mt-4 max-w-xs text-[12px] leading-relaxed text-[#F4EDE1]/40">A confirmation is on its way. Every order funds the Goodlife Roots scholarship.</p>
      <button type="button" onClick={onClose} className="mt-8 min-h-[50px] rounded-full bg-[#FF9E1B] px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A]">Back to the mercado</button>
    </div>
  );
}

export default function CartDrawer() {
  const { cartOpen, setCartOpen, count } = useShop();
  const [step, setStep] = useState('cart'); // cart | checkout | success
  const [order, setOrder] = useState('');

  // Reset to the bag view shortly after closing
  useEffect(() => {
    if (cartOpen || step === 'cart') return;
    const t = setTimeout(() => { setStep('cart'); setOrder(''); }, 450);
    return () => clearTimeout(t);
  }, [cartOpen, step]);

  const heading = step === 'cart' ? `${count} ${count === 1 ? 'piece' : 'pieces'}` : step === 'checkout' ? 'Checkout' : 'Order';
  const close = () => setCartOpen(false);

  return (
    <Drawer open={cartOpen} onClose={close} label="La bolsa">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <p className="label text-[9px] text-[#FF9E1B]">La bolsa</p>
            <p className="mt-1 font-display text-2xl font-extrabold uppercase leading-none text-[#F4EDE1]">{heading}</p>
          </div>
          <button type="button" onClick={close} aria-label="Close bag" className="grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/70 transition hover:bg-white/10"><X className="h-5 w-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'cart' && <Bag onCheckout={() => setStep('checkout')} />}
          {step === 'checkout' && <Checkout onBack={() => setStep('cart')} onDone={o => { setOrder(o); setStep('success'); }} />}
          {step === 'success' && <OrderSuccess order={order} onClose={close} />}
        </div>
      </div>
    </Drawer>
  );
}
