import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ArrowUp, Phone, Mail } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { COMPANY } from '../config/company.js';

const EXPLORE = [['/', 'nav.home'], ['/about', 'nav.about'], ['/services', 'nav.services'], ['/industries', 'nav.industries'], ['/portfolio', 'nav.work'], ['/contact', 'nav.contact']];

export default function Footer() {
  const { t } = useLang();
  const { pathname } = useLocation();

  return (
    <footer className="relative overflow-hidden text-[var(--muted)]" style={{ background: 'var(--ink)' }}>
      {pathname !== '/contact' && (
        <div className="mx-auto max-w-7xl px-5 pt-20">
          <div className="mesh relative overflow-hidden rounded-[2rem] border border-[rgba(240,217,160,.28)] px-8 py-14 text-center sm:px-16">
            <span className="a-spin pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-dashed" style={{ borderColor: 'rgba(240,217,160,.25)' }} aria-hidden />
            <span className="a-spin pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-dashed" style={{ borderColor: 'rgba(240,217,160,.15)', animationDirection: 'reverse' }} aria-hidden />
            <h2 className="relative mx-auto max-w-3xl text-3xl font-extrabold leading-tight text-[var(--text)] sm:text-4xl">{t('footer.ctaTitle')}</h2>
            <Link to="/contact" className="btn-gold relative mt-9 inline-flex items-center gap-2 rounded-full px-8 py-4 leading-snug">
              {t('footer.ctaBtn')} <ArrowUpRight size={18} aria-hidden />
            </Link>
          </div>
        </div>
      )}

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-12 pt-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" aria-label="Grolane home"><img src="/logo/grolane-logo-light.png" alt="Grolane" width="183" height="60" className="h-12 w-auto" loading="lazy" /></Link>
          <p className="mt-5 font-semibold leading-snug text-[var(--text)]">{t('footer.tagline')}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">{t('footer.desc')}</p>
          <ul className="mt-6 space-y-2 text-sm">
            {COMPANY.phone && <li><a href={`tel:${COMPANY.phone.replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-2 text-[var(--text)] hover:text-[var(--gold-1)]"><Phone size={15} className="text-[var(--gold-1)]" aria-hidden />{COMPANY.phone}</a></li>}
            {COMPANY.email && <li><a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-2 text-[var(--text)] hover:text-[var(--gold-1)]"><Mail size={15} className="text-[var(--gold-1)]" aria-hidden />{COMPANY.email}</a></li>}
          </ul>
        </div>

        <nav aria-label="Explore">
          <h3 className="text-sm font-bold text-[var(--text)]">{t('footer.explore')}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {EXPLORE.map(([to, k]) => <li key={to}><Link to={to} className="leading-snug transition-colors hover:text-[var(--gold-1)]">{t(k)}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3 className="text-sm font-bold text-[var(--text)]">{t('footer.services')}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {[1, 2, 3, 4, 5, 6].map((n) => <li key={n}><Link to="/services" className="leading-snug transition-colors hover:text-[var(--gold-1)]">{t(`footer.s${n}`)}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h3 className="text-sm font-bold text-[var(--text)]">{t('footer.legal')}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link to="/privacy-policy" className="leading-snug transition-colors hover:text-[var(--gold-1)]">{t('footer.privacy')}</Link></li>
            <li><Link to="/terms-and-conditions" className="leading-snug transition-colors hover:text-[var(--gold-1)]">{t('footer.terms')}</Link></li>
          </ul>
        </nav>
      </div>

      <div aria-hidden className="pointer-events-none select-none text-center font-heading font-extrabold leading-[.85]"
        style={{ fontSize: 'clamp(4.5rem, 20vw, 17rem)', background: 'linear-gradient(180deg, rgba(240,217,160,.30), rgba(240,217,160,0) 85%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
        GROLANE
      </div>

      <div className="relative border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 text-xs">
          <p>© {new Date().getFullYear()} Grolane. {t('footer.rights')}</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 leading-snug text-[var(--text)] hover:bg-white/5">
            <ArrowUp size={14} aria-hidden /> {t('footer.top')}
          </button>
        </div>
      </div>
    </footer>
  );
}
