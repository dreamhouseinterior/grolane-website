import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { translations } from '../i18n/translations.js';
import { SERVICES } from '../data/services.js';
import ServiceArt from '../components/ServiceArt.jsx';
import Tilt from '../components/Tilt.jsx';
import TechStack from '../components/TechStack.jsx';

const gold = { background: 'var(--gold-grad)' };

export default function Services() {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const s = SERVICES[i];

  return (
    <>
      {/* hero */}
      <section className="mesh dark-section relative overflow-hidden">
        <span className="a-spin pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-dashed" style={{ borderColor: 'rgba(240,217,160,.2)' }} aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:py-24">
          <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1.5 text-[var(--gold-1)]">
            <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--gold-1)]" />
            {t('svc.eyebrow')}
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[var(--text)] sm:text-5xl">{t('svc.title')}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{t('svc.sub')}</p>
        </div>
      </section>

      {/* service showcase */}
      <section className="bg-[#0a0f1c] py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[.8fr_1.2fr]">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0" role="tablist">
            {SERVICES.map((x, n) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={n === i}
                onClick={() => setI(n)}
                className={`group flex shrink-0 items-center gap-3 rounded-2xl border p-3 text-left transition-all lg:p-4 ${n === i ? 'border-[rgba(240,217,160,.7)] bg-[#c9973f]/15' : 'border-[var(--line)] bg-white/[0.03] hover:bg-white/[0.06]'}`}
              >
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${n === i ? 'text-[#1a1204]' : 'bg-white/10 text-[var(--gold-1)]'}`} style={n === i ? gold : undefined}>
                  <x.Icon size={20} aria-hidden />
                </span>
                <span className="whitespace-nowrap text-sm font-semibold leading-snug text-[var(--text)] lg:whitespace-normal lg:text-base">{t(`svc.${x.id}.t`)}</span>
                <ChevronRight size={18} className={`ml-auto hidden shrink-0 transition-transform lg:block ${n === i ? 'translate-x-1 text-[var(--gold-1)]' : 'text-white/30'}`} aria-hidden />
              </button>
            ))}
          </div>

          <Tilt max={3}>
            <div key={s.id} role="tabpanel" className="a-rise overflow-hidden rounded-3xl border border-[var(--line)] bg-[#0e1322] shadow-2xl shadow-black/40">
              <ServiceArt id={s.id} className="h-64 w-full sm:h-72" />
              <div className="p-7 sm:p-9">
                <h2 className="text-2xl font-extrabold leading-snug text-[var(--text)] sm:text-3xl">{t(`svc.${s.id}.t`)}</h2>
                <p className="mt-3 max-w-xl leading-relaxed text-[var(--muted)]">{t(`svc.${s.id}.d`)}</p>
                <p className="eyebrow mt-7 text-[var(--gold-1)]">{t('svc.caps')}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {s.caps.map((c) => (
                    <li key={c} className="rounded-full border border-[var(--line)] bg-white/[0.04] px-3.5 py-1.5 font-mono text-[13px] leading-snug text-[var(--text)]">{c}</li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  state={{ projectType: s.projectType, scopeSummary: `Service: ${translations.en[`svc.${s.id}.t`]}.` }}
                  className="btn-gold mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 leading-snug"
                >
                  {t('svc.start')} <ArrowUpRight size={17} aria-hidden />
                </Link>
              </div>
            </div>
          </Tilt>
        </div>
      </section>

      {/* same process for every service */}
      <section className="mesh dark-section py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="text-3xl font-extrabold leading-snug text-[var(--text)] sm:text-4xl">{t('svc.howT')}</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">{t('svc.howD')}</p>
          <ol className="relative mx-auto mt-10 flex max-w-2xl items-center justify-between">
            <span className="absolute inset-x-4 top-1/2 h-px bg-white/15" aria-hidden />
            {Array.from({ length: 8 }, (_, n) => n + 1).map((n) => (
              <li key={n} className="a-pop relative z-10 grid h-9 w-9 place-items-center rounded-full border border-[rgba(240,217,160,.6)] bg-[#0e1322] font-mono text-xs text-[var(--gold-1)]" style={{ animationDelay: `${n * 0.1}s` }}>{n}</li>
            ))}
          </ol>
          <a href="/#how-we-work" className="mt-10 inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 font-semibold leading-snug text-[var(--text)] hover:bg-white/5">{t('svc.howBtn')}</a>
        </div>
      </section>

      <TechStack title={t('svc.techT')} />
    </>
  );
}