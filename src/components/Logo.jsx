// Brand marks: calavera skull, "Goodlife Roots" wordmark and the "glr" tree mark.

export function Skull({ className = '' }) {
  return (
    <svg viewBox="0 0 34 36" className={className} aria-hidden="true" fill="none">
      <path d="M6 13.5C6 8 11 4 17 4s11 4 11 9.5" fill="#D3261F" />
      <path d="M5 13.6h24" stroke="#D3261F" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="17" cy="4.6" r="1.8" fill="#F4EDE1" />
      <path d="M8.4 14.6c0-1.1 3.8-2.2 8.6-2.2s8.6 1.1 8.6 2.2v7.2c0 3.1-2.2 4.7-4.3 5.8v3.4c0 1.3-1.1 2.4-2.4 2.4h-3.8c-1.3 0-2.4-1.1-2.4-2.4v-3.4c-2.1-1.1-4.3-2.7-4.3-5.8v-7.2Z" fill="#F4EDE1" />
      <ellipse cx="13" cy="19.1" rx="2.2" ry="2.5" fill="#0E0B0A" />
      <ellipse cx="21" cy="19.1" rx="2.2" ry="2.5" fill="#0E0B0A" />
      <path d="M17 21.9l1.4 2.4h-2.8L17 21.9Z" fill="#0E0B0A" />
      <path d="M14.2 27.4h5.6" stroke="#0E0B0A" strokeWidth="1" strokeLinecap="round" />
      <circle cx="11" cy="23.8" r="1" fill="#E4007C" />
      <circle cx="23" cy="23.8" r="1" fill="#10A5A3" />
    </svg>
  );
}

const SIZES = {
  sm: { word: 'text-[20px]', tag: 'text-[6.5px]', skull: 'h-5 w-5' },
  md: { word: 'text-[26px]', tag: 'text-[7.5px]', skull: 'h-6 w-6' },
  lg: { word: 'text-[46px] sm:text-[58px]', tag: 'text-[9px]', skull: 'h-9 w-9' },
};
const glow = 'rgba(211,38,31,0.35)';

/**
 * Wordmark. `display` is the display utility for the wrapper ("flex" by default;
 * pass e.g. "hidden sm:flex" to control visibility).
 */
export function Wordmark({ size = 'md', display = 'flex', skulls = true }) {
  const s = SIZES[size] || SIZES.md;
  return (
    <div className={`items-center gap-2 ${display}`}>
      {skulls && <Skull className={`shrink-0 drop-shadow-[0_0_10px_rgba(211,38,31,0.45)] ${s.skull}`} />}
      <div className="leading-none">
        <div className="flex flex-col">
          <span className={`font-serif italic text-[#D3261F] ${s.word}`} style={{ transform: 'rotate(-3deg)', textShadow: `0 0 24px ${glow}` }}>Goodlife</span>
          <span className={`pl-[14%] font-serif italic text-[#D3261F] ${s.word}`} style={{ transform: 'rotate(-1deg)', textShadow: `0 0 24px ${glow}` }}>Roots</span>
        </div>
        <div className={`mt-1.5 font-semibold uppercase text-[#F4EDE1]/55 ${s.tag}`} style={{ letterSpacing: '0.34em' }}>Est. 1998</div>
      </div>
    </div>
  );
}

export function TreeMark({ className = '' }) {
  return (
    <svg viewBox="0 0 64 78" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 8c-9.5 0-17 6.4-17 14.6 0 5.2 2.4 8.8 5.4 11.4" />
        <path d="M32 8c9.5 0 17 6.4 17 14.6 0 5.2-2.4 8.8-5.4 11.4" />
        <path d="M17.6 32.4C14.6 35.6 13 39 13 42.4c0 6.6 5.4 11 13.4 12" />
        <path d="M46.4 32.4C49.4 35.6 51 39 51 42.4c0 6.6-5.4 11-13.4 12" />
        <path d="M32 11v24" />
        <path d="M32 35v15" />
        <path d="M32 50c-4.6 3.2-8 7.6-10 13.4" />
        <path d="M32 50c4.6 3.2 8 7.6 10 13.4" />
        <path d="M32 50c-1.4 5.6-2 11-1.2 17" />
        <path d="M22 63.4c-3.2 1.2-5.6 3.4-7 6.6" />
        <path d="M42 63.4c3.2 1.2 5.6 3.4 7 6.6" />
        <path d="M32 66c-2 2-3.6 4.4-4.4 7.4" />
        <path d="M32 66c2 2 3.6 4.4 4.4 7.4" />
      </g>
      <text x="32" y="31.5" textAnchor="middle" fontFamily="var(--font-serif)" fontStyle="italic" fontSize="11" fill="currentColor">glr</text>
    </svg>
  );
}
