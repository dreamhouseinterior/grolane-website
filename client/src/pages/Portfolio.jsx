import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Info } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { INDUSTRIES, FILTERS } from '../data/industries.js';
import IndustryArt from '../components/IndustryArt.jsx';
import { api } from '../utils/api.js';

export default function Portfolio() {
  const { t } = useLang();
  const [filter, setFilter] = useState('all');
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api.getProjects()
      .then((d) => setProjects(Array.isArray(d) ? d : d.items || []))
      .catch(() => {}); // backend not built yet: reference solutions are shown
  }, []);

  const hasReal = projects.length > 0;
  const reference = INDUSTRIES.filter((i) => filter === 'all' || i.cat === filter);
  const real = projects.filter((p) => filter === 'all' || (p.category || '').toLowerCase() === filter);

  return (
    <>
      <section className="mesh dark-section relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:py-24">
          <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1.5 text-[var(--gold-1)]">
            <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--gold-1)]" />
            {t('work.eyebrow')}
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[var(--text)] sm:text-5xl">{t('work.title')}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{t('work.sub')}</p>
        </div>
      </section>

      <section className="bg-[#0a0f1c] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-5">
          {!hasReal && (
            <p className="flex items-start gap-3 rounded-2xl border border-[rgba(240,217,160,.3)] bg-[#c9973f]/10 p-4 text-sm leading-relaxed text-[var(--text)]">
              <Info size={18} className="mt-0.5 shrink-0 text-[var(--gold-1)]" aria-hidden />
              {t('work.notice')}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-2" role="tablist">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-sm leading-snug transition-colors ${filter === f ? 'border-transparent text-[#1a1204]' : 'border-[var(--line)] text-[var(--text)] hover:bg-white/5'}`}
                style={filter === f ? { background: 'var(--gold-grad)' } : undefined}
              >
                {t(`work.f.${f}`)}
              </button>
            ))}
          </div>

          <div key={filter} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hasReal
              ? real.map((p, i) => (
                  <article key={p._id || p.slug} className="a-rise group overflow-hidden rounded-3xl border border-[var(--line)] bg-[#0e1322] transition-all duration-500 hover:-translate-y-1.5 hover:border-[rgba(240,217,160,.5)]" style={{ animationDelay: `${i * 0.06}s` }}>
                    <div className="relative h-52 bg-white/5">
                      {p.coverImage && <img src={p.coverImage} alt={p.title} loading="lazy" className="h-full w-full object-cover" />}
                      <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[11px] leading-snug text-[var(--gold-1)] backdrop-blur">{t('work.client')}</span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold leading-snug text-[var(--text)]">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{p.summary}</p>
                    </div>
                  </article>
                ))
              : reference.map((it, i) => (
                  <article key={it.id} className="a-rise group overflow-hidden rounded-3xl border border-[var(--line)] bg-[#0e1322] transition-all duration-500 hover:-translate-y-1.5 hover:border-[rgba(240,217,160,.5)]" style={{ animationDelay: `${i * 0.06}s` }}>
                    <div className="relative">
                      <IndustryArt id={it.id} className="h-52 w-full" />
                      <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[11px] leading-snug text-[var(--gold-1)] backdrop-blur">{t('work.ref')}</span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold leading-snug text-[var(--text)]">{t(`ind.${it.id}.t`)}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t(`ind.${it.id}.d`)}</p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {it.tags.slice(0, 3).map((tag) => (
                          <li key={tag} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs leading-snug text-[var(--muted)]">{tag}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
          </div>
        </div>
      </section>

      <section className="mesh dark-section py-20">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="text-3xl font-extrabold leading-snug text-[var(--text)] sm:text-4xl">{t('work.ctaT')}</h2>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 leading-snug">{t('nav.cta')} <ArrowUpRight size={17} aria-hidden /></Link>
            <Link to="/industries" className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 font-semibold leading-snug text-[var(--text)] hover:bg-white/5">{t('work.explore')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}