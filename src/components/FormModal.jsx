import { useEffect, useRef, useState } from 'react';
import { useEscape } from '../hooks/useEscape.js';
import { EMAIL_RE } from '../utils/format.js';
import { submitForm } from '../utils/api.js';
import { X, Check } from './Icons.jsx';
import { CONTACT } from '../data/content.js';

const inputBase = 'mt-2 w-full rounded-2xl bg-white/[0.04] text-[15px] text-[#F4EDE1] outline-none ring-1 transition placeholder:text-[#F4EDE1]/25 focus:ring-[#FF9E1B]/60';

/** Modal form (scholarship nomination, sponsorship, wholesale). */
export default function FormModal({ open, onClose, type, title, description, fields = [], submitLabel = 'Send', successTitle = '¡Gracias!', successBody = 'We got it.' }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done
  const [serverError, setServerError] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const startedAt = useRef(0);

  useEffect(() => {
    if (open) { startedAt.current = Date.now(); return; }
    setValues({}); setErrors({}); setStatus('idle'); setServerError(''); setHoneypot('');
  }, [open]);
  useEscape(open, onClose);

  if (!open) return null;

  const onSubmit = async e => {
    e.preventDefault();
    if (status === 'sending') return;
    const next = {};
    fields.forEach(f => {
      const v = (values[f.name] || '').trim();
      if (f.required && !v) next[f.name] = 'This one’s needed.';
      if (f.type === 'email' && v && !EMAIL_RE.test(v)) next[f.name] = 'Check that email.';
    });
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus('sending'); setServerError('');
    const res = await submitForm(type, values, { honeypot, startedAt: startedAt.current });
    if (res.ok) setStatus('done');
    else { setStatus('idle'); setServerError(res.error); if (res.fieldErrors) setErrors(res.fieldErrors); }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
      <div role="dialog" aria-modal="true" aria-label={title} className="glass-deep relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] p-6 sm:max-w-lg sm:rounded-[28px] sm:p-8">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-[#F4EDE1]/70 transition hover:bg-white/10">
          <X className="h-5 w-5" />
        </button>
        {status === 'done' ? (
          <div className="bloom py-10 text-center" role="status">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#FF9E1B] text-[#0E0B0A]"><Check className="h-8 w-8" strokeWidth={3} /></span>
            <h3 className="mt-6 font-display text-3xl font-extrabold uppercase text-[#F4EDE1]">{successTitle}</h3>
            <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-[#F4EDE1]/70">{successBody}</p>
            <button type="button" onClick={onClose} className="mt-7 min-h-[48px] rounded-full bg-[#FF9E1B] px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0B0A]">Close</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <h3 className="pr-10 font-display text-[clamp(1.8rem,4vw,2.4rem)] font-extrabold uppercase leading-none text-[#F4EDE1]">{title}</h3>
            <p className="mt-3 text-[14px] leading-relaxed text-[#F4EDE1]/60">{description}</p>
            <div className="mt-6 space-y-4">
              {fields.map(f => {
                const ring = errors[f.name] ? 'ring-[#D3261F]' : 'ring-white/12';
                const common = {
                  name: f.name,
                  value: values[f.name] || '',
                  onChange: e => setValues(v => ({ ...v, [f.name]: e.target.value })),
                  placeholder: f.placeholder,
                  'aria-invalid': errors[f.name] ? 'true' : undefined,
                  maxLength: f.textarea ? 2000 : 200,
                };
                return (
                  <label key={f.name} className="block">
                    <span className="label text-[9px] text-[#F4EDE1]/50">{f.label}</span>
                    {f.textarea
                      ? <textarea rows={3} {...common} className={`${inputBase} resize-none px-4 py-3 ${ring}`} />
                      : <input type={f.type || 'text'} {...common} className={`${inputBase} min-h-[48px] px-4 ${ring}`} />}
                    {errors[f.name] && <span className="mt-1.5 block text-[11px] text-[#E4007C]">{errors[f.name]}</span>}
                  </label>
                );
              })}
              {/* Honeypot: hidden from people, bots fill it */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={e => setHoneypot(e.target.value)} className="sr-only" aria-hidden="true" />
            </div>
            <button type="submit" disabled={status === 'sending'} className="mt-7 min-h-[52px] w-full rounded-full bg-[#FF9E1B] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A] transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)] disabled:opacity-50">
              {status === 'sending' ? 'Sending…' : submitLabel}
            </button>
            {serverError && (
              <p className="mt-3 text-center text-[12px] text-[#E4007C]" role="alert">
                {serverError} You can also email <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
