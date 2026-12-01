import { Wordmark, TreeMark } from './Logo.jsx';
import { FOOTER_SHOP, FOOTER_COMMUNITY, CONTACT } from '../data/content.js';

const linkCls = 'text-[14px] text-[#F4EDE1]/60 transition hover:text-[#F4EDE1]';

function LinkList({ title, links }) {
  return (
    <div>
      <h3 className="label text-[#FF9E1B]">{title}</h3>
      <ul className="mt-5 space-y-3">
        {links.map(l => (
          <li key={l.label}><a href={l.href} className={linkCls}>{l.label}</a></li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-[#FF9E1B]/15 bg-[#0E0B0A] pt-20">
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Wordmark size="lg" />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-[#F4EDE1]/60">Handmade by independent artists since 1998. Every purchase grows a future.</p>
            <div className="mt-6 flex items-end gap-4">
              <TreeMark className="h-24 w-20 text-[#FF9E1B]" />
              <svg viewBox="0 0 120 40" className="h-10 w-28 text-[#FF9E1B]/50" aria-hidden="true">
                <path d="M2 6 C26 6 30 24 54 24 C78 24 84 14 118 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <LinkList title="Shop" links={FOOTER_SHOP} />
          <LinkList title="Community" links={FOOTER_COMMUNITY} />
          <div>
            <h3 className="label text-[#FF9E1B]">Help</h3>
            <ul className="mt-5 space-y-3 text-[14px] text-[#F4EDE1]/60">
              <li><a href="#find-us" className="transition hover:text-[#F4EDE1]">Shipping</a></li>
              <li><a href="#find-us" className="transition hover:text-[#F4EDE1]">Returns</a></li>
              <li><a href={`mailto:${CONTACT.email}`} className="text-[#10A5A3] transition hover:text-[#FF9E1B]">{CONTACT.email}</a></li>
              <li><a href={CONTACT.phoneHref} className="transition hover:text-[#F4EDE1]">{CONTACT.phoneDisplay}</a></li>
              <li className="pt-2 text-[12px] uppercase tracking-[0.18em] text-[#F4EDE1]/35">Frank · Los Angeles</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 py-7 text-[11px] uppercase tracking-[0.16em] text-[#F4EDE1]/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Goodlife Roots</p>
          <div className="flex flex-wrap gap-5">
            <a href="#contact" className="transition hover:text-[#FF9E1B]">Privacy Policy</a>
            <a href="#contact" className="transition hover:text-[#FF9E1B]">Terms</a>
            <a href="#find-us" className="transition hover:text-[#FF9E1B]">Shipping &amp; Returns</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
