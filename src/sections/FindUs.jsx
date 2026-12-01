import { useState } from 'react';
import { STOCKISTS, CA_PATH, FORMS, CONTACT } from '../data/content.js';
import Reveal from '../components/Reveal.jsx';
import FormModal from '../components/FormModal.jsx';
import { MapPin, ArrowRight } from '../components/Icons.jsx';

export default function FindUs() {
  const [pin, setPin] = useState(null);
  const [wholesaleOpen, setWholesaleOpen] = useState(false);

  return (
    <section id="find-us" className="relative overflow-hidden bg-[#1C1411] py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_20%,rgba(16,165,163,0.14),transparent_65%)]" />
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="label flex items-center gap-2.5 text-[#FF9E1B]"><span className="node-dot" />Find us</p>
          <h2 className="mt-4 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-extrabold uppercase leading-[0.86] text-[#F4EDE1]">
            Catch us <span className="font-serif italic normal-case tracking-normal text-[#FF9E1B]">live.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="glass relative overflow-hidden rounded-[28px] p-4 sm:p-6">
            <div className="relative">
              <svg viewBox="0 0 120 150" className="mx-auto h-[380px] w-full max-w-[420px]" role="img" aria-label="Map of California stockists">
                <defs>
                  <linearGradient id="glr-ca" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2A1A10" />
                    <stop offset="100%" stopColor="#141010" />
                  </linearGradient>
                </defs>
                <path d={CA_PATH} fill="url(#glr-ca)" stroke="rgba(255,158,27,0.45)" strokeWidth="0.6" />
                {STOCKISTS.map(s => {
                  const on = pin?.city === s.city;
                  return (
                    <g
                      key={s.city}
                      onMouseEnter={() => setPin(s)}
                      onMouseLeave={() => setPin(null)}
                      onClick={() => setPin(on ? null : s)}
                      onFocus={() => setPin(s)}
                      onBlur={() => setPin(null)}
                      tabIndex={0}
                      role="button"
                      aria-label={`${s.city} — ${s.note}`}
                      className="cursor-pointer outline-none"
                    >
                      <circle cx={s.x} cy={s.y} r="5" fill="transparent" />
                      <circle cx={s.x} cy={s.y} r={on ? 2.6 : 1.9} fill={on ? '#E4007C' : '#FF9E1B'} style={{ filter: 'drop-shadow(0 0 4px rgba(255,158,27,0.9))', transition: 'r 200ms' }} />
                    </g>
                  );
                })}
              </svg>
              <div className="glass-soft mt-2 flex min-h-[64px] items-center gap-3 rounded-2xl px-4 py-3" aria-live="polite">
                <MapPin className="h-4 w-4 shrink-0 text-[#FF9E1B]" />
                {pin ? (
                  <div>
                    <p className="text-[13px] font-semibold text-[#F4EDE1]">{pin.city}</p>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#F4EDE1]/45">{pin.note}</p>
                  </div>
                ) : (
                  <p className="text-[12px] text-[#F4EDE1]/50">Hover a pin — stockists across California, and festival tables all summer.</p>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="glass rounded-[28px] p-6 sm:p-7">
              <h3 className="font-display text-2xl font-extrabold uppercase leading-none text-[#F4EDE1]">Upcoming markets</h3>
              <div className="mt-5 rounded-2xl border border-dashed border-[#FF9E1B]/30 p-6 text-center">
                <p className="font-serif text-[19px] italic text-[#FF9E1B]">New dates dropping soon.</p>
                <p className="mt-2 text-[14px] leading-relaxed text-[#F4EDE1]/60">
                  Follow{' '}
                  <a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="text-[#10A5A3] underline decoration-[#10A5A3]/40 underline-offset-4 hover:text-[#FF9E1B]">@goodliferoots</a>
                  {' '}— festival tables are posted there first.
                </p>
                <a href="#familia" className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FF9E1B] px-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0E0B0A]">
                  Get festival alerts<ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            <div className="glass flex flex-1 flex-col justify-between rounded-[28px] p-6 sm:p-7">
              <div>
                <h3 className="font-display text-2xl font-extrabold uppercase leading-none text-[#F4EDE1]">Carry Goodlife Roots</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#F4EDE1]/65">We wholesale to shops across California. Tell us about your store and we’ll send the line sheet.</p>
              </div>
              <button type="button" onClick={() => setWholesaleOpen(true)} className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#FF9E1B] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A] transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)]">
                Wholesale inquiry<ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <FormModal open={wholesaleOpen} onClose={() => setWholesaleOpen(false)} type="wholesale" {...FORMS.wholesale} />
    </section>
  );
}
