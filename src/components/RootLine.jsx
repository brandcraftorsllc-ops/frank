import { usePageProgress } from '../hooks/useScrollProgress.js';

// The marigold "root" that draws itself down the whole page as you scroll (≥640px).
const ROOT = 'M 168 0 C 168 260 330 330 320 580 C 310 830 700 880 700 1130 C 700 1380 300 1420 300 1670 C 300 1920 720 1960 720 2210 C 720 2460 280 2500 280 2750 C 280 3000 700 3040 700 3290 C 700 3540 320 3580 320 3830 C 320 4080 720 4120 720 4370 C 720 4620 300 4660 300 4910 C 300 5160 700 5200 700 5450 C 700 5700 340 5740 340 5990 C 340 6240 700 6280 700 6530 C 700 6780 360 6820 360 7070 C 360 7320 640 7400 620 7650 C 600 7900 420 8000 420 8250 C 420 8500 660 8600 640 8850 C 620 9100 480 9200 480 9450 C 480 9700 520 9850 500 10000';
const BRANCHES = ['M 320 580 C 420 640 470 720 560 760', 'M 700 1130 C 600 1190 540 1270 470 1320', 'M 300 1670 C 400 1730 460 1810 520 1860'];

export default function RootLine() {
  const p = usePageProgress();
  return (
    <div className="pointer-events-none absolute inset-0 z-[5] hidden sm:block" aria-hidden="true">
      <svg width="100%" height="100%" viewBox="0 0 1000 10000" preserveAspectRatio="none" className="overflow-visible">
        <defs>
          <linearGradient id="glr-root" x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0%" stopColor="#FF9E1B" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#FF9E1B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#E4007C" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={ROOT} stroke="#FF9E1B" strokeOpacity="0.16" strokeWidth="14" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
          <path d={ROOT} stroke="url(#glr-root)" strokeWidth="2.4" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
          {BRANCHES.map((d, i) => (
            <path key={i} d={d} stroke="#FF9E1B" strokeOpacity="0.55" strokeWidth="1.6" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - Math.max(0, (p - 0.08 - i * 0.03) / 0.5)} />
          ))}
        </g>
      </svg>
    </div>
  );
}
