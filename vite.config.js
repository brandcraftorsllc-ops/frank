import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

// Emits robots.txt, sitemap.xml and a 404.html (same SPA shell, so hosts like Vercel
// serve unknown paths with a real 404 status while React renders the not-found view).
function seoFiles(siteUrl) {
  return {
    name: 'glr-seo-files',
    apply: 'build',
    closeBundle() {
      const out = path.resolve('dist');
      const base = siteUrl.replace(/\/$/, '');
      const today = new Date().toISOString().slice(0, 10);
      fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}/sitemap.xml\n` : ''}`);
      fs.writeFileSync(
        path.join(out, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${base}/</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n</urlset>\n`
      );
      fs.copyFileSync(path.join(out, 'index.html'), path.join(out, '404.html'));
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = env.VITE_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
  return {
    plugins: [react(), seoFiles(siteUrl)],
    define: siteUrl && !env.VITE_SITE_URL ? { 'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl) } : {},
    server: {
      port: 5173,
      proxy: { '/api': `http://localhost:${env.PORT || 3001}` },
    },
    build: { target: 'es2019', cssCodeSplit: false },
  };
});
