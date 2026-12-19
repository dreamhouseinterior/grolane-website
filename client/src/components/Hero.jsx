import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CalendarCheck, Building2, ArrowUpRight, MessageCircle, Check, MapPin } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { COMPANY } from '../config/company.js';

/* ---------- live delivery board: shows the four roles moving work to "Delivered" ---------- */
const ROLES = { BE: ['Backend', '#7dd3fc'], MOB: ['Mobile', '#fb923c'], QA: ['QA', '#86efac'], PM: ['PM', '#f0abfc'] };
const TASKS = [
  ['Login & OTP', 'BE'], ['Order screen', 'MOB'], ['Payment API', 'BE'],
  ['Stock report', 'MOB'], ['Test plan', 'QA'], ['Sprint plan', 'PM'],
];
const START = [2, 1, 1, 0, 0, 0]; // starting column of each task

function DeliveryBoard() {
  const { t } = useLang();
  const [pos, setPos] = useState(START);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => {
      setPos((p) => {
        const open = p.map((c, i) => [c, i]).filter(([c]) => c < 3);
        if (!open.length) return START; // everything delivered: start a new sprint
        open.sort((a, b) => b[0] - a[0] || a[1] - b[1]); // finish what is closest to done
        const next = [...p];
        next[open[0][1]] += 1;
        return next;
      });
    }, 1600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="glass rounded-3xl p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="flex gap-1.5">{['#ff5f57', '#febc2e', '#28c840'].map((c) => <i key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}</span>
        <span className="eyebrow text-[var(--gold-1)]">{t('board.title')}</span>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2" aria-hidden>
        {[1, 2, 3, 4].map((n, ci) => {
          const cards = TASKS.filter((_, i) => pos[i] === ci);
          return (
            <div key={n} className="min-h-[190px] rounded-xl bg-white/[0.04] p-1.5 sm:p-2">
              <p className="flex items-center justify-between text-[9px] font-semibold uppercase tracking-wide text-[var(--muted)] sm:text-[10px]">
                {t(`board.c${n}`)}<span className="rounded-full bg-white/10 px-1.5 text-[var(--text)]">{cards.length}</span>
              </p>
              <div className="mt-2 space-y-1.5">
                {TASKS.map(([title, role], i) => pos[i] === ci && (
                  <div key={title} className="a-rise rounded-lg border border-white/10 bg-[var(--surface)] p-1.5 sm:p-2">
                    <p className="text-[10px] font-semibold leading-snug text-[var(--text)] sm:text-[11px]">{title}</p>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-[9px] leading-none" style={{ color: ROLES[role][1] }}>
                      <i className="h-1.5 w-1.5 rounded-full" style={{ background: ROLES[role][1] }} />{ROLES[role][0]}
                      {ci === 3 && <Check size={10} className="ml-auto" />}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--line)] pt-3">
        <span className="flex items-center gap-1.5 text-xs leading-snug text-[var(--text)]"><MapPin size={14} className="shrink-0 text-[var(--gold-1)]" aria-hidden />{t('board.site')}</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const { t } = useLang();
  const wa = COMPANY.whatsapp ? `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(t('wa.msg'))}` : '';

  return (
    <section className="mesh dark-section relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-24">
        <div>
          <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1.5 text-[var(--gold-1)]">
            <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--gold-1)]" />
            {t('hero.eyebrow')}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.25rem]">{t('hero.title')}</h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{t('hero.desc')}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact" state={{ scopeSummary: 'Requested a free consultation.' }} className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 leading-snug">
              {t('hero.cta1')} <ArrowUpRight size={17} aria-hidden />
            </Link>
            <a href="#how-we-work" className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 font-semibold leading-snug text-[var(--text)] hover:bg-white/5">
              {t('hero.cta2')}
            </a>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 px-7 py-3.5 font-semibold leading-snug text-[var(--text)] hover:bg-[#25D366]/10">
                <MessageCircle size={18} className="text-[#25D366]" aria-hidden /> {t('footer.whatsapp')}
              </a>
            )}
          </div>

          <ul className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
            {[[ShieldCheck, 'hero.b1'], [CalendarCheck, 'hero.b2'], [Building2, 'hero.b3']].map(([Icon, k]) => (
              <li key={k} className="flex items-start gap-2.5 text-sm leading-snug text-[var(--text)]">
                <Icon size={18} className="mt-0.5 shrink-0 text-[var(--gold-1)]" aria-hidden />{t(k)}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-[var(--muted)]">{t('hero.support')}</p>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 -z-0 rounded-full blur-3xl" style={{ background: 'rgba(255,138,76,.12)' }} aria-hidden />
          <div className="relative a-float"><DeliveryBoard /></div>
        </div>
      </div>
    </section>
  );
}
