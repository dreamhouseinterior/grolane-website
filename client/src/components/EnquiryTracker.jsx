import { useState, useEffect } from 'react';
import { X, Check, Pause, Lock, FileText, MessageSquare } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { api } from '../utils/api.js';

const FLOW = ['New', 'Contacted', 'Discussion', 'Requirement Gathering', 'Proposal Sent', 'Quotation Sent', 'Negotiation', 'Converted'];

const inp =
  'mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white/[0.04] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-white/30 focus:border-[var(--gold-1)] outline-none [color-scheme:dark]';

const inr = (n) => `₹${Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

function Detail({ label, children }) {
  if (!children) return null;
  return (
    <div className="py-2.5">
      <dt className="text-xs text-[var(--muted)]">{label}</dt>
      <dd className="mt-0.5 whitespace-pre-line break-words text-sm leading-relaxed text-[var(--text)]">{children}</dd>
    </div>
  );
}

function Quote({ q, t, date }) {
  return (
    <article className="rounded-2xl border border-[rgba(240,217,160,.35)] p-4 sm:p-5" style={{ background: 'linear-gradient(160deg, rgba(255,255,255,.05), rgba(255,255,255,.02))' }}>
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-mono text-xs text-[var(--muted)]">{q.number}</p>
          {q.title && <h4 className="mt-0.5 break-words text-base font-bold leading-snug text-[var(--text)]">{q.title}</h4>}
        </div>
        <span className="rounded-full border border-[rgba(240,217,160,.45)] px-3 py-1 text-xs font-semibold leading-snug text-[var(--gold-1)]">{t(`quote.s.${q.status}`)}</span>
      </header>

      <div className="mt-4 divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-white/[0.03] text-sm">
        <div className="flex justify-between px-3.5 py-2 text-xs text-[var(--muted)]"><span>{t('quote.item')}</span><span>{t('quote.amount')}</span></div>
        {q.items.map((i, n) => (
          <div key={n} className="flex items-start justify-between gap-4 px-3.5 py-2.5">
            <span className="min-w-0 break-words leading-snug text-[var(--text)]">{i.description}</span>
            <span className="shrink-0 text-[var(--text)]">{inr(i.amount)}</span>
          </div>
        ))}
        <div className="space-y-1.5 px-3.5 py-3">
          <div className="flex justify-between"><span className="text-[var(--muted)]">{t('quote.subtotal')}</span><span className="text-[var(--text)]">{inr(q.subtotal)}</span></div>
          {q.discount > 0 && <div className="flex justify-between"><span className="text-[var(--muted)]">{t('quote.discount')}</span><span className="text-[var(--text)]">− {inr(q.discount)}</span></div>}
          {q.gstAmount > 0 && <div className="flex justify-between"><span className="text-[var(--muted)]">{t('quote.gst').replace('{p}', q.gstPercent)}</span><span className="text-[var(--text)]">{inr(q.gstAmount)}</span></div>}
          <div className="flex justify-between border-t border-[var(--line)] pt-2 text-base font-bold"><span className="text-[var(--text)]">{t('quote.total')}</span><span className="text-[var(--gold-1)]">{inr(q.total)}</span></div>
        </div>
      </div>

      <dl className="mt-2 divide-y divide-[var(--line)]">
        <Detail label={t('quote.valid')}>{q.validUntil && date(q.validUntil)}</Detail>
        <Detail label={t('quote.timeline')}>{q.timeline}</Detail>
        <Detail label={t('quote.payment')}>{q.paymentTerms}</Detail>
        <Detail label={t('quote.inc')}>{q.inclusions}</Detail>
        <Detail label={t('quote.exc')}>{q.exclusions}</Detail>
        <Detail label={t('quote.msg')}>{q.message}</Detail>
      </dl>
    </article>
  );
}

function Result({ r, t, date }) {
  const inFlow = FLOW.includes(r.status);
  // for On Hold / Closed, show progress up to the last normal stage they reached
  let reached = FLOW.indexOf(r.status);
  if (!inFlow) {
    for (let i = r.history.length - 1; i >= 0; i--) {
      const k = FLOW.indexOf(r.history[i].status);
      if (k !== -1) { reached = k; break; }
    }
    if (reached === -1) reached = 0;
  }
  const when = {};
  r.history.forEach((h) => { when[h.status] = h.at; });

  return (
    <div className="a-rise space-y-6 border-t border-[var(--line)] pt-5">
      <div>
        <p className="text-lg font-bold leading-snug text-[var(--text)]">{t('track.hello').replace('{name}', r.name)}</p>
        <p className="mt-1 font-mono text-xs text-[var(--gold-1)]">{r.enquiryId}</p>
        <p className="mt-3 text-xs text-[var(--muted)]">{t('track.wants')}</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {r.projectTypes.map((p) => <span key={p} className="rounded-full border border-[var(--line)] bg-white/[0.05] px-3 py-1 text-xs leading-snug text-[var(--text)]">{p}</span>)}
        </div>
        <p className="mt-3 text-xs text-[var(--muted)]">{t('track.submitted')} {date(r.createdAt)}</p>
      </div>

      {!inFlow && (
        <p className="flex items-start gap-2 rounded-xl border border-[rgba(240,217,160,.4)] bg-white/[0.05] p-3.5 text-sm leading-relaxed text-[var(--text)]">
          {r.status === 'On Hold' ? <Pause size={17} className="mt-0.5 shrink-0 text-[var(--gold-1)]" /> : <Lock size={17} className="mt-0.5 shrink-0 text-[var(--gold-1)]" />}
          {r.status === 'On Hold' ? t('track.onHold') : t('track.closedMsg')}
        </p>
      )}

      <section aria-label={t('track.progress')}>
        <h3 className="text-sm font-bold leading-snug text-[var(--text)]">{t('track.progress')}</h3>
        <ol className="mt-3 space-y-3">
          {FLOW.map((s, i) => {
            const done = i <= reached;
            const current = inFlow && i === reached;
            return (
              <li key={s} className={`flex items-start gap-3 text-sm leading-snug ${done ? 'text-[var(--text)]' : 'text-white/35'}`}>
                <span
                  className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${done ? 'text-[var(--ink)]' : 'border border-white/20'} ${current ? 'ring-4 ring-[rgba(240,217,160,.25)]' : ''}`}
                  style={done ? { background: 'var(--gold-grad)' } : undefined}
                >
                  {done && <Check size={13} />}
                </span>
                <span>
                  <span className={current ? 'font-semibold' : ''}>{t(`track.s.${s}`)}</span>
                  {done && when[s] && <span className="block text-xs text-[var(--muted)]">{date(when[s])}</span>}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <section>
        <h3 className="flex items-center gap-2 text-sm font-bold leading-snug text-[var(--text)]"><MessageSquare size={15} className="text-[var(--gold-1)]" aria-hidden /> {t('track.updatesT')}</h3>
        {r.updates.length === 0 ? (
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t('track.noUpdates')}</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {r.updates.map((u, i) => (
              <li key={i} className="rounded-xl border border-[var(--line)] bg-white/[0.04] p-3.5">
                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--text)]">{u.text}</p>
                <p className="mt-2 text-xs text-[var(--muted)]">Grolane · {date(u.at)}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h3 className="flex items-center gap-2 text-sm font-bold leading-snug text-[var(--text)]"><FileText size={15} className="text-[var(--gold-1)]" aria-hidden /> {t('track.quotesT')}</h3>
        {r.quotations.length === 0 ? (
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t('track.noQuotes')}</p>
        ) : (
          <div className="mt-3 space-y-4">{[...r.quotations].reverse().map((q) => <Quote key={q.id} q={q} t={t} date={date} />)}</div>
        )}
      </section>

      <p className="text-xs text-[var(--muted)]">{t('track.updated')}: {date(r.lastUpdate)}</p>
    </div>
  );
}

export default function EnquiryTracker({ open, onClose, initialId = '' }) {
  const { t, lang } = useLang();
  const [id, setId] = useState(initialId);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    setId(initialId);
    setResult(null);
    setError('');
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, initialId, onClose]);

  if (!open) return null;

  const date = (iso) => new Date(iso).toLocaleDateString(`${lang}-IN`, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

  async function check(e) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      setResult(await api.trackEnquiry({ enquiryId: id, email }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-3 backdrop-blur-sm sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="trk-title" className="a-rise flex max-h-[92vh] w-full max-w-2xl flex-col rounded-3xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl">
        <div className="flex shrink-0 items-start justify-between gap-3 p-5 pb-3 sm:p-7 sm:pb-3">
          <div>
            <h2 id="trk-title" className="text-xl font-bold leading-snug text-[var(--text)]">{t('track.title')}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{t('track.sub')}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--text)] hover:bg-white/5"><X size={16} /></button>
        </div>

        <div className="overflow-y-auto px-5 pb-6 sm:px-7 sm:pb-7">
          <form onSubmit={check} className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[var(--text)]">{t('track.id')}
              <input className={`${inp} font-mono`} value={id} onChange={(e) => setId(e.target.value)} placeholder="GRL-2026-4821" required />
            </label>
            <label className="block text-sm font-medium text-[var(--text)]">{t('track.email')}
              <input className={inp} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            </label>
            {error && <p role="alert" className="text-sm text-red-400 sm:col-span-2">{error}</p>}
            <button disabled={loading} className="btn-gold rounded-full py-3 leading-snug disabled:opacity-60 sm:col-span-2">{loading ? t('track.checking') : t('track.check')}</button>
          </form>

          {result && <div className="mt-6"><Result r={result} t={t} date={date} /></div>}
        </div>
      </div>
    </div>
  );
}





// import { useState, useEffect } from 'react';
// import { X, Check } from 'lucide-react';
// import { useLang } from '../i18n/LanguageContext.jsx';
// import { api } from '../utils/api.js';

// const FLOW = ['New', 'Contacted', 'Discussion', 'Requirement Gathering', 'Proposal Sent', 'Converted'];

// const inp =
//   'mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white/[0.04] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-white/30 focus:border-[var(--gold-1)] outline-none [color-scheme:dark]';

// export default function EnquiryTracker({ open, onClose, initialId = '' }) {
//   const { t, lang } = useLang();
//   const [id, setId] = useState(initialId);
//   const [email, setEmail] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [result, setResult] = useState(null);

//   useEffect(() => {
//     if (!open) return;
//     setId(initialId);
//     setResult(null);
//     setError('');
//     const onKey = (e) => e.key === 'Escape' && onClose();
//     document.addEventListener('keydown', onKey);
//     document.body.style.overflow = 'hidden';
//     return () => {
//       document.removeEventListener('keydown', onKey);
//       document.body.style.overflow = '';
//     };
//   }, [open, initialId, onClose]);

//   if (!open) return null;

//   async function check(e) {
//     e.preventDefault();
//     if (loading) return;
//     setLoading(true);
//     setError('');
//     setResult(null);
//     try {
//       setResult(await api.trackEnquiry({ enquiryId: id, email }));
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   const idx = result ? FLOW.indexOf(result.status) : -1;
//   const date = result
//     ? new Date(result.updatedAt).toLocaleDateString(`${lang}-IN`, { day: 'numeric', month: 'short', year: 'numeric' })
//     : '';

//   return (
//     <div className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
//       <div role="dialog" aria-modal="true" aria-labelledby="trk-title" className="a-rise relative w-full max-w-md rounded-3xl border border-[var(--line)] bg-[#0c1a33] p-7 shadow-2xl">
//         <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] text-[var(--text)] hover:bg-white/5">
//           <X size={16} />
//         </button>

//         <h2 id="trk-title" className="pr-10 text-xl font-bold leading-snug text-[var(--text)]">{t('track.title')}</h2>
//         <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t('track.sub')}</p>

//         <form onSubmit={check} className="mt-6 space-y-4">
//           <label className="block text-sm font-medium text-[var(--text)]">{t('track.id')}
//             <input className={`${inp} font-mono`} value={id} onChange={(e) => setId(e.target.value)} placeholder="GRL-2026-4821" required />
//           </label>
//           <label className="block text-sm font-medium text-[var(--text)]">{t('track.email')}
//             <input className={inp} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
//           </label>
//           {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
//           <button disabled={loading} className="btn-gold w-full rounded-full py-3 leading-snug disabled:opacity-60">
//             {loading ? t('track.checking') : t('track.check')}
//           </button>
//         </form>

//         {result && (
//           <div className="a-rise mt-6 border-t border-[var(--line)] pt-5">
//             <p className="text-xs text-[var(--muted)]">{t('track.status')}</p>
//             {idx === -1 ? (
//               <p className="mt-1 text-lg font-bold text-[var(--text)]">{t(`track.s.${result.status}`)}</p>
//             ) : (
//               <ol className="mt-3 space-y-2.5">
//                 {FLOW.map((s, i) => (
//                   <li key={s} className={`flex items-center gap-3 text-sm leading-snug ${i <= idx ? 'text-[var(--text)]' : 'text-white/35'}`}>
//                     <span
//                       className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${i < idx ? 'text-[#07142b]' : i === idx ? 'text-[#07142b] ring-4 ring-[rgba(255,138,76,.25)]' : 'border border-white/20'}`}
//                       style={i <= idx ? { background: 'var(--gold-grad)' } : undefined}
//                     >
//                       {i <= idx && <Check size={13} />}
//                     </span>
//                     <span className={i === idx ? 'font-semibold' : ''}>{t(`track.s.${s}`)}</span>
//                   </li>
//                 ))}
//               </ol>
//             )}
//             <p className="mt-4 text-xs text-[var(--muted)]">{t('track.updated')}: {date}</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }