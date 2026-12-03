import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { translations } from '../i18n/translations.js';
import { INDUSTRIES } from '../data/industries.js';
import IndustryArt from '../components/IndustryArt.jsx';

const N = INDUSTRIES.length;
const STEP = 360 / N;
const RADIUS = 330;

export default function Industries() {
  const { t } = useLang();
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = ((turn % N) + N) % N;
  const ind = INDUSTRIES[active];

  // auto-rotate unless the visitor picked something
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setTurn((x) => x + 1), 3800);
    return () => clearInterval(id);
  }, [paused]);

  // resume auto-rotation 9s after a manual pick
  useEffect(() => {
    if (!paused) return;
    const id = setTimeout(() => setPaused(false), 9000);
    return () => clearTimeout(id);
  }, [paused, turn]);

  const pick = (i) => {
    let d = i - active;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    setTurn((x) => x + d);
    setPaused(true);
  };

  return (
    <>
      {/* hero + 3D ring */}
      <section className="mesh dark-section relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 lg:pt-24">
          <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1.5 text-[var(--gold-1)]">
            <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--gold-1)]" />
            {t('ind.eyebrow')}
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[var(--text)] sm:text-5xl">{t('ind.title')}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{t('ind.sub')}</p>
        </div>

        {/* desktop: rotating 3D ring */}
        <div className="relative mx-auto hidden h-[330px] max-w-7xl md:block" style={{ perspective: '1500px' }}>
          <div className="absolute left-1/2 top-1/2 h-72 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" style={{ background: `rgba(${ind.glow},.18)`, transition: 'background 1s' }} />
          <div
            className="preserve-3d absolute left-1/2 top-[22px] -ml-[95px] h-[250px] w-[190px]"
            style={{ transform: `translateZ(-${RADIUS}px) rotateY(${-turn * STEP}deg)`, transition: 'transform 1.1s cubic-bezier(.2,.8,.2,1)' }}
          >
            {INDUSTRIES.map((it, i) => {
              const on = i === active;
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => pick(i)}
                  aria-pressed={on}
                  className={`absolute inset-0 flex flex-col justify-between rounded-3xl border p-5 text-left transition-[opacity,border-color,box-shadow] duration-700 ${on ? 'border-[rgba(240,217,160,.8)] opacity-100' : 'border-[var(--line)] opacity-55 hover:opacity-90'}`}
                  style={{
                    transform: `rotateY(${i * STEP}deg) translateZ(${RADIUS}px)`,
                    backfaceVisibility: 'hidden',
                    background: `linear-gradient(160deg, rgba(${it.glow},.24), rgba(14,19,34,.96) 70%)`,
                    boxShadow: on ? `0 0 60px -10px rgba(${it.glow},.7)` : 'none',
                  }}
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl text-[#1a1204]" style={{ background: 'var(--gold-grad)' }}>
                    <it.Icon size={24} aria-hidden />
                  </span>
                  <span className="text-lg font-bold leading-snug text-[var(--text)]">{t(`ind.${it.id}.t`)}</span>
                </button>
              );
            })}
          </div>
        </div>
        <p className="hidden pb-8 text-center text-xs text-[var(--muted)] md:block">{t('ind.hint')}</p>

        {/* mobile: scrolling chips */}
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 pb-8 md:hidden">
          {INDUSTRIES.map((it, i) => (
            <button
              key={it.id}
              type="button"
              onClick={() => pick(i)}
              aria-pressed={i === active}
              className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm leading-snug ${i === active ? 'border-transparent text-[#1a1204]' : 'border-[var(--line)] text-[var(--text)]'}`}
              style={i === active ? { background: 'var(--gold-grad)' } : undefined}
            >
              <it.Icon size={15} aria-hidden /> {t(`ind.${it.id}.t`)}
            </button>
          ))}
        </div>
      </section>

      {/* selected industry detail */}
      <section className="bg-[#0a0f1c] py-16 lg:py-20">
        <div key={ind.id} className="a-rise mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2">
          <div className="tilt-card overflow-hidden rounded-3xl border border-[var(--line)] shadow-2xl shadow-black/50">
            <IndustryArt id={ind.id} className="h-64 w-full sm:h-80" />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold leading-snug text-[var(--text)] sm:text-4xl">{t(`ind.${ind.id}.t`)}</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-[var(--muted)]">{t(`ind.${ind.id}.d`)}</p>
            <p className="eyebrow mt-8 text-[var(--gold-1)]">{t('ind.blocks')}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {ind.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-[var(--line)] bg-white/[0.04] px-3.5 py-1.5 text-sm leading-snug text-[var(--text)]">{tag}</li>
              ))}
            </ul>
            <Link
              to="/contact"
              state={{ projectType: ind.projectType, scopeSummary: `Industry: ${translations.en[`ind.${ind.id}.t`]}.` }}
              className="btn-gold mt-9 inline-flex items-center gap-2 rounded-full px-7 py-3.5 leading-snug"
            >
              {t('ind.start')} <ArrowUpRight size={17} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* any other industry */}
      <section className="mesh dark-section py-20">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="text-3xl font-extrabold leading-snug text-[var(--text)] sm:text-4xl">{t('ind.otherT')}</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-[var(--muted)]">{t('ind.otherD')}</p>
          <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
            {t('ind.otherList').split('|').map((x, i) => (
              <li key={x} className="a-pop rounded-full border border-[rgba(240,217,160,.4)] px-4 py-2 text-sm leading-snug text-[var(--text)]" style={{ animationDelay: `${i * 0.08}s` }}>{x}</li>
            ))}
          </ul>
          <Link to="/contact" className="btn-gold mt-10 inline-flex items-center gap-2 rounded-full px-8 py-4 leading-snug">
            {t('ind.otherBtn')} <ArrowUpRight size={18} aria-hidden />
          </Link>
          <p className="mx-auto mt-10 max-w-xl text-xs leading-relaxed text-[var(--muted)]">{t('ind.note')}</p>
        </div>
      </section>
    </>
  );
}