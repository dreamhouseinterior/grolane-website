import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Users, PencilRuler, Rocket, Search, Check, ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { LANGUAGES } from '../i18n/translations.js';
import { COMPANY } from '../config/company.js';
import { api } from '../utils/api.js';
import EnquiryTracker from '../components/EnquiryTracker.jsx';
import { PROJECT_TYPES } from '../data/projectTypes.js';

// const TYPES = ['Mobile Application', 'Web Application', 'Business Website', 'CRM / ERP Software', 'Fintech Application', 'E-commerce Platform', 'Custom Software', 'Other / New Idea'];
const BUDGETS = ['Not decided yet', 'Below ₹50,000', '₹50,000–₹1,00,000', '₹1,00,000–₹3,00,000', '₹3,00,000–₹5,00,000', 'Above ₹5,00,000', 'Prefer to discuss'];
const LANG_OPTIONS = [...LANGUAGES.map((l) => l.name), 'Other'];

const inp =
  'mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white/[0.04] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-white/30 transition-colors focus:border-[var(--gold-1)] focus:bg-white/[0.07] outline-none [color-scheme:dark]';
const lbl = 'block text-sm font-medium leading-snug text-[var(--text)]';

/* One contact detail. Hidden in production if the value isn't set in .env */
function InfoRow({ Icon, label, href, external, children, missingText }) {
  if (!children) {
    return import.meta.env.DEV ? (
      <div className="rounded-2xl border border-dashed border-white/20 p-4 text-sm leading-snug text-[var(--muted)]">{label}: {missingText}</div>
    ) : null;
  }
  const cls = 'group flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(255,138,76,.5)] hover:bg-white/[0.06]';
  const body = (
    <>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-[#07142b]" style={{ background: 'var(--gold-grad)' }}>
        <Icon size={20} aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block text-xs leading-snug text-[var(--muted)]">{label}</span>
        <span className="mt-0.5 block break-words font-semibold leading-snug text-[var(--text)]">{children}</span>
      </span>
    </>
  );
  return href ? (
    <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{body}</a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export default function Contact() {
  const { t, current } = useLang();
  const { state } = useLocation();
  const [form, setForm] = useState({
    name: '', countryCode: '+91', phone: '', email: '', preferredLanguage: current.name, customLanguage: '',
    projectTypes: state?.projectType ? [state.projectType] : [], budget: 'Not decided yet', idea: '', scopeSummary: state?.scopeSummary || '',
    onsite: false, onsiteCity: '', consent: false, website: '', // "website" = honeypot
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [doneId, setDoneId] = useState('');
  const [trackOpen, setTrackOpen] = useState(false);

  useEffect(() => setForm((f) => ({ ...f, preferredLanguage: current.name })), [current]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const toggleType = (x) => setForm((f) => ({
  ...f,
  projectTypes: f.projectTypes.includes(x) ? f.projectTypes.filter((y) => y !== x) : [...f.projectTypes, x],
}));

  async function submit(e) {
    e.preventDefault();
    if (loading) return;
    if (!form.projectTypes.length) { setError(t('form.typeRequired')); return; }
    setLoading(true);
    setError('');
    try {
      const scope = [
        form.scopeSummary,
        form.onsite ? `On-site team requested${form.onsiteCity ? ` at: ${form.onsiteCity}` : ''}.` : '',
      ].filter(Boolean).join(' ');
      const { enquiryId } = await api.createEnquiry({ ...form, phone: `${form.countryCode} ${form.phone}`, scopeSummary: scope });
      setDoneId(enquiryId);
    } catch (err) {
      setError(err.message); // inputs stay as they were
    } finally {
      setLoading(false);
    }
  }

  const tel = COMPANY.phone.replace(/[^\d+]/g, '');

  return (
    <>
      {/* header */}
      <section className="mesh dark-section relative overflow-hidden">
        <span className="a-spin pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-dashed" style={{ borderColor: 'rgba(255,138,76,.2)' }} aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:py-24">
          <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1.5 text-[var(--gold-1)]">
            <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--gold-1)]" />
            {t('contact.eyebrow')}
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[var(--text)] sm:text-5xl">{t('contact.title')}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{t('contact.sub')}</p>
        </div>
      </section>

      <section className="bg-[#081327] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 lg:grid-cols-[.85fr_1.15fr]">
          {/* LEFT: details + on-site offer */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-lg font-bold leading-snug text-[var(--text)]">{t('contact.reach')}</h2>

              <InfoRow Icon={Phone} label={t('contact.phone')} href={COMPANY.phone ? `tel:${tel}` : undefined} missingText="VITE_COMPANY_PHONE">
                {COMPANY.phone}
              </InfoRow>
              <InfoRow Icon={Mail} label={t('contact.email')} href={COMPANY.email ? `mailto:${COMPANY.email}` : undefined} missingText="VITE_COMPANY_EMAIL">
                {COMPANY.email}
              </InfoRow>
              <InfoRow Icon={MapPin} label={t('contact.address')} href={COMPANY.mapUrl || undefined} external missingText="VITE_COMPANY_ADDRESS">
                {COMPANY.address.length > 0 && COMPANY.address.map((line, i) => <span key={i} className="block font-medium">{line}</span>)}
              </InfoRow>
              <InfoRow Icon={MessageCircle} label={t('contact.wa')} href={COMPANY.whatsapp ? `https://wa.me/${COMPANY.whatsapp}` : undefined} external missingText="VITE_WHATSAPP_NUMBER">
                {COMPANY.whatsapp && t('contact.waSub')}
              </InfoRow>
            </div>

            {/* team at your location */}
            <div className="relative overflow-hidden rounded-3xl border border-[rgba(255,138,76,.4)] p-6 sm:p-7" style={{ background: 'linear-gradient(160deg, rgba(255,90,15,.16), rgba(255,255,255,.02))' }}>
              <span className="a-spin pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full border border-dashed" style={{ borderColor: 'rgba(255,138,76,.3)' }} aria-hidden />
              <span className="relative grid h-11 w-11 place-items-center rounded-xl text-[#07142b]" style={{ background: 'var(--gold-grad)' }}>
                <Users size={21} aria-hidden />
              </span>
              <h3 className="relative mt-4 text-xl font-bold leading-snug text-[var(--text)]">{t('onsite.title')}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-[var(--muted)]">{t('onsite.desc')}</p>

              <ol className="relative mt-6 space-y-5">
                <span className="absolute bottom-3 left-[17px] top-3 w-px bg-[rgba(255,138,76,.3)]" aria-hidden />
                {[[Users, 's1'], [PencilRuler, 's2'], [Rocket, 's3']].map(([I, k]) => (
                  <li key={k} className="relative flex gap-4">
                    <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[rgba(255,138,76,.6)] bg-[#0c1a33] text-[var(--gold-1)]">
                      <I size={16} aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold leading-snug text-[var(--text)]">{t(`onsite.${k}t`)}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-[var(--muted)]">{t(`onsite.${k}d`)}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="relative mt-6 border-t border-[rgba(255,138,76,.2)] pt-4 text-xs leading-relaxed text-[var(--muted)]">{t('onsite.note')}</p>
            </div>

            <button type="button" onClick={() => setTrackOpen(true)} className="flex w-full items-center justify-between rounded-2xl border border-[var(--line)] bg-white/[0.03] px-5 py-4 text-left font-semibold leading-snug text-[var(--text)] transition-colors hover:border-[rgba(255,138,76,.5)] hover:bg-white/[0.06]">
              <span className="flex items-center gap-3"><Search size={18} className="text-[var(--gold-1)]" aria-hidden />{t('track.open')}</span>
              <ArrowUpRight size={18} className="text-[var(--muted)]" aria-hidden />
            </button>
          </div>

          {/* RIGHT: form / confirmation */}
          <div className="glass rounded-3xl p-6 sm:p-9">
            {doneId ? (
              <div className="a-rise py-10 text-center">
                <span className="a-pop mx-auto grid h-16 w-16 place-items-center rounded-full text-[#07142b]" style={{ background: 'var(--gold-grad)' }}><Check size={30} /></span>
                <h2 className="mt-6 text-2xl font-extrabold leading-snug text-[var(--text)]">{t('done.title')}</h2>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[var(--muted)]">{t('done.sub')}</p>
                <p className="mt-8 text-xs text-[var(--muted)]">{t('done.id')}</p>
                <p className="mt-1 font-mono text-3xl font-semibold text-[var(--gold-1)]">{doneId}</p>
                <p className="mx-auto mt-3 max-w-sm text-xs leading-relaxed text-[var(--muted)]">{t('done.save')}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button type="button" onClick={() => setTrackOpen(true)} className="btn-gold rounded-full px-6 py-3 text-sm leading-snug">{t('done.track')}</button>
                  <button type="button" onClick={() => { setDoneId(''); setForm((f) => ({ ...f, idea: '', scopeSummary: '', consent: false })); }} className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold leading-snug text-[var(--text)] hover:bg-white/5">{t('done.new')}</button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h2 className="text-2xl font-extrabold leading-snug text-[var(--text)]">{t('form.title')}</h2>
                <p className="mt-1 text-sm text-[var(--muted)]">{t('form.sub')}</p>

                <div className="mt-7 space-y-5">
                  <label className={lbl}>{t('form.name')} *
                    <input className={inp} value={form.name} onChange={set('name')} required autoComplete="name" />
                  </label>

                  <div className="grid grid-cols-[104px_1fr] gap-3">
                    <label className={lbl}>{t('form.code')}
                      <select className={inp} value={form.countryCode} onChange={set('countryCode')}>
                        {['+91', '+1', '+44', '+971', '+65', '+61'].map((c) => <option key={c}>{c}</option>)}
                      </select>
                    </label>
                    <label className={lbl}>{t('form.phone')} *
                      <input className={inp} type="tel" inputMode="tel" value={form.phone} onChange={set('phone')} required autoComplete="tel-national" />
                    </label>
                  </div>

                  <label className={lbl}>{t('form.email')} *
                    <input className={inp} type="email" value={form.email} onChange={set('email')} required autoComplete="email" />
                  </label>

                  {/* <div className="grid gap-5 sm:grid-cols-2">
                    <label className={lbl}>{t('form.language')}
                      <select className={inp} value={form.preferredLanguage} onChange={set('preferredLanguage')}>
                        {LANG_OPTIONS.map((l) => <option key={l}>{l}</option>)}
                      </select>
                    </label>
                    <label className={lbl}>{t('form.type')} *
                      <select className={inp} value={form.projectType} onChange={set('projectType')} required>
                        <option value="">{t('form.select')}</option>
                        {TYPES.map((x) => <option key={x}>{x}</option>)}
                      </select>
                    </label>
                  </div> */}
                  <label className={lbl}>{t('form.language')}
  <select className={inp} value={form.preferredLanguage} onChange={set('preferredLanguage')}>
    {LANG_OPTIONS.map((l) => <option key={l}>{l}</option>)}
  </select>
</label>

<fieldset>
  <legend className={lbl}>{t('form.type')} * <span className="font-normal text-[var(--muted)]">({t('form.typeHint')})</span></legend>
  <div className="mt-2 flex flex-wrap gap-2">
    {PROJECT_TYPES.map((x) => {
      const on = form.projectTypes.includes(x);
      return (
        <button
          key={x}
          type="button"
          role="checkbox"
          aria-checked={on}
          onClick={() => toggleType(x)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm leading-snug transition-colors ${on ? 'border-transparent font-semibold text-[var(--ink)]' : 'border-[var(--line)] text-[var(--text)] hover:bg-white/5'}`}
          style={on ? { background: 'var(--gold-grad)' } : undefined}
        >
          {on && <Check size={14} aria-hidden />}{x}
        </button>
      );
    })}
  </div>
</fieldset>

                  {form.preferredLanguage === 'Other' && (
                    <label className={lbl}>{t('form.otherLang')}
                      <input className={inp} value={form.customLanguage} onChange={set('customLanguage')} />
                    </label>
                  )}

                  <label className={lbl}>{t('form.idea')} *
                    <textarea className={`${inp} resize-y`} rows={5} value={form.idea} onChange={set('idea')} placeholder={t('form.ideaHint')} required />
                  </label>

                  {form.scopeSummary && (
                    <p className="rounded-xl border border-[rgba(255,138,76,.35)] bg-[#ff5a0f]/10 p-3.5 text-sm leading-relaxed text-[var(--text)]">
                      <span className="font-semibold text-[var(--gold-1)]">{t('form.fromScope')}</span> {form.scopeSummary}
                    </p>
                  )}

                  <label className={lbl}>{t('form.budget')}
                    <select className={inp} value={form.budget} onChange={set('budget')}>
                      {BUDGETS.map((b) => <option key={b}>{b}</option>)}
                    </select>
                  </label>

                  {/* on-site request */}
                  <div className={`rounded-2xl border p-4 transition-colors ${form.onsite ? 'border-[rgba(255,138,76,.6)] bg-[#ff5a0f]/10' : 'border-[var(--line)] bg-white/[0.02]'}`}>
                    <label className="flex cursor-pointer items-start gap-3 text-sm leading-snug text-[var(--text)]">
                      <input type="checkbox" checked={form.onsite} onChange={set('onsite')} className="mt-0.5 h-4 w-4 accent-[#ff8a4c]" />
                      <span>{t('form.onsite')}</span>
                    </label>
                    {form.onsite && (
                      <label className={`${lbl} a-rise mt-3`}>{t('form.onsiteCity')}
                        <input className={inp} value={form.onsiteCity} onChange={set('onsiteCity')} />
                      </label>
                    )}
                  </div>

                  {/* honeypot: invisible to people, bots fill it */}
                  <input type="text" name="website" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

                  <label className="flex cursor-pointer items-start gap-3 text-sm leading-snug text-[var(--muted)]">
                    <input type="checkbox" checked={form.consent} onChange={set('consent')} className="mt-0.5 h-4 w-4 accent-[#ff8a4c]" />
                    <span>
                      {t('form.consent')} (<Link to="/privacy-policy" className="text-[var(--gold-1)] underline underline-offset-4">{t('footer.privacy')}</Link>) *
                    </span>
                  </label>

                  {error && <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

                  <button disabled={loading} className="btn-gold flex w-full items-center justify-center gap-2 rounded-full py-4 leading-snug disabled:pointer-events-none disabled:opacity-60">
                    {loading ? t('form.sending') : <>{t('form.submit')} <ArrowUpRight size={18} aria-hidden /></>}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <EnquiryTracker open={trackOpen} onClose={() => setTrackOpen(false)} initialId={doneId} />
    </>
  );
}