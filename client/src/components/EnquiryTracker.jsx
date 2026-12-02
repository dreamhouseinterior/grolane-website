import { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';
import { api } from '../utils/api.js';

const FLOW = ['New', 'Contacted', 'Discussion', 'Requirement Gathering', 'Proposal Sent', 'Converted'];

const inp =
  'mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white/[0.04] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-white/30 focus:border-[var(--gold-1)] outline-none [color-scheme:dark]';

export default function EnquiryTracker({ open, onClose, initialId = '' }) {
  const { t, lang } = useLang();
  const [id, setId] = useState(initialId);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!open) return;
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

  const idx = result ? FLOW.indexOf(result.status) : -1;
  const date = result
    ? new Date(result.updatedAt).toLocaleDateString(`${lang}-IN`, { day: 'numeric', month: 'short', year: 'numeric' })
    : '';

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="trk-title" className="a-rise relative w-full max-w-md rounded-3xl border border-[var(--line)] bg-[#0e1322] p-7 shadow-2xl">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] text-[var(--text)] hover:bg-white/5">
          <X size={16} />
        </button>

        <h2 id="trk-title" className="pr-10 text-xl font-bold leading-snug text-[var(--text)]">{t('track.title')}</h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t('track.sub')}</p>

        <form onSubmit={check} className="mt-6 space-y-4">
          <label className="block text-sm font-medium text-[var(--text)]">{t('track.id')}
            <input className={`${inp} font-mono`} value={id} onChange={(e) => setId(e.target.value)} placeholder="GRL-2026-4821" required />
          </label>
          <label className="block text-sm font-medium text-[var(--text)]">{t('track.email')}
            <input className={inp} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </label>
          {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
          <button disabled={loading} className="btn-gold w-full rounded-full py-3 leading-snug disabled:opacity-60">
            {loading ? t('track.checking') : t('track.check')}
          </button>
        </form>

        {result && (
          <div className="a-rise mt-6 border-t border-[var(--line)] pt-5">
            <p className="text-xs text-[var(--muted)]">{t('track.status')}</p>
            {idx === -1 ? (
              <p className="mt-1 text-lg font-bold text-[var(--text)]">{t(`track.s.${result.status}`)}</p>
            ) : (
              <ol className="mt-3 space-y-2.5">
                {FLOW.map((s, i) => (
                  <li key={s} className={`flex items-center gap-3 text-sm leading-snug ${i <= idx ? 'text-[var(--text)]' : 'text-white/35'}`}>
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${i < idx ? 'text-[#1a1204]' : i === idx ? 'text-[#1a1204] ring-4 ring-[rgba(240,217,160,.25)]' : 'border border-white/20'}`}
                      style={i <= idx ? { background: 'var(--gold-grad)' } : undefined}
                    >
                      {i <= idx && <Check size={13} />}
                    </span>
                    <span className={i === idx ? 'font-semibold' : ''}>{t(`track.s.${s}`)}</span>
                  </li>
                ))}
              </ol>
            )}
            <p className="mt-4 text-xs text-[var(--muted)]">{t('track.updated')}: {date}</p>
          </div>
        )}
      </div>
    </div>
  );
}