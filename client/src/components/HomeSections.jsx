import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight, Plus, Minus, CheckCircle2, MonitorPlay, CalendarClock, MessageCircleQuestion,
  ShieldCheck, FileCheck2, CalendarCheck, Building2, Lightbulb, Layers, Handshake, Check,
  Receipt, BookOpen, BellRing, Workflow, MessageCircle, PencilRuler, Rocket,
  ClipboardList, Server, Smartphone, Bug, Users, PackageCheck,
} from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { SERVICES } from '../data/services.js';
import { INDUSTRIES } from '../data/industries.js';
import { COMPANY } from '../config/company.js';
import ServiceArt from './ServiceArt.jsx';
import Tilt from './Tilt.jsx';

const H2 = 'text-3xl font-extrabold leading-snug text-[var(--text)] sm:text-4xl';
const gold = { background: 'var(--gold-grad)' };

/* ---------------- the delivery squad ---------------- */
const SQUAD = [
  { k: 'squad.pm', Icon: ClipboardList, color: '#f0abfc', tags: ['Requirements', 'Sprint planning', 'Coordination', 'Delivery'] },
  { k: 'squad.be', Icon: Server, color: '#7dd3fc', tags: ['Node.js', 'Java', 'Spring Boot', 'REST APIs'] },
  { k: 'squad.mob', Icon: Smartphone, color: '#fb923c', tags: ['Android', 'iOS', 'Flutter', 'Fintech apps'] },
  { k: 'squad.qa', Icon: Bug, color: '#86efac', tags: ['Manual', 'Automation', 'API', 'Performance'] },
];

export function SquadSection() {
  const { t } = useLang();
  return (
    <section className="py-20" style={{ background: 'var(--ink)' }}>
      <div className="mx-auto max-w-7xl px-5">
        <h2 className={`${H2} max-w-3xl`}>{t('squad.title')}</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">{t('squad.sub')}</p>
        <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <span className="absolute left-[12%] right-[12%] top-[34px] hidden h-px lg:block" style={{ background: 'linear-gradient(90deg, transparent, rgba(240,217,160,.45), transparent)' }} aria-hidden />
          {SQUAD.map(({ k, Icon, color, tags }) => (
            <Tilt key={k} max={7}>
              <div className="glass relative h-full rounded-3xl p-6">
                <span className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl border" style={{ borderColor: color, color, background: 'var(--surface)' }}><Icon size={24} aria-hidden /></span>
                <h3 className="mt-5 text-lg font-bold leading-snug text-[var(--text)]">{t(`${k}.t`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t(`${k}.d`)}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {tags.map((x) => <li key={x} className="rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] leading-snug text-[var(--text)]">{x}</li>)}
                </ul>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- engagement models ---------------- */
const MODELS = [
  { n: 1, Icon: Users, recommended: true, en: 'Dedicated Development Team' },
  { n: 2, Icon: Building2, en: 'On-site Development Team' },
  { n: 3, Icon: PackageCheck, en: 'End-to-End Product Development' },
];

export function EngagementModels() {
  const { t } = useLang();
  return (
    <section className="mesh dark-section py-20">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className={`${H2} max-w-3xl`}>{t('models.title')}</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">{t('models.sub')}</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {MODELS.map(({ n, Icon, recommended, en }) => (
            <Tilt key={n} max={5}>
              <div className={`relative flex h-full flex-col rounded-3xl border p-7 ${recommended ? 'border-[rgba(240,217,160,.6)]' : 'border-[var(--line)]'}`} style={{ background: recommended ? 'linear-gradient(160deg, rgba(201,151,63,.18), rgba(255,255,255,.03))' : 'rgba(255,255,255,.03)' }}>
                {recommended && <span className="absolute right-5 top-5 rounded-full px-3 py-1 text-[11px] font-bold leading-snug text-[var(--ink)]" style={gold}>{t('models.rec')}</span>}
                <span className="grid h-12 w-12 place-items-center rounded-2xl text-[var(--ink)]" style={gold}><Icon size={24} aria-hidden /></span>
                <h3 className="mt-5 text-xl font-extrabold leading-snug text-[var(--text)]">{t(`models.${n}t`)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{t(`models.${n}d`)}</p>
                <ul className="mt-5 space-y-2.5">
                  {t(`models.${n}l`).split('|').map((x) => (
                    <li key={x} className="flex items-start gap-2 text-sm leading-snug text-[var(--text)]"><Check size={16} className="mt-0.5 shrink-0 text-[var(--gold-1)]" aria-hidden />{x}</li>
                  ))}
                </ul>
                <Link to="/contact" state={{ scopeSummary: `Interested in: ${en}.` }} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold leading-snug text-[var(--gold-1)] hover:underline">
                  {t('models.btn')} <ArrowUpRight size={15} aria-hidden />
                </Link>
              </div>
            </Tilt>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{t('models.cta')}</p>
      </div>
    </section>
  );
}

/* ---------------- services overview ---------------- */
export function ServicesStrip() {
  const { t } = useLang();
  return (
    <section className="py-20" style={{ background: 'var(--ink)' }}>
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={`${H2} max-w-2xl`}>{t('svc.title')}</h2>
          <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold leading-snug text-[var(--text)] hover:bg-white/5">
            {t('home.svcAll')} <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Tilt key={s.id} max={5}>
              <Link to="/services" className="group block h-full overflow-hidden rounded-3xl border border-[var(--line)] transition-colors hover:border-[var(--gold-1)]" style={{ background: 'var(--surface)' }}>
                <ServiceArt id={s.id} className="h-44 w-full" />
                <div className="p-5">
                  <h3 className="text-lg font-bold leading-snug text-[var(--text)]">{t(`svc.${s.id}.t`)}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">{t(`svc.${s.id}.d`)}</p>
                </div>
              </Link>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- walk-in & showroom solutions ---------------- */
const WALK = [[Receipt, 'walk.1'], [BookOpen, 'walk.2'], [BellRing, 'walk.3'], [Workflow, 'walk.4']];

export function WalkInSolutions() {
  const { t } = useLang();
  return (
    <section className="mesh dark-section py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <h2 className={`${H2} max-w-2xl`}>{t('walk.title')}</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-[var(--muted)]">{t('walk.sub')}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {WALK.map(([I, k]) => (
              <Tilt key={k} max={6}>
                <div className="glass h-full rounded-2xl p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-xl text-[var(--ink)]" style={gold}><I size={21} aria-hidden /></span>
                  <h3 className="mt-4 font-bold leading-snug text-[var(--text)]">{t(`${k}t`)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t(`${k}d`)}</p>
                </div>
              </Tilt>
            ))}
          </div>
        </div>

        {/* illustrative screen: bars only, no figures */}
        <Tilt max={6}>
          <div className="glass rounded-3xl p-6" aria-hidden>
            <div className="flex items-center justify-between">
              <span className="flex gap-1.5">{['#ff5f57', '#febc2e', '#28c840'].map((c) => <i key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}</span>
              <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">{t('walk.sample')}</span>
            </div>
            {[['walk.m1', '78%', gold], ['walk.m2', '42%', { background: 'rgba(255,255,255,.35)' }], ['walk.m3', '24%', { background: '#fb923c' }]].map(([k, w, style], i) => (
              <div key={k} className="mt-5">
                <p className="text-xs text-[var(--muted)]">{t(k)}</p>
                <div className="mt-2 h-3 rounded-full bg-white/10"><div className="a-grow h-3 rounded-full" style={{ width: w, animationDelay: `${i * 0.25}s`, ...style }} /></div>
              </div>
            ))}
            <ul className="mt-6 space-y-2">
              {[0, 1, 2].map((i) => (
                <li key={i} className="flex items-center justify-between rounded-xl bg-white/[0.06] px-3 py-2.5"><i className="h-1.5 w-24 rounded bg-white/25" /><i className="h-1.5 w-12 rounded bg-white/20" /></li>
              ))}
            </ul>
          </div>
        </Tilt>
      </div>
    </section>
  );
}

/* ---------------- industries ---------------- */
export function IndustriesStrip() {
  const { t } = useLang();
  return (
    <section className="py-20" style={{ background: 'var(--ink)' }}>
      <div className="mx-auto max-w-7xl px-5">
        <h2 className={`${H2} max-w-3xl`}>{t('home.indT')}</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">{t('home.indSub')}</p>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((it) => (
            <li key={it.id}>
              <Tilt max={8}>
                <Link to="/industries" className={`glass block h-full rounded-2xl p-4 transition-colors hover:border-[var(--gold-1)] ${it.featured ? 'border-[rgba(240,217,160,.55)]' : ''}`}>
                  <span className="flex items-start justify-between gap-2">
                    <span className={`grid h-10 w-10 place-items-center rounded-xl ${it.featured ? 'text-[var(--ink)]' : 'bg-white/10 text-[var(--gold-1)]'}`} style={it.featured ? gold : undefined}><it.Icon size={20} aria-hidden /></span>
                    {it.featured && <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold leading-snug text-[var(--gold-1)]">{t('home.indFeat')}</span>}
                  </span>
                  <span className="mt-3 block text-sm font-semibold leading-snug text-[var(--text)]">{t(`ind.${it.id}.t`)}</span>
                </Link>
              </Tilt>
            </li>
          ))}
          <li>
            <Link to="/industries" className="flex h-full min-h-[104px] items-center justify-center gap-2 rounded-2xl border border-dashed border-[rgba(240,217,160,.5)] p-4 text-sm font-semibold leading-snug text-[var(--gold-1)] hover:bg-white/5">
              {t('home.indAll')} <ArrowUpRight size={16} aria-hidden />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ---------------- weekly progress ---------------- */
const WEEK = [[CheckCircle2, 'wk.1'], [MonitorPlay, 'wk.2'], [CalendarClock, 'wk.3'], [MessageCircleQuestion, 'wk.4']];

export function WeeklyTracking() {
  const { t } = useLang();
  return (
    <section className="mesh dark-section py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        <div>
          <h2 className={H2}>{t('wk.title')}</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-[var(--muted)]">{t('wk.intro')}</p>
          <ul className="mt-8 space-y-5">
            {WEEK.map(([I, k]) => (
              <li key={k} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[var(--ink)]" style={gold}><I size={21} aria-hidden /></span>
                <span>
                  <span className="block font-bold leading-snug text-[var(--text)]">{t(`${k}t`)}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[var(--muted)]">{t(`${k}d`)}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <Tilt max={6}>
          <div className="glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <p className="font-heading text-lg font-bold text-[var(--text)]">Week 3 update</p>
              <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">{t('wk.sample')}</span>
            </div>
            <div className="mt-5 h-2 rounded-full bg-white/10"><div className="a-grow h-2 w-3/5 rounded-full" style={gold} /></div>
            <p className="eyebrow mt-6 text-[var(--gold-1)]">COMPLETED THIS WEEK</p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text)]">
              {['Login and signup screens', 'Order list and filters', 'Payment test flow'].map((x) => (
                <li key={x} className="flex items-center gap-2"><Check size={15} className="text-[var(--gold-1)]" aria-hidden />{x}</li>
              ))}
            </ul>
            <p className="eyebrow mt-6 text-[var(--gold-1)]">NEXT WEEK</p>
            <p className="mt-2 text-sm text-[var(--muted)]">Notifications, admin reports, device testing</p>
            <p className="mt-6 flex items-start gap-2 rounded-xl border border-[rgba(240,217,160,.35)] bg-white/[0.04] p-3.5 text-sm leading-relaxed text-[var(--text)]">
              <MessageCircleQuestion size={17} className="mt-0.5 shrink-0 text-[var(--gold-1)]" aria-hidden /> Quick decision: which payment gateway should we connect first?
            </p>
          </div>
        </Tilt>
      </div>
    </section>
  );
}

/* ---------------- what happens when you contact us ---------------- */
const START = [[MessageCircle, 'start.1'], [PencilRuler, 'start.2'], [Rocket, 'start.3']];

export function SimpleStart() {
  const { t } = useLang();
  const wa = COMPANY.whatsapp ? `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(t('wa.msg'))}` : '';
  return (
    <section className="py-20" style={{ background: 'var(--ink)' }}>
      <div className="mx-auto max-w-7xl px-5">
        <h2 className={`${H2} max-w-3xl`}>{t('start.title')}</h2>
        <ol className="relative mt-12 grid gap-6 md:grid-cols-3">
          <span className="absolute left-[16%] right-[16%] top-7 hidden h-px md:block" style={{ background: 'linear-gradient(90deg, transparent, rgba(240,217,160,.5), transparent)' }} aria-hidden />
          {START.map(([I, k], n) => (
            <li key={k} className="relative">
              <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-[rgba(240,217,160,.6)] text-[var(--gold-1)]" style={{ background: 'var(--surface)' }}><I size={22} aria-hidden /></span>
              <span className="num-outline mt-4 block font-heading text-4xl font-extrabold leading-none">0{n + 1}</span>
              <h3 className="mt-3 text-lg font-bold leading-snug text-[var(--text)]">{t(`${k}t`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t(`${k}d`)}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/contact" state={{ scopeSummary: 'Requested a free consultation.' }} className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 leading-snug">
            {t('hero.cta1')} <ArrowUpRight size={17} aria-hidden />
          </Link>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 px-7 py-3.5 font-semibold leading-snug text-[var(--text)] hover:bg-[#25D366]/10">
              <MessageCircle size={18} className="text-[#25D366]" aria-hidden /> {t('footer.whatsapp')}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- why grolane ---------------- */
const WHY = [ShieldCheck, FileCheck2, CalendarCheck, Building2, Lightbulb, Layers, Handshake];

export function WhyGrolane() {
  const { t } = useLang();
  return (
    <section className="mesh dark-section py-20">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className={`${H2} max-w-3xl`}>{t('why.title')}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((I, i) => (
            <Tilt key={i} max={6}>
              <div className="glass h-full rounded-3xl p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-[var(--gold-1)]"><I size={22} aria-hidden /></span>
                <h3 className="mt-5 text-lg font-bold leading-snug text-[var(--text)]">{t(`why.${i + 1}t`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t(`why.${i + 1}d`)}</p>
              </div>
            </Tilt>
          ))}
          <div className="flex flex-col justify-between rounded-3xl border border-[rgba(240,217,160,.45)] p-6" style={{ background: 'linear-gradient(160deg, rgba(201,151,63,.18), rgba(255,255,255,.02))' }}>
            <p className="text-lg font-bold leading-snug text-[var(--text)]">{t('why.cta')}</p>
            <Link to="/contact" className="btn-gold mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm leading-snug">
              {t('nav.cta')} <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState(1);
  return (
    <section className="py-20" style={{ background: 'var(--ink)' }}>
      <div className="mx-auto max-w-3xl px-5">
        <h2 className={`${H2} text-center`}>{t('faq.title')}</h2>
        <div className="mt-10 space-y-3">
          {[1, 2, 3, 4, 5, 6, 7].map((n) => {
            const on = open === n;
            return (
              <div key={n} className={`rounded-2xl border transition-colors ${on ? 'border-[rgba(240,217,160,.55)] bg-white/[0.06]' : 'border-[var(--line)] bg-white/[0.03]'}`}>
                <h3>
                  <button type="button" id={`faq-q${n}`} aria-expanded={on} aria-controls={`faq-a${n}`} onClick={() => setOpen(on ? 0 : n)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold leading-snug text-[var(--text)]">
                    {t(`faq.${n}q`)}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--gold-1)]">{on ? <Minus size={16} /> : <Plus size={16} />}</span>
                  </button>
                </h3>
                {on && (
                  <div id={`faq-a${n}`} role="region" aria-labelledby={`faq-q${n}`} className="a-rise px-5 pb-5">
                    <p className="text-sm leading-relaxed text-[var(--muted)]">{t(`faq.${n}a`)}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
