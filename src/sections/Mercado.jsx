import { COLLECTIONS } from '../data/content.js';
import Img from '../components/Img.jsx';

function CollectionTile({ c }) {
  return (
    <a href="#drop" className={`group relative block overflow-hidden rounded-[28px] bg-[#0E0B0A] ${c.span} ${c.height}`}>
      <Img src={c.image} alt={c.label} className="absolute inset-0 h-full w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-110" sizes="(max-width: 1024px) 50vw, 66vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B0A] via-[#0E0B0A]/30 to-transparent" />
      <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" style={{ background: `linear-gradient(150deg, ${c.accent}bb, ${c.accent}11)` }} />
      <div className="relative flex h-full flex-col justify-end p-5 sm:p-6">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#F4EDE1]/65">{c.line}</p>
        <h3 className="mt-1.5 font-display text-[clamp(1.5rem,3vw,2.6rem)] font-extrabold uppercase leading-none text-[#F4EDE1]">{c.label}</h3>
        <span className="mt-3 inline-flex translate-y-2 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0E0B0A] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="rounded-full bg-[#F4EDE1] px-3 py-1.5">Shop →</span>
        </span>
      </div>
    </a>
  );
}

export default function Mercado() {
  return (
    <section id="mercado" className="relative overflow-hidden bg-[#1C1411] py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_0%,rgba(228,0,124,0.12),transparent_65%)]" />
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8">
        <div id="story" className="max-w-3xl scroll-mt-40">
          <p className="label flex items-center gap-2.5 text-[#FF9E1B]"><span className="node-dot" />The collections</p>
          <h2 className="mt-4 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-extrabold uppercase leading-[0.86] text-[#F4EDE1]">
            Walk the <span className="font-serif italic normal-case tracking-normal text-[#FF9E1B]">mercado.</span>
          </h2>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#F4EDE1]/65">
            Since 1998, twenty-two independent artists have filled these tables. Tiles, tees, aprons, leather — made here, by hand, in small runs.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-6">
          {COLLECTIONS.map(c => <CollectionTile key={c.id} c={c} />)}
        </div>
      </div>
    </section>
  );
}
