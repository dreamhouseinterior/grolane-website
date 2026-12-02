import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown, Check, ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { LANGUAGES } from '../i18n/translations.js';

const LINKS = [
  ['/', 'nav.home'],
  ['/about', 'nav.about'],
  ['/services', 'nav.services'],
  ['/industries', 'nav.industries'],
  ['/portfolio', 'nav.work'],
  ['/contact', 'nav.contact'],
];

/* Grolane monogram: swap for your real logo SVG when you have it */
function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label="Grolane home">
      <span
        className="grid place-items-center h-9 w-9 rounded-xl text-[#1a1204] font-heading font-extrabold text-lg"
        style={{ background: 'var(--gold-grad)' }}
      >
        G
      </span>
      <span className="font-heading font-extrabold text-xl tracking-tight text-[var(--text)]">
        Grolane
      </span>
    </Link>
  );
}

function LanguageMenu() {
  const { lang, setLang, current } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Change language"
        className="flex items-center gap-1.5 h-10 px-3 rounded-full border border-[var(--line)] text-[var(--text)] hover:bg-white/5 transition-colors"
      >
        <Globe size={15} className="text-[var(--gold-1)]" aria-hidden />
        <span className="text-[13px] font-medium leading-none">{current.label}</span>
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 mt-3 w-52 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-2xl shadow-black/50"
        >
          {LANGUAGES.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === lang}>
              <button
                type="button"
                onClick={() => { setLang(l.code); setOpen(false); }}
                className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                  l.code === lang ? 'bg-white/10' : 'hover:bg-white/5'
                }`}
              >
                <span>
                  <span className="block text-sm text-[var(--text)] leading-snug">{l.label}</span>
                  <span className="block text-[11px] text-[var(--muted)]">{l.name}</span>
                </span>
                {l.code === lang && <Check size={15} className="text-[var(--gold-1)]" aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Navbar() {
  const { t, lang, setLang } = useLang();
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
    <header className="sticky top-0 z-50 bg-[var(--ink)] px-3 sm:px-5 pt-3 pb-2">
      <nav
        aria-label="Main"
        className={`mx-auto max-w-7xl flex items-center justify-between gap-3 rounded-full border px-3 sm:px-4 h-16 transition-all duration-300 ${
          scrolled
            ? 'border-white/15 bg-[#0e1322]/90 backdrop-blur-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,.8)]'
            : 'border-[var(--line)] bg-white/[0.03] backdrop-blur-md'
        }`}
      >
        <Logo />

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center" style={{ gap: 'var(--nav-gap)' }}>
          {LINKS.map(([to, key]) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                style={{ fontSize: 'var(--nav-fs)', lineHeight: 'var(--nav-lh)' }}
                className={({ isActive }) =>
                  `relative block whitespace-nowrap rounded-full px-3.5 py-2 font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--ink)] bg-[var(--gold-1)]'
                      : 'text-[var(--muted)] hover:text-[var(--text)] hover:bg-white/5'
                  }`
                }
              >
                {t(key)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageMenu />

          <Link
            to="/contact"
            style={{ fontSize: 'var(--nav-fs)', lineHeight: 'var(--nav-lh)' }}
            className="btn-gold hidden sm:inline-flex items-center gap-1.5 h-10 px-5 rounded-full whitespace-nowrap"
          >
            {t('nav.cta')}
            <ArrowUpRight size={15} aria-hidden />
          </Link>

          <button
            type="button"
            className="lg:hidden grid place-items-center h-10 w-10 rounded-full border border-[var(--line)] text-[var(--text)]"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-[60] mesh flex flex-col px-5 pt-5 pb-8" role="dialog" aria-modal="true">
          <div className="flex items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid place-items-center h-10 w-10 rounded-full border border-[var(--line)] text-[var(--text)]"
            >
              <X size={20} />
            </button>
          </div>

          <ul className="mt-10 flex-1 space-y-1">
            {LINKS.map(([to, key]) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 border-b border-[var(--line)] text-xl font-heading font-semibold leading-snug ${
                      isActive ? 'text-[var(--gold-1)]' : 'text-[var(--text)]'
                    }`
                  }
                >
                  {t(key)}
                  <ArrowUpRight size={18} className="text-[var(--muted)]" aria-hidden />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mb-6">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                aria-pressed={l.code === lang}
                className={`px-3.5 py-2 rounded-full text-sm border leading-snug ${
                  l.code === lang
                    ? 'bg-[var(--gold-1)] text-[var(--ink)] border-transparent'
                    : 'border-[var(--line)] text-[var(--text)]'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <Link to="/contact" className="btn-gold text-center rounded-full py-3.5 leading-snug">
            {t('nav.cta')}
          </Link>
        </div>
      )}
    </header>
  );
}