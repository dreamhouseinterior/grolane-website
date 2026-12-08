import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight, Plus, Minus, CheckCircle2, MonitorPlay, CalendarClock, MessageCircleQuestion,
  ShieldCheck, FileCheck2, CalendarCheck, Languages, Lightbulb, Layers, Handshake, Check,
} from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { LANGUAGES, translations } from '../i18n/translations.js';
import { SERVICES } from '../data/services.js';
import { INDUSTRIES } from '../data/industries.js';
import ServiceArt from './ServiceArt.jsx';
import Tilt from './Tilt.jsx';

const H2 = 'text-3xl font-extrabold leading-snug text-[var(--text)] sm:text-4xl';
const gold = { background: 'var(--gold-grad)' };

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

/* ---------------- language ---------------- */
export function LanguageSection() {
  const { t, lang, setLang } = useLang();
  const [tab, setTab] = useState(lang === 'en' ? 'hi' : lang);
  const pick = (k) => translations[tab]?.[k] ?? translations.en[k];

  return (
    <section className="py-20" style={{ background: 'var(--ink)' }}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        <div>
          <span className="grid h-12 w-12 place-items-center rounded-2xl text-[var(--ink)]" style={gold}><Languages size={24} aria-hidden /></span>
          <h2 className={`${H2} mt-5`}>{t('home.langT')}</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-[var(--muted)]">{t('home.langD')}</p>
          <p className="mt-5 text-lg font-bold leading-snug text-[var(--gold-1)]">{t('home.langE')}</p>
          <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">{t('home.langNote')}</p>
        </div>

        <div className="glass rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap gap-2" role="tablist">
            {LANGUAGES.map((l) => (
              <button key={l.code} type="button" role="tab" aria-selected={tab === l.code} onClick={() => setTab(l.code)}
                className={`rounded-full border px-4 py-2 text-sm leading-snug transition-colors ${tab === l.code ? 'border-transparent text-[var(--ink)]' : 'border-[var(--line)] text-[var(--text)] hover:bg-white/5'}`}
                style={tab === l.code ? gold : undefined}>
                {l.label}
              </button>
            ))}
          </div>
          <div key={tab} lang={tab} className="a-rise mt-6 min-h-[190px]">
            <p className="eyebrow text-[var(--gold-1)]">{pick('hero.eyebrow')}</p>
            <p className="mt-3 text-2xl font-extrabold leading-snug text-[var(--text)]">{pick('hero.title')}</p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{pick('hero.support')}</p>
          </div>
          <button type="button" onClick={() => setLang(tab)} disabled={lang === tab}
            className="btn-gold mt-4 rounded-full px-6 py-3 text-sm leading-snug disabled:pointer-events-none disabled:opacity-50">
            {t('home.langUse')}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- industries ---------------- */
export function IndustriesStrip() {
  const { t } = useLang();
  return (
    <section className="mesh dark-section py-20">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className={`${H2} max-w-3xl`}>{t('home.indT')}</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">{t('home.indSub')}</p>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {INDUSTRIES.map((it) => (
            <li key={it.id}>
              <Tilt max={8}>
                <Link to="/industries" className="glass block h-full rounded-2xl p-4 transition-colors hover:border-[var(--gold-1)]">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-[var(--gold-1)]"><it.Icon size={20} aria-hidden /></span>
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

/* ---------------- why grolane ---------------- */
const WHY = [ShieldCheck, FileCheck2, CalendarCheck, Languages, Lightbulb, Layers, Handshake];

export function WhyGrolane() {
  const { t } = useLang();
  return (
    <section className="py-20" style={{ background: 'var(--ink)' }}>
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
    <section className="mesh dark-section py-20">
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