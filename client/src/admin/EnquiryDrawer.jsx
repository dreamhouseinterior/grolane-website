import { useEffect, useRef, useState } from 'react';
import { X, Phone, Mail, MessageCircle, Plus, FileText, Eye, Lock } from 'lucide-react';
import { api } from '../utils/api.js';
import StatusBadge, { QuoteBadge, STATUS_LIST } from './StatusBadge.jsx';
import QuotationEditor from './QuotationEditor.jsx';
import { formatDateTime, inr } from './format.js';

const box = 'rounded-2xl border border-[var(--line)] p-4 sm:p-5';
const field = 'w-full rounded-xl border border-[var(--line)] bg-white/[0.04] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-white/30 outline-none focus:border-[var(--gold-1)] [color-scheme:dark]';

function Section({ title, children, action }) {
  return (
    <section className={box} style={{ background: 'var(--surface)' }}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold leading-snug text-[var(--text)]">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

function Row({ label, children }) {
  if (!children) return null;
  return (
    <div className="flex flex-col gap-0.5 py-2 sm:flex-row sm:gap-4">
      <dt className="w-32 shrink-0 text-xs text-[var(--muted)]">{label}</dt>
      <dd className="min-w-0 break-words text-sm leading-snug text-[var(--text)]">{children}</dd>
    </div>
  );
}

export default function EnquiryDrawer({ enquiry: e, onClose, onUpdated }) {
  const [status, setStatus] = useState(e.status);
  const [followUp, setFollowUp] = useState(e.followUpDate ? String(e.followUpDate).slice(0, 10) : '');
  const [note, setNote] = useState('');
  const [toClient, setToClient] = useState(false);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [flash, setFlash] = useState('');
  const [quote, setQuote] = useState(undefined); // undefined = enquiry view, null = new quotation, object = editing
  const closeRef = useRef(null);

  useEffect(() => {
    setStatus(e.status);
    setFollowUp(e.followUpDate ? String(e.followUpDate).slice(0, 10) : '');
  }, [e._id, e.status, e.followUpDate]);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (ev) => ev.key === 'Escape' && onCloseRef.current();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, []);

  const dirty = status !== e.status || followUp !== (e.followUpDate ? String(e.followUpDate).slice(0, 10) : '');

  async function run(name, body, after) {
    if (busy) return;
    setBusy(name);
    setError('');
    setFlash('');
    try {
      const u = await api.updateEnquiry(e._id, body);
      onUpdated(u);
      after?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy('');
    }
  }

  const saveStatus = () => {
    const body = {};
    if (status !== e.status) body.status = status;
    if (followUp !== (e.followUpDate ? String(e.followUpDate).slice(0, 10) : '')) body.followUpDate = followUp || null;
    run('status', body, () => setFlash('Saved'));
  };
  const addNote = () => run('note', { note, noteVisibility: toClient ? 'client' : 'internal' }, () => { setNote(''); setToClient(false); setFlash('Note added'); });

  const wa = String(e.phone || '').replace(/\D/g, '');
  const notes = [...(e.notes || [])].reverse();

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`Enquiry ${e.enquiryId}`}>
      <button type="button" aria-label="Close" className="absolute inset-0 bg-black/70" onClick={onClose} tabIndex={-1} />
      <aside className="a-rise absolute inset-y-0 right-0 w-full max-w-xl overflow-y-auto border-l border-[var(--line)]" style={{ background: 'var(--ink)' }}>
        {quote !== undefined ? (
          <QuotationEditor
            enquiry={e}
            quotation={quote}
            onBack={() => setQuote(undefined)}
            onSaved={(u) => { onUpdated(u); setQuote(undefined); setFlash('Quotation saved'); }}
          />
        ) : (
          <>
            <header className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-[var(--line)] p-5" style={{ background: 'var(--ink)' }}>
              <div className="min-w-0">
                <h2 className="truncate text-lg font-extrabold leading-snug text-[var(--text)]">{e.name}</h2>
                <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]"><span className="font-mono">{e.enquiryId}</span><StatusBadge status={e.status} /></p>
              </div>
              <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--text)] hover:bg-white/5"><X size={16} /></button>
            </header>

            <div className="space-y-4 p-4 sm:p-5">
              {(error || flash) && (
                <p role={error ? 'alert' : 'status'} className={`rounded-xl border px-4 py-2.5 text-sm ${error ? 'border-red-500/40 bg-red-500/10 text-red-300' : 'border-[rgba(255,255,255,.15)] bg-white/[0.05] text-[var(--text)]'}`}>{error || flash}</p>
              )}

              <Section title="Status and follow-up">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-xs text-[var(--muted)]">Status
                    <select className={`${field} mt-1.5`} value={status} onChange={(ev) => setStatus(ev.target.value)}>{STATUS_LIST.map((s) => <option key={s}>{s}</option>)}</select>
                  </label>
                  <label className="text-xs text-[var(--muted)]">Follow-up date
                    <input type="date" className={`${field} mt-1.5`} value={followUp} onChange={(ev) => setFollowUp(ev.target.value)} />
                  </label>
                </div>
                <p className="mt-3 flex items-start gap-2 text-xs leading-snug text-[var(--muted)]"><Eye size={13} className="mt-0.5 shrink-0" aria-hidden /> The client sees the status on their tracking page. The follow-up date is private.</p>
                <button type="button" onClick={saveStatus} disabled={!dirty || !!busy} className="btn-gold mt-4 rounded-full px-6 py-2.5 text-sm leading-snug disabled:pointer-events-none disabled:opacity-40">{busy === 'status' ? 'Saving…' : 'Save changes'}</button>
              </Section>

              <Section title="Contact">
                <div className="flex flex-wrap gap-2">
                  <a href={`tel:${String(e.phone).replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3.5 py-2 text-sm text-[var(--text)] hover:bg-white/5"><Phone size={14} aria-hidden /> {e.phone}</a>
                  {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3.5 py-2 text-sm text-[var(--text)] hover:bg-white/5"><MessageCircle size={14} aria-hidden /> WhatsApp</a>}
                  <a href={`mailto:${e.email}`} className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--line)] px-3.5 py-2 text-sm text-[var(--text)] hover:bg-white/5"><Mail size={14} aria-hidden /> <span className="truncate">{e.email}</span></a>
                </div>
                <dl className="mt-3 divide-y divide-[var(--line)]">
                  <Row label="Language">{e.preferredLanguage === 'Other' && e.customLanguage ? `Other: ${e.customLanguage}` : e.preferredLanguage}</Row>
                  <Row label="Received">{formatDateTime(e.createdAt)}</Row>
                  <Row label="Budget">{e.budget}</Row>
                </dl>
              </Section>

              <Section title="What they want to build">
                <div className="flex flex-wrap gap-1.5">
                  {(e.projectTypes?.length ? e.projectTypes : [e.projectType]).filter(Boolean).map((t) => (
                    <span key={t} className="rounded-full border border-[var(--line)] bg-white/[0.05] px-3 py-1 text-xs leading-snug text-[var(--text)]">{t}</span>
                  ))}
                </div>
                <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--text)]">{e.idea}</p>
                {e.scopeSummary && <p className="mt-3 whitespace-pre-wrap break-words rounded-xl border border-[var(--line)] bg-white/[0.03] p-3 text-xs leading-relaxed text-[var(--muted)]">{e.scopeSummary}</p>}
              </Section>

              <Section
                title={`Quotations (${(e.quotations || []).length})`}
                action={<button type="button" onClick={() => setQuote(null)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--gold-1)] hover:underline"><Plus size={15} aria-hidden /> New quotation</button>}
              >
                {(e.quotations || []).length === 0 ? (
                  <p className="text-sm text-[var(--muted)]">No quotation yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {[...e.quotations].reverse().map((q) => (
                      <li key={q._id}>
                        <button type="button" onClick={() => setQuote(q)} className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-white/[0.03] p-3 text-left hover:border-[var(--gold-1)]">
                          <span className="flex min-w-0 items-center gap-3">
                            <FileText size={18} className="shrink-0 text-[var(--gold-1)]" aria-hidden />
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-semibold leading-snug text-[var(--text)]">{q.title || q.number}</span>
                              <span className="block font-mono text-xs text-[var(--muted)]">{q.number}</span>
                            </span>
                          </span>
                          <span className="flex shrink-0 flex-col items-end gap-1"><span className="text-sm font-bold text-[var(--text)]">{inr(q.total)}</span><QuoteBadge status={q.status} /></span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </Section>

              <Section title="Notes and updates">
                <textarea className={field} rows={3} value={note} onChange={(ev) => setNote(ev.target.value)} placeholder="Write a note…" maxLength={1000} aria-label="New note" />
                <label className="mt-2 flex cursor-pointer items-start gap-2 text-xs leading-snug text-[var(--text)]">
                  <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--gold-1)]" checked={toClient} onChange={(ev) => setToClient(ev.target.checked)} />
                  <span>Show this to the client on their tracking page<span className="block text-[var(--muted)]">Leave unticked for a private team note.</span></span>
                </label>
                <button type="button" onClick={addNote} disabled={!note.trim() || !!busy} className="mt-3 rounded-full border border-[var(--line)] px-5 py-2 text-sm font-semibold leading-snug text-[var(--text)] hover:bg-white/5 disabled:opacity-40">{busy === 'note' ? 'Adding…' : toClient ? 'Post update to client' : 'Add private note'}</button>

                {notes.length > 0 && (
                  <ul className="mt-4 space-y-3">
                    {notes.map((n, i) => (
                      <li key={i} className="rounded-xl border border-[var(--line)] bg-white/[0.03] p-3">
                        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--text)]">{n.text}</p>
                        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--muted)]">
                          {n.by || 'Admin'} · {formatDateTime(n.at)}
                          {n.visibility === 'client'
                            ? <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[var(--gold-1)]"><Eye size={11} aria-hidden /> Shown to client</span>
                            : <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-2 py-0.5"><Lock size={11} aria-hidden /> Private</span>}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </Section>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}