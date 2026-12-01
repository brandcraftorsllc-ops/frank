import { useRef, useState } from 'react';
import { useSectionProgress } from '../hooks/useScrollProgress.js';
import { GALLERY, CONTACT } from '../data/content.js';
import { IMG } from '../data/images.js';
import { EMAIL_RE } from '../utils/format.js';
import { submitForm } from '../utils/api.js';
import Img from '../components/Img.jsx';
import Reveal from '../components/Reveal.jsx';
import { Instagram, Facebook, ShoppingBag } from '../components/Icons.jsx';

const BURST = Array.from({ length: 14 }, (_, t) => ({
  bx: Math.cos((t / 14) * Math.PI * 2) * (40 + (t % 4) * 16),
  by: Math.sin((t / 14) * Math.PI * 2) * (30 + (t % 3) * 14) - 30,
  br: 180 + t * 27,
  delay: t * 0.02,
  tone: ['#FF9E1B', '#E4007C', '#F5B53C'][t % 3],
}));

const social = 'grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/70 ring-1 ring-white/15 transition hover:text-[#FF9E1B] hover:ring-[#FF9E1B]/60';

export default function Familia() {
  const galleryRef = useRef(null);
  const progress = useSectionProgress(galleryRef);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done
  const [honeypot, setHoneypot] = useState('');
  const startedAt = useRef(Date.now());
  const settle = 1 - progress; // photos straighten as you scroll through

  const onSubmit = async e => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!EMAIL_RE.test(email.trim())) { setError('Check that email and try again.'); return; }
    setError(''); setStatus('sending');
    const res = await submitForm('newsletter', { email: email.trim() }, { honeypot, startedAt: startedAt.current });
    if (res.ok) setStatus('done');
    else { setStatus('idle'); setError(res.error); }
  };
  const done = status === 'done';

  return (
    <section id="familia" className="relative overflow-hidden py-24 sm:py-32">
      <Img src={IMG.mural} alt="" sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[#0E0B0A]/82" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_50%,rgba(228,0,124,0.16),transparent_70%)]" />
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8">
        <div ref={galleryRef} className="hidden lg:block">
          <div className="relative h-[520px] w-full">
            {GALLERY.map((g, i) => (
              <div
                key={i}
                className="group absolute overflow-hidden rounded-[28px] ring-1 ring-white/12"
                style={{
                  left: `${g.x}%`, top: `${g.y}%`, width: `${g.w}%`, aspectRatio: '4 / 5',
                  transform: `rotate(${g.rot * settle}deg) translateY(${settle * 26}px)`,
                  transition: 'transform 400ms cubic-bezier(.16,1,.3,1)', zIndex: i,
                }}
              >
                <Img src={g.src} alt="Goodlife Roots at the mercado" sizes="25vw" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B0A]/60 to-transparent opacity-70" />
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5 lg:hidden">
          {GALLERY.slice(0, 6).map((g, i) => (
            <div key={i} className="relative aspect-[4/5] overflow-hidden rounded-[20px] ring-1 ring-white/10">
              <Img src={g.src} alt="Goodlife Roots at the mercado" sizes="50vw" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
        <Reveal className="mx-auto -mt-10 max-w-2xl lg:-mt-24">
          <div className="glass relative rounded-[28px] p-7 text-center sm:p-10">
            {done && (
              <div className="pointer-events-none absolute inset-x-0 top-1/2 flex justify-center" aria-hidden="true">
                {BURST.map((b, i) => (
                  <span key={i} className="petal-burst absolute block h-3 w-2 rounded-[100%_0_100%_0]" style={{ background: b.tone, '--bx': `${b.bx}px`, '--by': `${b.by}px`, '--br': `${b.br}deg`, animationDelay: `${b.delay}s` }} />
                ))}
              </div>
            )}
            {done ? (
              <div className="bloom py-4" role="status">
                <h2 className="font-display text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold uppercase leading-[0.9] text-[#F4EDE1]">¡Bienvenidos a la familia!</h2>
                <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#F4EDE1]/70">You’re on the list. New drops, festival dates and scholarship news — first.</p>
              </div>
            ) : (
              <>
                <h2 className="font-display text-[clamp(2.4rem,6vw,4rem)] font-extrabold uppercase leading-[0.88] text-[#F4EDE1]">
                  Join <span className="font-serif italic normal-case tracking-normal text-[#FF9E1B]">la familia.</span>
                </h2>
                <p className="mx-auto mt-4 max-w-md text-[16px] leading-relaxed text-[#F4EDE1]/65">New drops, festival dates and scholarship news.</p>
                <form onSubmit={onSubmit} className="mx-auto mt-7 flex max-w-md flex-col gap-2 sm:flex-row">
                  <label className="flex-1">
                    <span className="sr-only">Email</span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={email}
                      onChange={e => { setEmail(e.target.value); setError(''); }}
                      placeholder="you@email.com"
                      maxLength={200}
                      className="min-h-[52px] w-full rounded-full bg-white/[0.05] px-5 text-[15px] text-[#F4EDE1] outline-none ring-1 ring-white/15 transition placeholder:text-[#F4EDE1]/25 focus:ring-[#FF9E1B]/70"
                    />
                  </label>
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={e => setHoneypot(e.target.value)} className="sr-only" aria-hidden="true" />
                  <button type="submit" disabled={status === 'sending'} className="min-h-[52px] rounded-full bg-[#FF9E1B] px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A] transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)] disabled:opacity-50">
                    {status === 'sending' ? 'Sending…' : 'I’m In'}
                  </button>
                </form>
                {error && <p className="mt-2 text-[12px] text-[#E4007C]" role="alert">{error}</p>}
              </>
            )}
            <div className="mt-7 flex items-center justify-center gap-2">
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Goodlife Roots on Instagram" className={social}><Instagram className="h-4 w-4" /></a>
              <a href={CONTACT.facebook} target="_blank" rel="noreferrer" aria-label="Goodlife Roots on Facebook" className={social}><Facebook className="h-4 w-4" /></a>
              <a href={CONTACT.etsy} target="_blank" rel="noreferrer" aria-label="Goodlife Roots on Etsy" className={social}><ShoppingBag className="h-4 w-4" /></a>
              <span className="ml-1 text-[11px] uppercase tracking-[0.18em] text-[#F4EDE1]/40">@goodliferoots</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
