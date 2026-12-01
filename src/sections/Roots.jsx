import { useRef, useState } from 'react';
import { useSectionProgress } from '../hooks/useScrollProgress.js';
import { ROOT_SCENES, FORMS } from '../data/content.js';
import { IMG } from '../data/images.js';
import Img from '../components/Img.jsx';
import CountUp from '../components/CountUp.jsx';
import FormModal from '../components/FormModal.jsx';
import { TreeMark } from '../components/Logo.jsx';

const ROOT_PATHS = [
  'M300 20 C300 90 250 110 210 160 C175 205 190 260 150 300 C120 330 100 350 70 378',
  'M300 20 C300 90 350 110 390 160 C425 205 410 260 450 300 C480 330 500 350 530 378',
  'M300 20 C300 110 300 160 300 220 C300 280 282 320 282 392',
  'M300 60 C270 100 240 130 200 152',
  'M300 60 C330 100 360 130 400 152',
  'M300 130 C260 172 230 200 188 216',
  'M300 130 C340 172 370 200 412 216',
  'M300 200 C250 242 210 272 158 292',
  'M300 200 C350 242 390 272 442 292',
  'M300 250 C322 302 342 334 362 394',
  'M300 250 C278 302 258 334 238 394',
];

function RootSystem({ progress = 0, className = '' }) {
  const p = Math.min(1, Math.max(0, progress));
  return (
    <svg viewBox="0 0 600 400" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="glr-root-system" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF9E1B" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#E4007C" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <g strokeLinecap="round" strokeLinejoin="round">
        {ROOT_PATHS.map((d, i) => {
          const off = 1 - Math.max(0, Math.min(1, (p - i * 0.035) / 0.62));
          return (
            <g key={i}>
              <path d={d} stroke="#FF9E1B" strokeOpacity="0.12" strokeWidth="9" pathLength={1} strokeDasharray="1" strokeDashoffset={off} />
              <path d={d} stroke="url(#glr-root-system)" strokeWidth="1.7" pathLength={1} strokeDasharray="1" strokeDashoffset={off} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function RootStory({ progress, activeScene, rootProgress }) {
  const drop = Math.min(1, progress / 0.34);
  const grow = Math.max(0, Math.min(1, (progress - 0.58) / 0.3));
  return (
    <div className="relative flex w-full max-w-[1150px] flex-col items-center">
      <div className="relative h-[170px] w-full max-w-2xl text-center">
        {ROOT_SCENES.map((s, i) => (
          <div key={s.title} className="absolute inset-0 transition-all duration-700 ease-out" style={{ opacity: activeScene === i ? 1 : 0, transform: activeScene === i ? 'translateY(0)' : 'translateY(16px)' }} aria-hidden={activeScene !== i}>
            <p className="font-display text-[clamp(2.4rem,4.4vw,4.4rem)] font-extrabold uppercase leading-[0.86] text-[#F4EDE1]">{s.title}</p>
            <p className="mt-3 font-serif text-[clamp(1.1rem,1.6vw,1.5rem)] italic text-[#FF9E1B]">{s.note}</p>
          </div>
        ))}
      </div>
      <div className="relative mt-4 h-[44vh] w-full">
        <RootSystem progress={rootProgress} className="absolute inset-0 h-full w-full" />
        <div className="absolute left-1/2 top-0" style={{ transform: `translate(-50%, ${drop * 130}px) scale(${1 - drop * 0.45})`, opacity: 1 - grow }}>
          <Img src={IMG.tileSquare} alt="" sizes="172px" className="h-[86px] w-[86px] rounded-full object-cover shadow-[0_0_60px_rgba(255,158,27,0.55)] ring-2 ring-[#FF9E1B]/60" />
        </div>
        <div className="absolute inset-x-0 bottom-2 flex items-end justify-center transition-opacity duration-700" style={{ opacity: grow }}>
          <TreeMark className="h-28 w-24 text-[#FF9E1B] drop-shadow-[0_0_28px_rgba(255,158,27,0.6)]" />
        </div>
        <div className="absolute bottom-0 right-[4%] transition-opacity duration-700" style={{ opacity: grow }}>
          <Img src={IMG.student} alt="A Goodlife Roots scholarship recipient" sizes="300px" className="h-[38vh] w-[27vh] rounded-[28px] object-cover ring-1 ring-[#FF9E1B]/30" />
        </div>
      </div>
    </div>
  );
}

export default function Roots() {
  const pinRef = useRef(null);
  const progress = useSectionProgress(pinRef);
  const [modal, setModal] = useState(null);
  const activeScene = Math.min(2, Math.floor(progress * 3));
  const rootProgress = Math.min(1, Math.max(0, (progress - 0.12) / 0.55));

  return (
    <section id="roots" className="relative bg-[#2A1A10]">
      <Img src={IMG.soil} alt="" sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-55" />
      <div className="absolute inset-0 bg-[#2A1A10]/80" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_35%,rgba(255,158,27,0.18),transparent_72%)]" />

      <div ref={pinRef} className="relative hidden h-[320vh] lg:block">
        <div className="sticky top-0 z-10 flex h-screen items-center justify-center overflow-hidden px-10">
          <RootStory progress={progress} activeScene={activeScene} rootProgress={rootProgress} />
        </div>
      </div>

      <div className="relative space-y-16 px-5 pb-4 pt-24 lg:hidden">
        {ROOT_SCENES.map((s, i) => (
          <div key={s.title} className="relative z-10">
            <p className="font-display text-[clamp(2.2rem,10vw,3.2rem)] font-extrabold uppercase leading-[0.9] text-[#F4EDE1]">{s.title}</p>
            <p className="mt-2 font-serif text-[18px] italic text-[#FF9E1B]">{s.note}</p>
            {i === 2 && <Img src={IMG.student} alt="A Goodlife Roots scholarship recipient" sizes="100vw" className="mt-6 h-[320px] w-full rounded-[28px] object-cover ring-1 ring-[#FF9E1B]/30" />}
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px] px-5 pb-24 pt-20 sm:px-8 lg:pt-24">
        <div className="glass mx-auto max-w-4xl rounded-[28px] p-7 sm:p-12">
          <p className="label flex items-center gap-2.5 text-[#FF9E1B]"><span className="node-dot" />Goodlife Roots Scholarships</p>
          <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.8rem)] font-extrabold uppercase leading-[0.86] text-[#F4EDE1]">
            We grow <span className="font-serif italic normal-case tracking-normal text-[#FF9E1B]">futures.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#F4EDE1]/75">
            Our first scholarship went to Lizbeth Garcia, a young leader in our community, to help her go to college. Every shirt, tile and clutch sold at our tables goes back into that same promise.
          </p>
          <div className="mt-9 grid grid-cols-3 gap-4 border-y border-[#F4EDE1]/12 py-7">
            {[
              { to: 500, prefix: '$', label: 'First scholarship' },
              { to: 1, label: 'Students supported' },
              { to: 1998, label: 'Rooted since' },
            ].map(s => (
              <div key={s.label}>
                <p className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold leading-none text-[#FF9E1B]"><CountUp to={s.to} prefix={s.prefix} /></p>
                <p className="mt-2 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]/45">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => setModal('apply')} className="min-h-[52px] rounded-full bg-[#FF9E1B] px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0B0A] transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)]">
              Apply or Nominate a Student
            </button>
            <button type="button" onClick={() => setModal('sponsor')} className="glass-soft min-h-[52px] rounded-full px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4EDE1] transition hover:border-[#FF9E1B]/60 hover:text-[#FF9E1B]">
              Sponsor a Scholarship
            </button>
          </div>
        </div>
      </div>

      <FormModal open={modal === 'apply'} onClose={() => setModal(null)} type="apply" {...FORMS.apply} />
      <FormModal open={modal === 'sponsor'} onClose={() => setModal(null)} type="sponsor" {...FORMS.sponsor} />
    </section>
  );
}
