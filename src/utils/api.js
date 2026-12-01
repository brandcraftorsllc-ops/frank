/**
 * Sends a form to the backend (/api/forms — Express in server/, or the Vercel function in api/).
 * Resolves { ok: true } or { ok: false, error } — never pretends delivery succeeded.
 */
export async function submitForm(type, fields, meta = {}) {
  try {
    const res = await fetch('/api/forms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, fields, website: meta.honeypot || '', startedAt: meta.startedAt || 0 }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) return { ok: true };
    return { ok: false, error: data.error || 'We couldn’t send that right now.', fieldErrors: data.fieldErrors };
  } catch {
    return { ok: false, error: 'We couldn’t reach the server. Check your connection and try again.' };
  }
}
