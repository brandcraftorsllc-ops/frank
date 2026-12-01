// Production/self-host server: serves the built SPA from /dist and the forms API.
// Dev: run `npm run dev:server` alongside `npm run dev` (Vite proxies /api here).
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import formsRouter from './routes/forms.js';

// Load .env without extra dependencies (Node ≥ 20.12)
if (fs.existsSync('.env') && typeof process.loadEnvFile === 'function') process.loadEnvFile('.env');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');
const PORT = Number(process.env.PORT || 3001);
const ROUTES = new Set(['/']); // the only page on the site

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});
app.use('/api', express.json({ limit: '20kb' }), formsRouter);
app.use('/api', (req, res) => res.status(404).json({ ok: false, error: 'Not found' }));

if (fs.existsSync(DIST)) {
  app.use('/assets', express.static(path.join(DIST, 'assets'), { immutable: true, maxAge: '1y' }));
  app.use(express.static(DIST, { index: false, maxAge: '7d' }));
  app.get('*', (req, res) => {
    // Unknown paths still get the SPA (which renders the 404 view) but with a real 404 status.
    res.status(ROUTES.has(req.path) ? 200 : 404).sendFile(path.join(DIST, 'index.html'));
  });
}

app.use((err, req, res, _next) => {
  console.error('[server]', err);
  res.status(err.status || 500).json({ ok: false, error: 'Something went wrong.' });
});

app.listen(PORT, () => console.log(`Goodlife Roots server on http://localhost:${PORT}`));
