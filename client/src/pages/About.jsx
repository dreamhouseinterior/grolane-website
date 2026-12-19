import { Link } from 'react-router-dom';
import { Target, Eye, MessageCircle, PencilRuler, BadgeCheck, Rocket, ShieldCheck, Users, Handshake, Code2, Smartphone, Server } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import Tilt from '../components/Tilt.jsx';
import TechStack from '../components/TechStack.jsx';
import { SquadSection, EngagementModels } from '../components/HomeSections.jsx';

const H2 = 'text-3xl font-extrabold leading-snug text-[var(--text)] sm:text-4xl';
const ring = { borderColor: 'rgba(240,217,160,.35)' };
const gold = { background: 'var(--gold-grad)' };

const APPROACH = [[MessageCircle, 'a1'], [PencilRuler, 'a2'], [BadgeCheck, 'a3'], [Rocket, 'a4']];
const VALUES = [
  [PencilRuler, 'quality.p1', 'quality.p1d'],
  [ShieldCheck, 'quality.p2', 'quality.p2d'],
  [Users, 'quality.p3', 'quality.p3d'],
  [Handshake, 'about.v4t', 'about.v4d'],
];

export default function About() {
  const { t } = useLang();

  return (
    <>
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
              {[[Code2, '50%', '0%'], [Smartphone, '7%', '75%'], [Server, '93%', '75%']].map(([I, l, tp], i) => (
                <i key={i} className="absolute grid h-11 w-11 place-items-center rounded-full border bg-[var(--surface)]" style={{ left: l, top: tp, transform: 'translate(-50%,-50%)', borderColor: 'rgba(240,217,160,.5)' }}>
                  <span className="a-spin grid place-items-center" style={{ animationDirection: 'reverse' }}><I size={18} className="text-[var(--gold-1)]" /></span>
                </i>
              ))}
            </span>
            <span className="a-spin absolute inset-12 rounded-full border border-dashed" style={{ ...ring, animationDirection: 'reverse', borderColor: 'rgba(255,255,255,.15)' }} />
            <img src="/logo/grolane-mark-light.png" alt="" className="a-float h-28 w-auto" />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20" style={{ background: 'var(--ink)' }}>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2">
          <p className="text-lg leading-relaxed text-[var(--text)] sm:text-xl">{t('about.overview')}</p>
          <Tilt>
            <div className="glass rounded-3xl p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl text-[var(--ink)]" style={gold}><Handshake size={24} aria-hidden /></span>
              <h2 className="mt-5 text-xl font-bold leading-snug text-[var(--text)]">{t('about.teamT')}</h2>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">{t('about.teamD')}</p>
            </div>
          </Tilt>
        </div>
      </section>

      <SquadSection />

      <section className="mesh dark-section py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2">
          {[[Target, 'mission'], [Eye, 'vision']].map(([I, k]) => (
            <Tilt key={k}>
              <div className="glass relative h-full overflow-hidden rounded-3xl p-8 sm:p-10">
                <span className="a-spin pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full border border-dashed" style={ring} aria-hidden />
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl text-[var(--ink)]" style={gold}><I size={26} aria-hidden /></span>
                <h2 className="relative mt-6 text-2xl font-extrabold leading-snug text-[var(--text)]">{t(`about.${k}T`)}</h2>
                <p className="relative mt-3 leading-relaxed text-[var(--muted)]">{t(`about.${k}D`)}</p>
              </div>
            </Tilt>
          ))}
        </div>
      </section>

      <section className="py-20" style={{ background: 'var(--ink)' }}>
        <div className="mx-auto max-w-7xl px-5">
          <h2 className={H2}>{t('about.approachT')}</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-[var(--muted)]">{t('about.approachSub')}</p>
          <ol className="relative mt-12 grid gap-6 md:grid-cols-4">
            <span className="absolute left-[12%] right-[12%] top-7 hidden h-px md:block" style={{ background: 'linear-gradient(90deg, transparent, rgba(240,217,160,.5), transparent)' }} aria-hidden />
            {APPROACH.map(([I, k], n) => (
              <li key={k} className="relative">
                <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border text-[var(--gold-1)]" style={{ background: 'var(--surface)', borderColor: 'rgba(240,217,160,.6)' }}><I size={22} aria-hidden /></span>
                <span className="num-outline mt-4 block font-heading text-4xl font-extrabold leading-none">0{n + 1}</span>
                <h3 className="mt-3 text-lg font-bold leading-snug text-[var(--text)]">{t(`about.${k}`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t(`about.${k}d`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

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

      <EngagementModels />

      <TechStack title={t('about.techT')} />
    </>
  );
}
