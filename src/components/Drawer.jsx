import { useEscape } from '../hooks/useEscape.js';

/** Off-canvas panel: bottom sheet on mobile, right-side drawer from 640px. Always mounted so it can animate. */
export default function Drawer({ open, onClose, label, children, wide = false }) {
  useEscape(open, onClose);
  return (
    <div className={`fixed inset-0 z-[80] ${open ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!open} inert={open ? undefined : ''}>
      <div onClick={onClose} className={`absolute inset-0 bg-black/70 backdrop-blur-[3px] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={`absolute bg-[#0B0908]/95 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] inset-x-0 bottom-0 h-[88vh] rounded-t-[28px] border-t border-[#FF9E1B]/20 sm:inset-y-0 sm:left-auto sm:right-0 sm:h-full sm:max-h-none sm:rounded-none sm:rounded-l-[28px] sm:border-l sm:border-t-0 ${wide ? 'sm:w-[520px]' : 'sm:w-[440px]'} ${open ? 'translate-y-0 sm:translate-x-0' : 'translate-y-full sm:translate-y-0 sm:translate-x-full'}`}
      >
        {children}
      </div>
    </div>
  );
}
