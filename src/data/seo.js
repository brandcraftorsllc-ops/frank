// SEO metadata — values preserved from the reference site (see /reference/metadata/seo.json).
import { CONTACT } from './content.js';

export const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '');
export const SITE_NAME = 'Goodlife Roots';

export const HOME_SEO = {
  title: 'Goodlife Roots — Made by Hand. Rooted in LA.',
  description: 'Handmade Chicano art Los Angeles. One-of-a-kind tiles, tees, loteria aprons and hand-tooled leather from an East LA artist collective — every purchase funds youth scholarships.',
  keywords: 'handmade Chicano art Los Angeles, East LA artist collective, loteria aprons, handmade Mexican tiles, Day of the Dead coasters, hand-tooled leather clutch, artist made t-shirts Los Angeles, shop that funds scholarships',
  ogTitle: 'Goodlife Roots — Made by Hand. Rooted in LA.',
  ogDescription: 'An East LA artist collective since 1998. Shop hand-painted tiles, loteria aprons, tooled leather and artist-made tees. Every purchase grows a future.',
  image: '/images/og-image.jpg',
  path: '/',
};

export const NOT_FOUND_SEO = {
  // The reference falls back to its root-level title on unknown routes.
  title: 'Goodlife Roots — Handmade by Independent LA Artists Since 1998',
  description: 'Handmade Chicano art from Los Angeles. One-of-a-kind tiles, shirts, leather and aprons by 22 independent artists — and every purchase funds college scholarships for inner-city youth.',
};

// Structured data built only from facts published on the reference site.
export const organizationJsonLd = siteUrl => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: siteUrl || undefined,
  logo: siteUrl ? `${siteUrl}/icons/favicon-180.png` : undefined,
  description: HOME_SEO.ogDescription,
  foundingDate: '1998',
  email: CONTACT.email,
  telephone: '+1-213-214-0420',
  address: { '@type': 'PostalAddress', addressLocality: 'Los Angeles', addressRegion: 'CA', addressCountry: 'US' },
  sameAs: [CONTACT.instagram, CONTACT.facebook, CONTACT.etsy],
});

export const websiteJsonLd = siteUrl => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: siteUrl || undefined,
});
