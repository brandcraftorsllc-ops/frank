import { Helmet } from 'react-helmet-async';
import { SITE_URL, SITE_NAME } from '../data/seo.js';

/** Per-page metadata: title, description, canonical, Open Graph, Twitter, robots and JSON-LD. */
export default function Seo({ title, description, keywords, ogTitle, ogDescription, image, path = '/', robots = 'index, follow', jsonLd = [] }) {
  const origin = SITE_URL || (typeof window !== 'undefined' ? window.location.origin : '');
  const url = `${origin}${path}`;
  const img = image ? `${origin}${image}` : undefined;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={robots} />
      {robots.startsWith('index') && <link rel="canonical" href={url} />}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={ogTitle || title} />
      <meta property="og:description" content={ogDescription || description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      {img && <meta property="og:image" content={img} />}
      <meta name="twitter:card" content={img ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={ogTitle || title} />
      <meta name="twitter:description" content={ogDescription || description} />
      {img && <meta name="twitter:image" content={img} />}
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(d)}</script>
      ))}
    </Helmet>
  );
}
