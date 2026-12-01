import Seo from '../components/Seo.jsx';
import { HOME_SEO, SITE_URL, organizationJsonLd, websiteJsonLd } from '../data/seo.js';
import Hero from '../sections/Hero.jsx';
import Marquee from '../sections/Marquee.jsx';
import TheDrop from '../sections/TheDrop.jsx';
import Mercado from '../sections/Mercado.jsx';
import Spotlight from '../sections/Spotlight.jsx';
import Artists from '../sections/Artists.jsx';
import Roots from '../sections/Roots.jsx';
import FindUs from '../sections/FindUs.jsx';
import Familia from '../sections/Familia.jsx';

export default function Home() {
  const origin = SITE_URL || window.location.origin;
  return (
    <>
      <Seo {...HOME_SEO} jsonLd={[organizationJsonLd(origin), websiteJsonLd(origin)]} />
      <Hero />
      <Marquee />
      <TheDrop />
      <Mercado />
      <Spotlight />
      <Artists />
      <Roots />
      <FindUs />
      <Familia />
    </>
  );
}
