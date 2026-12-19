import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';

const LINKS = [
  ['/', 'nav.home'],
  ['/about', 'nav.about'],
  ['/services', 'nav.services'],
  ['/industries', 'nav.industries'],
  ['/portfolio', 'nav.work'],
  ['/contact', 'nav.contact'],
];

function Logo() {
  return (
    <Link to="/" className="flex items-center" aria-label="Grolane home">
      <img src="/logo/grolane-logo-light.png" alt="Grolane" width="122" height="40" className="h-8 w-auto sm:h-10" />
    </Link>
  );
}

export default function Navbar() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 pb-2 pt-3 sm:px-5" style={{ background: 'var(--ink)' }}>
      <nav
        aria-label="Main"
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 rounded-full border px-3 transition-all duration-300 sm:px-4 ${
          scrolled ? 'border-white/15 bg-[var(--surface)]/90 shadow-[0_10px_40px_-10px_rgba(0,0,0,.8)] backdrop-blur-xl' : 'border-[var(--line)] bg-white/[0.03] backdrop-blur-md'
        }`}
      >
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map(([to, key]) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                className={({ isActive }) =>
                  `block whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium leading-tight transition-colors ${
                    isActive ? 'bg-[var(--gold-1)] text-[var(--ink)]' : 'text-[var(--muted)] hover:bg-white/5 hover:text-[var(--text)]'
                  }`
                }
              >
                {t(key)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn-gold hidden h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-5 text-sm leading-tight sm:inline-flex">
            {t('nav.cta')} <ArrowUpRight size={15} aria-hidden />
          </Link>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-[var(--text)] lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="mesh fixed inset-0 z-[60] flex flex-col px-5 pb-8 pt-5 lg:hidden" role="dialog" aria-modal="true">
          <div className="flex items-center justify-between">
            <Logo />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-[var(--text)]"><X size={20} /></button>
          </div>
          <ul className="mt-10 flex-1 space-y-1">
            {LINKS.map(([to, key]) => (
              <li key={to}>
                <NavLink to={to} end className={({ isActive }) => `flex items-center justify-between border-b border-[var(--line)] py-3.5 font-heading text-xl font-semibold leading-snug ${isActive ? 'text-[var(--gold-1)]' : 'text-[var(--text)]'}`}>
                  {t(key)}<ArrowUpRight size={18} className="text-[var(--muted)]" aria-hidden />
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn-gold rounded-full py-3.5 text-center leading-snug">{t('nav.cta')}</Link>
        </div>
      )}
    </header>
  );
}
