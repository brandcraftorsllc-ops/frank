// Shared form handling: validation, sanitisation, spam checks and email delivery.
// Used by the Express server (server/routes/forms.js) and the Vercel function (api/forms.js).
import nodemailer from 'nodemailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Field rules per form — mirrors the frontend forms (src/data/content.js → FORMS, newsletter).
export const SCHEMAS = {
  apply: {
    subject: 'Scholarship nomination',
    fields: { student: { required: true, max: 200, label: 'Student name' }, contact: { required: true, max: 200, label: 'Your name' }, email: { required: true, email: true, max: 200, label: 'Email' }, message: { max: 2000, label: 'Why this student?' } },
  },
  sponsor: {
    subject: 'Scholarship sponsorship inquiry',
    fields: { contact: { required: true, max: 200, label: 'Your name' }, email: { required: true, email: true, max: 200, label: 'Email' }, amount: { max: 100, label: 'Amount you have in mind' }, message: { max: 2000, label: 'Anything we should know?' } },
  },
  wholesale: {
    subject: 'Wholesale inquiry',
    fields: { store: { required: true, max: 200, label: 'Store name' }, contact: { required: true, max: 200, label: 'Contact' }, email: { required: true, email: true, max: 200, label: 'Email' }, city: { required: true, max: 120, label: 'City' }, message: { max: 2000, label: 'Message' } },
  },
  newsletter: {
    subject: 'New "Join la familia" sign-up',
    fields: { email: { required: true, email: true, max: 200, label: 'Email' } },
  },
};

const MIN_FILL_MS = 1500; // submissions faster than this are treated as bots

const clean = v => String(v ?? '')
  .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
  .replace(/\r\n?/g, '\n')
  .trim();

const escapeHtml = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function validateSubmission(body) {
  if (!body || typeof body !== 'object') return { status: 400, error: 'Invalid request.' };
  const schema = SCHEMAS[body.type];
  if (!schema) return { status: 400, error: 'Unknown form.' };

  // Spam: honeypot filled → accept silently without sending (bots only ever see this)
  if (clean(body.website)) return { status: 200, spam: true };
  const started = Number(body.startedAt) || 0;
  if (started && Date.now() - started < MIN_FILL_MS) return { status: 400, error: 'That was quick — please try again.' };

  const input = body.fields && typeof body.fields === 'object' ? body.fields : {};
  const data = {};
  const fieldErrors = {};
  for (const [name, rule] of Object.entries(schema.fields)) {
    const v = clean(input[name]);
    if (rule.required && !v) fieldErrors[name] = 'This one’s needed.';
    else if (v.length > rule.max) fieldErrors[name] = 'That’s a bit long.';
    else if (rule.email && v && !EMAIL_RE.test(v)) fieldErrors[name] = 'Check that email.';
    data[name] = v;
  }
  if (Object.keys(fieldErrors).length) return { status: 422, error: 'Please check the highlighted fields.', fieldErrors };
  return { status: 200, schema, data };
}

export function smtpConfigured(env = process.env) {
  return Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS && env.MAIL_TO);
}

let transporter;
function getTransporter(env) {
  if (!transporter) {
    const port = Number(env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port,
      secure: env.SMTP_SECURE ? env.SMTP_SECURE === 'true' : port === 465,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    });
  }
  return transporter;
}

export async function sendSubmission({ schema, data }, env = process.env) {
  const rows = Object.entries(schema.fields).map(([name, rule]) => [rule.label, data[name] || '—']);
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#666;vertical-align:top"><strong>${escapeHtml(k)}</strong></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
    .join('')}</table>`;
  await getTransporter(env).sendMail({
    from: env.MAIL_FROM || env.SMTP_USER,
    to: env.MAIL_TO,
    replyTo: data.email || undefined,
    subject: `[Goodlife Roots] ${schema.subject}`,
    text,
    html,
  });
}

/** Framework-agnostic handler → { status, body }. */
export async function handleFormRequest(body, env = process.env) {
  const result = validateSubmission(body);
  if (result.spam) return { status: 200, body: { ok: true } };
  if (result.error) return { status: result.status, body: { ok: false, error: result.error, fieldErrors: result.fieldErrors } };
  if (!smtpConfigured(env)) {
    console.error('[forms] SMTP is not configured — submission not delivered (type=%s)', body.type);
    return { status: 503, body: { ok: false, error: 'Our inbox isn’t connected yet, so this wasn’t sent.' } };
  }
  try {
    await sendSubmission(result, env);
    return { status: 200, body: { ok: true } };
  } catch (err) {
    console.error('[forms] email delivery failed:', err?.message || err);
    return { status: 502, body: { ok: false, error: 'We couldn’t send that right now.' } };
  }
}
