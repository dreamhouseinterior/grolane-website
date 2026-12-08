import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Download, X, ChevronLeft, ChevronRight, BellRing, Inbox, AlertTriangle } from 'lucide-react';
import { api } from '../utils/api.js';
import { PROJECT_TYPES } from '../data/projectTypes.js';
import StatusBadge, { STATUS_LIST } from './StatusBadge.jsx';
import EnquiryDrawer from './EnquiryDrawer.jsx';
import { Spinner, useAdminHead } from './AdminUi.jsx';
import { timeAgo, formatDay, inr } from './format.js';

const KEYS = ['q', 'status', 'projectType', 'preferredLanguage', 'followUp', 'from', 'to', 'sort'];
const LANGS = ['English', 'Kannada', 'Tamil', 'Telugu', 'Hindi', 'Other'];
const sel = 'w-full rounded-xl border border-[var(--line)] bg-white/[0.04] px-3 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--gold-1)] [color-scheme:dark]';
const cardBg = { background: 'var(--surface)' };

const overdue = (e) => e.followUpDate && new Date(e.followUpDate) < new Date() && !['Converted', 'Closed'].includes(e.status);
const latestQuote = (e) => (e.quotations || []).slice(-1)[0];

function Quote({ e }) {
  const q = latestQuote(e);
  if (!q) return <span className="text-xs text-[var(--muted)]">No quotation</span>;
  return <span className="text-xs leading-snug text-[var(--text)]">{inr(q.total)} <span className="text-[var(--muted)]">· {q.status}</span></span>;
}

function FollowUp({ e }) {
  if (!e.followUpDate) return <span className="text-xs text-[var(--muted)]">Not set</span>;
  const late = overdue(e);
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold leading-snug ${late ? 'text-orange-400' : 'text-[var(--text)]'}`}>
      {late && <BellRing size={13} aria-hidden />} {formatDay(String(e.followUpDate).slice(0, 10))}
    </span>
  );
}

export default function Enquiries() {
  useAdminHead('Enquiries');
  const [params, setParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [qText, setQText] = useState(params.get('q') || '');

  const get = (k) => params.get(k) || '';
  const filters = Object.fromEntries(KEYS.map((k) => [k, get(k)]).filter(([, v]) => v));
  const page = Number(get('page')) || 1;

  const setFilter = useCallback((k, v) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (v) next.set(k, v); else next.delete(k);
      if (k !== 'page') next.delete('page');
      return next;
    }, { replace: true });
  }, [setParams]);

  // search box: wait 350 ms after typing stops; follow external changes (dashboard links)
  const urlQ = params.get('q') || '';
  useEffect(() => { setQText(urlQ); }, [urlQ]);
  useEffect(() => {
    const t = setTimeout(() => { if (qText !== urlQ) setFilter('q', qText); }, 350);
    return () => clearTimeout(t);
  }, [qText]); // eslint-disable-line react-hooks/exhaustive-deps

  const key = params.toString();
  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');
    api.listEnquiries({ ...filters, page, limit: 20 })
      .then((d) => alive && setData(d))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const onUpdated = (u) => setData((d) => (d ? { ...d, items: d.items.map((i) => (i._id === u._id ? u : i)) } : d));
  const selected = data?.items.find((i) => i._id === selectedId) || null;
  const active = Object.keys(filters).length > 0;
  const clear = () => { setQText(''); setParams({}, { replace: true }); };
  const items = data?.items || [];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold leading-snug text-[var(--text)] sm:text-3xl">Enquiries</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">{data ? `${data.total} ${data.total === 1 ? 'enquiry' : 'enquiries'}${active ? ' match your filters' : ''}` : 'Loading…'}</p>
        </div>
        <a href={api.exportCsvUrl(filters)} className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold leading-snug text-[var(--text)] hover:bg-white/5">
          <Download size={15} aria-hidden /> Export CSV{active ? ' (filtered)' : ''}
        </a>
      </div>

      {/* filters */}
      <div className="mt-6 rounded-2xl border border-[var(--line)] p-4" style={cardBg}>
        <div className="relative">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" aria-hidden />
          <input value={qText} onChange={(e) => setQText(e.target.value)} placeholder="Search name, phone, email or enquiry ID" aria-label="Search enquiries"
            className={`${sel} pl-10`} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <select aria-label="Status" className={sel} value={get('status')} onChange={(e) => setFilter('status', e.target.value)}>
            <option value="">All statuses</option>
            {STATUS_LIST.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select aria-label="Project type" className={sel} value={get('projectType')} onChange={(e) => setFilter('projectType', e.target.value)}>
            <option value="">All project types</option>
            {PROJECT_TYPES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select aria-label="Language" className={sel} value={get('preferredLanguage')} onChange={(e) => setFilter('preferredLanguage', e.target.value)}>
            <option value="">All languages</option>
            {LANGS.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select aria-label="Sort" className={sel} value={get('sort')} onChange={(e) => setFilter('sort', e.target.value)}>
            <option value="">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-[var(--muted)]">From
            <input type="date" className={`${sel} !w-auto`} value={get('from')} onChange={(e) => setFilter('from', e.target.value)} />
          </label>
          <label className="flex items-center gap-2 text-xs text-[var(--muted)]">To
            <input type="date" className={`${sel} !w-auto`} value={get('to')} onChange={(e) => setFilter('to', e.target.value)} />
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-[var(--text)]">
            <input type="checkbox" className="h-4 w-4 accent-[var(--gold-1)]" checked={get('followUp') === 'overdue'} onChange={(e) => setFilter('followUp', e.target.checked ? 'overdue' : '')} />
            Overdue follow-ups only
          </label>
          {active && (
            <button type="button" onClick={clear} className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] hover:bg-white/5">
              <X size={13} aria-hidden /> Clear filters
            </button>
          )}
        </div>
      </div>

      {error && (
        <div role="alert" className="mt-6 flex items-center gap-3 rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
          <AlertTriangle size={18} className="shrink-0" aria-hidden /> {error}
        </div>
      )}

      {loading && !data && <Spinner />}

      {data && items.length === 0 && !loading && (
        <div className="mt-6 rounded-2xl border border-[var(--line)] p-10 text-center" style={cardBg}>
          <Inbox size={32} className="mx-auto text-[var(--gold-1)]" aria-hidden />
          <p className="mt-3 font-semibold text-[var(--text)]">{active ? 'No enquiries match these filters' : 'No enquiries yet'}</p>
          {active && <button type="button" onClick={clear} className="mt-3 text-sm font-semibold text-[var(--gold-1)] hover:underline">Clear filters</button>}
        </div>
      )}

      {items.length > 0 && (
        <div className={`mt-6 transition-opacity ${loading ? 'opacity-60' : ''}`}>
          {/* desktop table */}
          <div className="hidden overflow-hidden rounded-2xl border border-[var(--line)] md:block" style={cardBg}>
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--line)] text-xs text-[var(--muted)]">
                <tr>
                  {['Enquiry', 'Wants', 'Status', 'Quotation', 'Follow-up', 'Received'].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {items.map((e) => (
                  <tr key={e._id} tabIndex={0} onClick={() => setSelectedId(e._id)} onKeyDown={(ev) => ev.key === 'Enter' && setSelectedId(e._id)}
                    className="cursor-pointer align-top hover:bg-white/[0.04] focus-visible:bg-white/[0.06]">
                    <td className="px-4 py-3">
                      <p className="font-semibold leading-snug text-[var(--text)]">{e.name}</p>
                      <p className="font-mono text-xs text-[var(--muted)]">{e.enquiryId}</p>
                    </td>
                    <td className="max-w-[200px] px-4 py-3 text-xs leading-snug text-[var(--text)]">{e.projectType}</td>
                    <td className="px-4 py-3"><StatusBadge status={e.status} /></td>
                    <td className="px-4 py-3"><Quote e={e} /></td>
                    <td className="px-4 py-3"><FollowUp e={e} /></td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-[var(--muted)]">{timeAgo(e.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* mobile cards */}
          <ul className="space-y-3 md:hidden">
            {items.map((e) => (
              <li key={e._id}>
                <button type="button" onClick={() => setSelectedId(e._id)} className="block w-full rounded-2xl border border-[var(--line)] p-4 text-left hover:border-[var(--gold-1)]" style={cardBg}>
                  <span className="flex items-start justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block truncate font-semibold leading-snug text-[var(--text)]">{e.name}</span>
                      <span className="block font-mono text-xs text-[var(--muted)]">{e.enquiryId}</span>
                    </span>
                    <StatusBadge status={e.status} />
                  </span>
                  <span className="mt-2 block text-xs leading-snug text-[var(--muted)]">{e.projectType}</span>
                  <span className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <Quote e={e} />
                    <FollowUp e={e} />
                    <span className="text-xs text-[var(--muted)]">{timeAgo(e.createdAt)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {/* pagination */}
          <div className="mt-5 flex items-center justify-between gap-3">
            <p className="text-xs text-[var(--muted)]">Page {data.page} of {data.pages}</p>
            <div className="flex gap-2">
              <button type="button" disabled={data.page <= 1} onClick={() => setFilter('page', String(data.page - 1))} className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--text)] hover:bg-white/5 disabled:opacity-40">
                <ChevronLeft size={15} aria-hidden /> Previous
              </button>
              <button type="button" disabled={data.page >= data.pages} onClick={() => setFilter('page', String(data.page + 1))} className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--text)] hover:bg-white/5 disabled:opacity-40">
                Next <ChevronRight size={15} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      )}

      {selected && <EnquiryDrawer enquiry={selected} onClose={() => setSelectedId(null)} onUpdated={onUpdated} />}
    </div>
  );
}





// export default function Enquiries() {
//   return (
//     <div>
//       <h1 className="text-2xl font-extrabold leading-snug text-[var(--text)] sm:text-3xl">Enquiries</h1>
//       <p className="mt-2 text-sm text-[var(--muted)]">The searchable table arrives in the next stage.</p>
//     </div>
//   );
// }