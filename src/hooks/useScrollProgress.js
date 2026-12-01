import { useEffect, useRef, useState } from 'react';

/**
 * Progress (0..1) of scrolling through a tall "sticky" container.
 * If the element is shorter than the viewport, progress is based on it crossing the viewport.
 */
export function useSectionProgress(ref) {
  const [progress, setProgress] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      raf.current = 0;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel <= 0
        ? Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height)))
        : Math.min(1, Math.max(0, -r.top / travel));
      setProgress(p);
    };
    const onScroll = () => { raf.current ||= requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [ref]);
  return progress;
}

/** Whole-page scroll progress (0..1). Returns 1 when reduced motion is requested. */
export function usePageProgress() {
  const [progress, setProgress] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setProgress(1); return; }
    const update = () => {
      raf.current = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1);
    };
    const onScroll = () => { raf.current ||= requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);
  return progress;
}
