import { useShop } from '../context/ShopContext.jsx';
import { ARTISTS } from '../data/content.js';
import Img from '../components/Img.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Artists() {
  const { setArtist } = useShop();
  return (
    <section id="artists" className="relative overflow-hidden py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="label flex items-center gap-2.5 text-[#FF9E1B]"><span className="node-dot" />The makers</p>
            <h2 className="mt-4 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-extrabold uppercase leading-[0.86] text-[#F4EDE1]">
              22 artists. <span className="font-serif italic normal-case tracking-normal text-[#FF9E1B]">One familia.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[16px] leading-relaxed text-[#F4EDE1]/60">
            Painters, printers, leather workers and sewists — most have been at this table since the beginning. Hover to meet them.
          </p>
        </Reveal>
        <div className="relative z-10 mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {ARTISTS.map((a, i) => (
            <Reveal key={a.id} delay={i * 60}>
              <button type="button" onClick={() => setArtist(a)} className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[28px] ring-1 ring-white/10 transition hover:ring-[#FF9E1B]/50">
                <Img src={a.hands} alt={`${a.craft} at Goodlife Roots`} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 50vw, 25vw" />
                <Img src={a.portrait} alt={a.name} className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100" sizes="(max-width: 1024px) 50vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B0A] via-[#0E0B0A]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                  <p className="font-display text-[19px] font-bold uppercase leading-none text-[#F4EDE1]">{a.name}</p>
                  <p className="mt-1.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#FF9E1B]">{a.craft}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
        <p className="relative z-10 mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F4EDE1]/35">+ fourteen more makers around the table</p>
      </div>
    </section>
  );
}
