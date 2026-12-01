// Vercel serverless function: POST /api/forms (same logic as the Express route).
import { handleFormRequest } from '../server/lib/forms.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  if (JSON.stringify(body || {}).length > 20000) return res.status(413).json({ ok: false, error: 'Too large' });
  const { status, body: out } = await handleFormRequest(body);
  return res.status(status).json(out);
}
