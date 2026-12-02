import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Smartphone, Globe, LayoutTemplate, Building2, Wallet, Code2,
  CreditCard, MapPin, ShieldCheck, Languages, Plug,
  Lightbulb, PenTool, RefreshCw, Check, ArrowLeft, ArrowRight, Sparkles,
} from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';

// `v` = English value sent to the team (matches the contact form options)
const PLATFORMS = [
  { k: 'p1', v: 'Mobile Application', I: Smartphone },
  { k: 'p2', v: 'Web Application', I: Globe },
  { k: 'p3', v: 'Business Website', I: LayoutTemplate },
  { k: 'p4', v: 'CRM / ERP Software', I: Building2 },
  { k: 'p5', v: 'Fintech Application', I: Wallet },
  { k: 'p6', v: 'Custom Software', I: Code2 },
];
const MODULES = [
  { k: 'm1', v: 'Payments', I: CreditCard },
  { k: 'm2', v: 'Maps / Tracking', I: MapPin },
  { k: 'm3', v: 'Admin Panel', I: ShieldCheck },
  { k: 'm4', v: 'Multi-Language', I: Languages },
  { k: 'm5', v: 'Custom APIs', I: Plug },
];
const STAGES = [
  { k: 'st1', v: 'Just an Idea', I: Lightbulb },
  { k: 'st2', v: 'Wireframes Ready', I: PenTool },
  { k: 'st3', v: 'Upgrading Existing System', I: RefreshCw },
];

function Tile({ I, label, on, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`relative flex flex-col items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-1 ${
        on ? 'border-[var(--gold-1)] bg-[#c9973f]/15 shadow-[0_0_40px_-10px_rgba(240,217,160,.55)]' : 'border-[var(--line)] bg-white/[0.03] hover:border-white/30'
      }`}
    >
      <span className={`grid h-10 w-10 place-items-center rounded-xl ${on ? 'text-[#1a1204]' : 'bg-white/10 text-[var(--gold-1)]'}`} style={on ? { background: 'var(--gold-grad)' } : undefined}>
        <I size={20} aria-hidden />
      </span>
      <span className="text-sm font-semibold leading-snug text-[var(--text)]">{label}</span>
      {on && <Check size={16} className="absolute right-3 top-3 text-[var(--gold-1)]" aria-hidden />}
    </button>
  );
}

export default function ScopeBuilder() {
  const { t } = useLang();
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [platform, setPlatform] = useState(null);
  const [modules, setModules] = useState([]);
  const [stage, setStage] = useState(null);

  const toggle = (m) => setModules((s) => (s.find((x) => x.k === m.k) ? s.filter((x) => x.k !== m.k) : [...s, m]));
  const restart = () => { setStep(1); setPlatform(null); setModules([]); setStage(null); };

  const summary = platform
    ? `I want to build a ${platform.v}${modules.length ? ` with ${modules.map((m) => m.v).join(', ')}` : ''}.${stage ? ` Current stage: ${stage.v}.` : ''}`
    : '';

  const send = () => nav('/contact', { state: { projectType: platform.v, scopeSummary: summary } });

  return (
    <section className="bg-[#0a0f1c] py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="max-w-2xl text-3xl font-extrabold leading-tight text-[var(--text)] sm:text-4xl">{t('scope.title')}</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-[var(--muted)]">{t('scope.sub')}</p>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.1fr_.9fr]">
          {/* wizard */}
          <div className="glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex flex-1 gap-2" aria-hidden>
                {[1, 2, 3].map((n) => (
                  <span key={n} className="h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                    <span className="block h-full transition-all duration-500" style={{ width: step >= n ? '100%' : '0%', background: 'var(--gold-grad)' }} />
                  </span>
                ))}
              </div>
              <span className="eyebrow whitespace-nowrap text-[var(--gold-1)]">{t('scope.stepOf').replace('{n}', step)}</span>
            </div>

            <div key={step} className="a-rise mt-7">
              {step === 1 && (
                <>
                  <h3 className="text-xl font-bold leading-snug text-[var(--text)]">{t('scope.q1')}</h3>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {PLATFORMS.map((p) => (
                      <Tile key={p.k} I={p.I} label={t(`scope.${p.k}`)} on={platform?.k === p.k} onClick={() => { setPlatform(p); setStep(2); }} />
                    ))}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h3 className="text-xl font-bold leading-snug text-[var(--text)]">{t('scope.q2')}</h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">{t('scope.multi')}</p>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {MODULES.map((m) => (
                      <Tile key={m.k} I={m.I} label={t(`scope.${m.k}`)} on={!!modules.find((x) => x.k === m.k)} onClick={() => toggle(m)} />
                    ))}
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h3 className="text-xl font-bold leading-snug text-[var(--text)]">{t('scope.q3')}</h3>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {STAGES.map((s) => (
                      <Tile key={s.k} I={s.I} label={t(`scope.${s.k}`)} on={stage?.k === s.k} onClick={() => setStage(s)} />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              {step > 1 ? (
                <button type="button" onClick={() => setStep(step - 1)} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold leading-snug text-[var(--text)] hover:bg-white/5">
                  <ArrowLeft size={16} /> {t('scope.back')}
                </button>
              ) : <span />}

              {step === 2 && (
                <button type="button" onClick={() => setStep(3)} className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm leading-snug">
                  {t('scope.next')} <ArrowRight size={16} />
                </button>
              )}
              {step === 3 && (
                <button type="button" disabled={!stage} onClick={send} className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm leading-snug disabled:opacity-40 disabled:pointer-events-none">
                  {t('scope.send')} <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>

          {/* live 3D blueprint */}
          <div className="tilt-card glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-[var(--gold-1)]">{t('scope.blueprint')}</p>
              {platform && <button type="button" onClick={restart} className="text-xs text-[var(--muted)] underline underline-offset-4 hover:text-[var(--text)]">{t('scope.restart')}</button>}
            </div>

            <div className="relative mx-auto mt-6 grid h-44 w-44 place-items-center">
              <span className="a-spin absolute inset-0 rounded-full border border-dashed" style={{ borderColor: 'rgba(240,217,160,.4)' }} />
              <span className="absolute inset-5 rounded-full" style={{ background: 'radial-gradient(circle, rgba(240,217,160,.18), transparent 70%)' }} />
              {platform ? (
                <platform.I key={platform.k} size={46} className="a-pop text-[var(--gold-1)]" aria-hidden />
              ) : (
                <Sparkles size={34} className="text-white/30" aria-hidden />
              )}
              {modules.map((m, i) => {
                const deg = (360 / modules.length) * i - 90;
                return (
                  <span key={m.k} className="a-pop absolute left-1/2 top-1/2 grid h-9 w-9 place-items-center rounded-full border border-[rgba(240,217,160,.5)] bg-[#0e1322] text-[var(--gold-1)]"
                    style={{ margin: '-18px 0 0 -18px', transform: `rotate(${deg}deg) translate(88px) rotate(${-deg}deg)` }}>
                    <m.I size={16} aria-hidden />
                  </span>
                );
              })}
            </div>

            {!platform ? (
              <p className="mt-6 text-center text-sm leading-relaxed text-[var(--muted)]">{t('scope.empty')}</p>
            ) : (
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-3">
                  <dt className="text-[var(--muted)]">{t('scope.platform')}</dt>
                  <dd className="text-right font-semibold leading-snug text-[var(--text)]">{t(`scope.${platform.k}`)}</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-3">
                  <dt className="text-[var(--muted)]">{t('scope.modules')}</dt>
                  <dd className="flex flex-wrap justify-end gap-1.5">
                    {modules.length ? modules.map((m) => (
                      <span key={m.k} className="a-pop rounded-full bg-white/10 px-2.5 py-1 text-xs leading-snug text-[var(--text)]">{t(`scope.${m.k}`)}</span>
                    )) : <span className="text-[var(--muted)]">{step > 2 ? t('scope.noModules') : '—'}</span>}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--muted)]">{t('scope.stage')}</dt>
                  <dd className="text-right font-semibold leading-snug text-[var(--text)]">{stage ? t(`scope.${stage.k}`) : '—'}</dd>
                </div>
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}











// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const PLATFORMS = ['Mobile Application', 'Web Application', 'Business Website', 'CRM / ERP Software', 'Fintech Application', 'Custom Software'];
// const MODULES = ['Payments', 'Maps / Tracking', 'Admin Panel', 'Multi-Language', 'Custom APIs'];
// const STAGES = ['Just an Idea', 'Wireframes Ready', 'Upgrading Existing System'];

// export default function ScopeBuilder() {
//   const nav = useNavigate();
//   const [step, setStep] = useState(1);
//   const [platform, setPlatform] = useState('');
//   const [modules, setModules] = useState([]);
//   const [stage, setStage] = useState('');

//   const toggle = (m) => setModules((s) => (s.includes(m) ? s.filter((x) => x !== m) : [...s, m]));
//   const summary = `I want to build a ${platform}${modules.length ? ` with ${modules.join(', ')}` : ''}. Current stage: ${stage}.`;
//   const chip = (active) => `px-4 py-2 rounded-full border text-sm ${active ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-slate-300 hover:border-indigo-600'}`;

//   return (
//     <section className="bg-white py-16">
//       <div className="mx-auto max-w-3xl px-4">
//         <h2 className="text-3xl font-bold">Quick Project Scope Builder</h2>
//         <p className="mt-2 text-sm">Step {step} of 3 — takes under a minute.</p>

//         <div className="mt-6 rounded-2xl border border-slate-200 bg-alabaster p-6">
//           {step === 1 && (
//             <fieldset><legend className="font-semibold text-ink mb-3">What do you want to build?</legend>
//               <div className="flex flex-wrap gap-2">{PLATFORMS.map((p) => (
//                 <button key={p} type="button" className={chip(platform === p)} onClick={() => { setPlatform(p); setStep(2); }}>{p}</button>
//               ))}</div>
//             </fieldset>
//           )}
//           {step === 2 && (
//             <fieldset><legend className="font-semibold text-ink mb-3">Which modules do you need?</legend>
//               <div className="flex flex-wrap gap-2">{MODULES.map((m) => (
//                 <button key={m} type="button" aria-pressed={modules.includes(m)} className={chip(modules.includes(m))} onClick={() => toggle(m)}>{m}</button>
//               ))}</div>
//               <button type="button" onClick={() => setStep(3)} className="mt-5 bg-ink text-white px-5 py-2 rounded-lg text-sm font-semibold">Next</button>
//             </fieldset>
//           )}
//           {step === 3 && !stage && (
//             <fieldset><legend className="font-semibold text-ink mb-3">Where are you right now?</legend>
//               <div className="flex flex-wrap gap-2">{STAGES.map((s) => (
//                 <button key={s} type="button" className={chip(false)} onClick={() => setStage(s)}>{s}</button>
//               ))}</div>
//             </fieldset>
//           )}
//           {step === 3 && stage && (
//             <div>
//               <p className="text-ink">{summary}</p>
//               <button type="button" className="mt-5 bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-semibold"
//                 onClick={() => nav('/contact', { state: { projectType: platform, scopeSummary: summary } })}>
//                 Send this to our team
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }
