import { Link } from 'react-router-dom';
import {
  Target, Eye, MessageCircle, PencilRuler, BadgeCheck, Rocket, Layers, ShieldCheck,
  TrendingUp, Handshake, ListChecks, Check, ArrowUpRight, Code2, Smartphone, Globe,
} from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import Tilt from '../components/Tilt.jsx';
import TechStack from '../components/TechStack.jsx';

const H2 = 'text-3xl font-extrabold leading-snug text-[var(--text)] sm:text-4xl';
const ring = { borderColor: 'rgba(255,138,76,.35)' };
const gold = { background: 'var(--gold-grad)' };

const APPROACH = [[MessageCircle, 'a1'], [PencilRuler, 'a2'], [BadgeCheck, 'a3'], [Rocket, 'a4']];
const VALUES = [
  [Layers, 'quality.p1', 'quality.p1d'],
  [ShieldCheck, 'quality.p2', 'quality.p2d'],
  [TrendingUp, 'quality.p3', 'quality.p3d'],
  [Handshake, 'about.v4t', 'about.v4d'],
];
const MODELS = [[ListChecks, 'e1', 'Fixed-Scope Product Build'], [Handshake, 'e2', 'Dedicated Technology Partner']];

export default function About() {
  const { t } = useLang();

  return (
    <>
      {/* hero */}
      <section className="mesh dark-section relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 lg:grid-cols-[1.2fr_.8fr] lg:py-24">
          <div>
            <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1.5 text-[var(--gold-1)]">
              <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--gold-1)]" />
              {t('about.eyebrow')}
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[var(--text)] sm:text-5xl">{t('about.title')}</h1>
          </div>

          <div className="relative mx-auto hidden h-[340px] w-[340px] place-items-center lg:grid" aria-hidden>
            <span className="a-spin absolute inset-0 rounded-full border border-dashed" style={ring}>
              {[[Code2, '50%', '0%'], [Smartphone, '7%', '75%'], [Globe, '93%', '75%']].map(([I, l, tp], i) => (
                <i key={i} className="absolute grid h-11 w-11 place-items-center rounded-full border border-[rgba(255,138,76,.5)] bg-[#0c1a33]" style={{ left: l, top: tp, transform: 'translate(-50%,-50%)' }}>
                  <span className="a-spin grid place-items-center" style={{ animationDirection: 'reverse' }}><I size={18} className="text-[var(--gold-1)]" /></span>
                </i>
              ))}
            </span>
            <span className="a-spin absolute inset-12 rounded-full border border-dashed" style={{ ...ring, animationDirection: 'reverse', borderColor: 'rgba(255,255,255,.15)' }} />
            {/* <span className="a-float grid h-24 w-24 place-items-center rounded-3xl font-heading text-5xl font-extrabold text-[#07142b]" style={gold}>G</span> */}
            <img src="/logo/grolane-mark-light.png" alt="" className="a-float h-28 w-auto" />
          </div>
        </div>
      </section>

      {/* overview */}
      <section className="bg-[#081327] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2">
          <p className="text-lg leading-relaxed text-[var(--text)] sm:text-xl">{t('about.overview')}</p>
          <Tilt>
            <div className="glass rounded-3xl p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl text-[#07142b]" style={gold}><Handshake size={24} aria-hidden /></span>
              <h2 className="mt-5 text-xl font-bold leading-snug text-[var(--text)]">{t('about.teamT')}</h2>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">{t('about.teamD')}</p>
            </div>
          </Tilt>
        </div>
      </section>

      {/* mission + vision */}
      <section className="mesh dark-section py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2">
          {[[Target, 'mission'], [Eye, 'vision']].map(([I, k]) => (
            <Tilt key={k}>
              <div className="glass relative h-full overflow-hidden rounded-3xl p-8 sm:p-10">
                <span className="a-spin pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full border border-dashed" style={ring} aria-hidden />
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl text-[#07142b]" style={gold}><I size={26} aria-hidden /></span>
                <h2 className="relative mt-6 text-2xl font-extrabold leading-snug text-[var(--text)]">{t(`about.${k}T`)}</h2>
                <p className="relative mt-3 leading-relaxed text-[var(--muted)]">{t(`about.${k}D`)}</p>
              </div>
            </Tilt>
          ))}
        </div>
      </section>

      {/* approach */}
      <section className="bg-[#081327] py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className={H2}>{t('about.approachT')}</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-[var(--muted)]">{t('about.approachSub')}</p>
          <ol className="relative mt-12 grid gap-6 md:grid-cols-4">
            <span className="absolute left-[12%] right-[12%] top-7 hidden h-px md:block" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,138,76,.5), transparent)' }} aria-hidden />
            {APPROACH.map(([I, k], n) => (
              <li key={k} className="relative">
                <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-[rgba(255,138,76,.6)] bg-[#0c1a33] text-[var(--gold-1)]"><I size={22} aria-hidden /></span>
                <span className="num-outline mt-4 block font-heading text-4xl font-extrabold leading-none">0{n + 1}</span>
                <h3 className="mt-3 text-lg font-bold leading-snug text-[var(--text)]">{t(`about.${k}`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t(`about.${k}d`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* values */}
      <section className="mesh dark-section py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className={H2}>{t('about.valuesT')}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([I, tk, dk]) => (
              <Tilt key={tk} max={9}>
                <div className="glass h-full rounded-3xl p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-[var(--gold-1)]"><I size={22} aria-hidden /></span>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-[var(--text)]">{t(tk)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t(dk)}</p>
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* engagement models */}
      <section className="bg-[#081327] py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className={H2}>{t('about.engageT')}</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-[var(--muted)]">{t('about.engageSub')}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {MODELS.map(([I, k, en]) => (
              <Tilt key={k} max={5}>
                <div className="relative h-full overflow-hidden rounded-3xl border border-[rgba(255,138,76,.4)] p-8" style={{ background: 'linear-gradient(160deg, rgba(255,90,15,.16), rgba(255,255,255,.02))' }}>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl text-[#07142b]" style={gold}><I size={24} aria-hidden /></span>
                  <h3 className="mt-5 text-2xl font-extrabold leading-snug text-[var(--text)]">{t(`about.${k}t`)}</h3>
                  <p className="mt-3 leading-relaxed text-[var(--muted)]">{t(`about.${k}d`)}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {t(`about.${k}l`).split('|').map((x) => (
                      <li key={x} className="flex items-start gap-2 text-sm leading-snug text-[var(--text)]"><Check size={16} className="mt-0.5 shrink-0 text-[var(--gold-1)]" aria-hidden />{x}</li>
                    ))}
                  </ul>
                  <Link to="/contact" state={{ scopeSummary: `Engagement model: ${en}.` }} className="btn-gold mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm leading-snug">
                    {t('about.engageBtn')} <ArrowUpRight size={16} aria-hidden />
                  </Link>
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      <TechStack title={t('about.techT')} />
    </>
  );
}