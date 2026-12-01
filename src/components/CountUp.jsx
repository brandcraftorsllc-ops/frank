import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../utils/format.js';

/** Counts from 0 to `to` (ease-out cubic) once 40% visible. */
export default function CountUp({ to, prefix = '', suffix = '', duration = 1500, className = '' }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) { setValue(to); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = now => {
        const t = Math.min(1, (now - start) / duration);
        setValue(Math.round(to * (1 - (1 - t) ** 3)));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);
  return <span ref={ref} className={className}>{prefix}{value.toLocaleString('en-US')}{suffix}</span>;
}
