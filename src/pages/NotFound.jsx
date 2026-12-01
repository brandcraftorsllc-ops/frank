import { Link, useNavigate } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import { NOT_FOUND_SEO } from '../data/seo.js';

const btn = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2';

/** Mirrors the reference's 404 view (plain, unstyled shell — no header/footer). */
export default function NotFound() {
  const navigate = useNavigate();
  return (
    <>
      <Seo {...NOT_FOUND_SEO} path="/404" robots="noindex, follow" />
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-24 text-center">
        <p className="text-6xl font-semibold tracking-tight">404</p>
        <p className="text-muted-foreground">The page you are looking for does not exist.</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => navigate(-1)} className={`${btn} border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground`}>Go back</button>
          <Link to="/" className={`${btn} bg-primary text-primary-foreground shadow hover:bg-primary/90`}>Start over</Link>
        </div>
      </div>
    </>
  );
}
