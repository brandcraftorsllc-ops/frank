// Minimal in-memory, per-IP fixed-window rate limiter (no external deps).
export function rateLimit({ windowMs = 10 * 60 * 1000, max = 5 } = {}) {
  const hits = new Map();
  setInterval(() => {
    const now = Date.now();
    for (const [ip, h] of hits) if (now - h.start > windowMs) hits.delete(ip);
  }, windowMs).unref();

  return (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const h = hits.get(ip);
    if (!h || now - h.start > windowMs) { hits.set(ip, { start: now, count: 1 }); return next(); }
    h.count += 1;
    if (h.count > max) return res.status(429).json({ ok: false, error: 'Too many submissions — please wait a few minutes.' });
    next();
  };
}
