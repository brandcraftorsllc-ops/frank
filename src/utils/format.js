export const formatPrice = n =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });

export const cx = (...parts) => parts.filter(Boolean).join(' ');

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
