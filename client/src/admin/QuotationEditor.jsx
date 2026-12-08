import { useMemo, useState } from 'react';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { api } from '../utils/api.js';
import { inr } from './format.js';

const QUOTE_STATUSES = ['Draft', 'Sent', 'Accepted', 'Declined', 'Withdrawn'];
const HELP = {
  Draft: 'Only the team can see it.',
  Sent: 'The client can see it on their tracking page. The enquiry moves to "Quotation Sent".',
  Accepted: 'Shown as accepted. The enquiry moves to "Converted".',
  Declined: 'Shown to the client as declined.',
  Withdrawn: 'Shown to the client as withdrawn.',
};
const field = 'mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white/[0.04] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-white/30 outline-none focus:border-[var(--gold-1)] [color-scheme:dark]';
const lab = 'block text-xs font-medium leading-snug text-[var(--muted)]';

const toForm = (q) => ({
  title: q?.title || '',
  status: q?.status || 'Draft',
  items: q?.items?.length ? q.items.map((i) => ({ description: i.description, amount: String(i.amount) })) : [{ description: '', amount: '' }],
  discount: q?.discount ? String(q.discount) : '',
  gstPercent: q?.gstPercent ? String(q.gstPercent) : '',
  validUntil: q?.validUntil ? String(q.validUntil).slice(0, 10) : '',
  timeline: q?.timeline || '',
  paymentTerms: q?.paymentTerms || '',
  inclusions: q?.inclusions || '',
  exclusions: q?.exclusions || '',
  message: q?.message || '',
});

const r2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

export default function QuotationEditor({ enquiry, quotation, onBack, onSaved }) {
  const [f, setF] = useState(() => toForm(quotation));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  // preview only: the server recalculates and saves the real totals
  const calc = useMemo(() => {
    const subtotal = r2(f.items.reduce((a, i) => a + (Number(i.amount) || 0), 0));
    const discount = Number(f.discount) || 0;
    const taxable = Math.max(r2(subtotal - discount), 0);
    const gst = r2((taxable * (Number(f.gstPercent) || 0)) / 100);
    return { subtotal, discount, gst, total: r2(taxable + gst) };
  }, [f.items, f.discount, f.gstPercent]);

  const setItem = (i, k, v) => setF((s) => ({ ...s, items: s.items.map((it, n) => (n === i ? { ...it, [k]: v } : it)) }));
  const addItem = () => setF((s) => ({ ...s, items: [...s.items, { description: '', amount: '' }] }));
  const removeItem = (i) => setF((s) => ({ ...s, items: s.items.length > 1 ? s.items.filter((_, n) => n !== i) : s.items }));

  async function save() {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const updated = quotation ? await api.updateQuotation(enquiry._id, quotation._id, f) : await api.addQuotation(enquiry._id, f);
      onSaved(updated);
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  async function remove() {
    if (!window.confirm('Delete this draft quotation?')) return;
    setBusy(true);
    try { onSaved(await api.deleteQuotation(enquiry._id, quotation._id)); } catch (e) { setError(e.message); setBusy(false); }
  }

  return (
    <div className="p-5 sm:p-6">
      <button type="button" onClick={onBack} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] hover:text-[var(--text)]">
        <ArrowLeft size={16} aria-hidden /> Back to enquiry
      </button>
      <h2 className="mt-4 text-xl font-extrabold leading-snug text-[var(--text)]">{quotation ? `Edit ${quotation.number}` : 'New quotation'}</h2>
      <p className="mt-1 text-sm text-[var(--muted)]">For {enquiry.name} · <span className="font-mono">{enquiry.enquiryId}</span></p>

      <div className="mt-6 space-y-5">
        <label className={lab}>Title (shown to the client)
          <input className={field} value={f.title} onChange={set('title')} placeholder="e.g. Mobile app + admin panel, phase 1" maxLength={120} />
        </label>

        <fieldset>
          <legend className={lab}>Line items (amounts in ₹)</legend>
          <div className="mt-2 space-y-2">
            {f.items.map((it, i) => (
              <div key={i} className="flex items-start gap-2">
                <input aria-label={`Item ${i + 1} description`} className={`${field} !mt-0 flex-1`} value={it.description} onChange={(e) => setItem(i, 'description', e.target.value)} placeholder="Description" maxLength={200} />
                <input aria-label={`Item ${i + 1} amount`} className={`${field} !mt-0 w-28 shrink-0`} type="number" min="0" step="0.01" inputMode="decimal" value={it.amount} onChange={(e) => setItem(i, 'amount', e.target.value)} placeholder="Amount" />
                <button type="button" onClick={() => removeItem(i)} aria-label={`Remove item ${i + 1}`} className="grid h-[42px] w-10 shrink-0 place-items-center rounded-xl border border-[var(--line)] text-[var(--muted)] hover:text-red-300">
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addItem} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--gold-1)] hover:underline"><Plus size={15} aria-hidden /> Add item</button>
        </fieldset>

        <div className="grid grid-cols-2 gap-3">
          <label className={lab}>Discount (₹)
            <input className={field} type="number" min="0" step="0.01" inputMode="decimal" value={f.discount} onChange={set('discount')} placeholder="0" />
          </label>
          <label className={lab}>GST % (0 if not applicable)
            <input className={field} type="number" min="0" max="100" step="0.01" inputMode="decimal" value={f.gstPercent} onChange={set('gstPercent')} placeholder="0" />
          </label>
        </div>

        <dl className="space-y-1.5 rounded-xl border border-[var(--line)] bg-white/[0.03] p-4 text-sm">
          <div className="flex justify-between"><dt className="text-[var(--muted)]">Subtotal</dt><dd className="text-[var(--text)]">{inr(calc.subtotal)}</dd></div>
          {calc.discount > 0 && <div className="flex justify-between"><dt className="text-[var(--muted)]">Discount</dt><dd className="text-[var(--text)]">− {inr(calc.discount)}</dd></div>}
          {calc.gst > 0 && <div className="flex justify-between"><dt className="text-[var(--muted)]">GST ({f.gstPercent}%)</dt><dd className="text-[var(--text)]">{inr(calc.gst)}</dd></div>}
          <div className="flex justify-between border-t border-[var(--line)] pt-2 text-base font-bold"><dt className="text-[var(--text)]">Total</dt><dd className="text-[var(--gold-1)]">{inr(calc.total)}</dd></div>
        </dl>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className={lab}>Valid until
            <input className={field} type="date" value={f.validUntil} onChange={set('validUntil')} />
          </label>
          <label className={lab}>Estimated timeline
            <input className={field} value={f.timeline} onChange={set('timeline')} placeholder="e.g. 10 to 12 weeks" maxLength={200} />
          </label>
        </div>

        <label className={lab}>Payment terms
          <textarea className={field} rows={3} value={f.paymentTerms} onChange={set('paymentTerms')} placeholder="e.g. 40% on agreement, 40% on design sign-off, 20% on launch" maxLength={1000} />
        </label>
        <label className={lab}>What is included
          <textarea className={field} rows={4} value={f.inclusions} onChange={set('inclusions')} maxLength={2000} />
        </label>
        <label className={lab}>What is not included
          <textarea className={field} rows={3} value={f.exclusions} onChange={set('exclusions')} maxLength={2000} />
        </label>
        <label className={lab}>Message to the client
          <textarea className={field} rows={3} value={f.message} onChange={set('message')} maxLength={2000} />
        </label>

        <label className={lab}>Quotation status
          <select className={field} value={f.status} onChange={set('status')}>{QUOTE_STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
          <span className="mt-1.5 block text-xs leading-snug text-[var(--muted)]">{HELP[f.status]}</span>
        </label>

        {error && <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={save} disabled={busy} className="btn-gold rounded-full px-7 py-3 text-sm leading-snug disabled:opacity-60">{busy ? 'Saving…' : 'Save quotation'}</button>
          <button type="button" onClick={onBack} className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold leading-snug text-[var(--text)] hover:bg-white/5">Cancel</button>
          {quotation?.status === 'Draft' && (
            <button type="button" onClick={remove} disabled={busy} className="ml-auto text-sm font-semibold text-red-300 hover:underline">Delete draft</button>
          )}
        </div>
      </div>
    </div>
  );
}