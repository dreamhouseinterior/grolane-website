import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Inbox, Sparkles, MailOpen, BellRing, RefreshCw, ArrowUpRight, AlertTriangle } from 'lucide-react';
import { useAuth } from './AuthContext.jsx';
import { api } from '../utils/api.js';
import StatusBadge, { STATUS_TONES, STATUS_LIST } from './StatusBadge.jsx';
import { timeAgo, formatDay } from './format.js';

const card = 'rounded-2xl border border-[var(--line)]';
const cardBg = { background: 'var(--surface)' };

function Stat({ label, value, hint, Icon, to, warn }) {
  const body = (
    <div className={`${card} group h-full p-5 transition-colors ${to ? 'hover:border-[rgba(240,217,160,.5)]' : ''}`} style={{ ...cardBg, ...(warn ? { borderColor: 'rgba(251,146,60,.6)' } : {}) }}>
      <div className="flex items-start justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-xl" style={warn ? { background: 'rgba(251,146,60,.16)', color: '#fb923c' } : { background: 'var(--gold-grad)', color: 'var(--ink)' }}>
          <Icon size={19} aria-hidden />
        </span>
        {to && <ArrowUpRight size={16} className="text-[var(--muted)] transition-colors group-hover:text-[var(--gold-1)]" aria-hidden />}
      </div>
      <p className="mt-4 font-heading text-3xl font-extrabold leading-none text-[var(--text)]">{value}</p>
      <p className="mt-2 text-sm font-medium leading-snug text-[var(--text)]">{label}</p>
      <p className="mt-0.5 text-xs leading-snug text-[var(--muted)]">{hint}</p>
    </div>
  );
  return to ? <Link to={to} className="block h-full rounded-2xl">{body}</Link> : body;
}

function DailyChart({ daily }) {
  const max = Math.max(...daily.map((d) => d.count), 1);
  const total = daily.reduce((a, d) => a + d.count, 0);
  return (
    <div>
      <div className="flex h-44 items-end gap-1.5 sm:gap-2" role="img" aria-label={`${total} enquiries in the last 14 days`}>
        {daily.map((d) => (
          <div key={d.date} className="flex h-full flex-1 flex-col items-center justify-end" title={`${formatDay(d.date)}: ${d.count}`}>
            {d.count > 0 && <span className="mb-1 text-[10px] leading-none text-[var(--muted)]">{d.count}</span>}
            <div
              className="a-growy w-full rounded-t-md"
              style={{ height: d.count ? `${Math.max((d.count / max) * 82, 6)}%` : '3px', background: d.count ? 'var(--gold-grad)' : 'rgba(255,255,255,.1)' }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-[var(--muted)]">
        <span>{formatDay(daily[0].date)}</span>
        <span>Today</span>
      </div>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="mt-8 animate-pulse space-y-6" aria-hidden>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => <div key={i} className="h-36 rounded-2xl bg-white/[0.05]" />)}
      </div>
      <div className="h-64 rounded-2xl bg-white/[0.05]" />
      <div className="grid gap-6 lg:grid-cols-2"><div className="h-72 rounded-2xl bg-white/[0.05]" /><div className="h-72 rounded-2xl bg-white/[0.05]" /></div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [loadedAt, setLoadedAt] = useState(null);

  const load = useCallback(async () => {
    setRefreshing(true);
    setError('');
    try {
      setStats(await api.stats());
      setLoadedAt(new Date());
    } catch (e) {
      setError(e.message);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const maxType = stats ? Math.max(...stats.byType.map((t) => t.count), 1) : 1;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold leading-snug text-[var(--text)] sm:text-3xl">Welcome back, {user.name}</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Here is what is happening with your enquiries.
            {loadedAt && <span className="ml-1">Updated {timeAgo(loadedAt.toISOString())}.</span>}
          </p>
        </div>
        <button type="button" onClick={load} disabled={refreshing} className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold leading-snug text-[var(--text)] hover:bg-white/5 disabled:opacity-60">
          <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} aria-hidden /> Refresh
        </button>
      </div>

      {error && (
        <div role="alert" className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
          <AlertTriangle size={18} className="shrink-0" aria-hidden /> <span className="flex-1">{error}</span>
          <button type="button" onClick={load} className="rounded-full border border-red-400/50 px-4 py-1.5 font-semibold hover:bg-red-500/10">Try again</button>
        </div>
      )}

      {!stats && !error && <Skeleton />}

      {stats && stats.total === 0 && (
        <div className={`${card} mt-8 p-10 text-center`} style={cardBg}>
          <Inbox size={34} className="mx-auto text-[var(--gold-1)]" aria-hidden />
          <h2 className="mt-4 text-lg font-bold leading-snug text-[var(--text)]">No enquiries yet</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--muted)]">When someone sends their idea through the website, it will appear here.</p>
        </div>
      )}

      {stats && stats.total > 0 && (
        <div className="mt-8 space-y-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat label="Total enquiries" value={stats.total} hint="All time" Icon={Inbox} to="/admin/enquiries" />
            <Stat label="New this week" value={stats.newThisWeek} hint="Last 7 days" Icon={Sparkles} />
            <Stat label="Awaiting first contact" value={stats.byStatus.New} hint="Status: New" Icon={MailOpen} to="/admin/enquiries?status=New" />
            <Stat label="Overdue follow-ups" value={stats.overdueFollowUps} hint={stats.overdueFollowUps ? 'Needs attention' : 'All caught up'} Icon={BellRing} to="/admin/enquiries?followUp=overdue" warn={stats.overdueFollowUps > 0} />
          </div>

          <section className={`${card} p-5 sm:p-6`} style={cardBg} aria-labelledby="daily-h">
            <h2 id="daily-h" className="text-base font-bold leading-snug text-[var(--text)]">Enquiries, last 14 days</h2>
            <div className="mt-5"><DailyChart daily={stats.daily} /></div>
          </section>

          <div className="grid gap-6 lg:grid-cols-2">
            <section className={`${card} p-5 sm:p-6`} style={cardBg} aria-labelledby="pipe-h">
              <h2 id="pipe-h" className="text-base font-bold leading-snug text-[var(--text)]">Pipeline</h2>
              <ul className="mt-4 space-y-3">
                {STATUS_LIST.map((s) => {
                  const n = stats.byStatus[s] || 0;
                  return (
                    <li key={s}>
                      <Link to={`/admin/enquiries?status=${encodeURIComponent(s)}`} className="block rounded-lg px-1 py-0.5 hover:bg-white/[0.04]">
                        <span className="flex items-center justify-between text-sm leading-snug">
                          <span className="text-[var(--text)]">{s}</span>
                          <span className="font-semibold text-[var(--text)]">{n}</span>
                        </span>
                        <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-white/[0.07]">
                          <span className="a-grow block h-2 rounded-full" style={{ width: `${(n / stats.total) * 100}%`, background: STATUS_TONES[s][0] }} />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className={`${card} p-5 sm:p-6`} style={cardBg} aria-labelledby="type-h">
              <h2 id="type-h" className="text-base font-bold leading-snug text-[var(--text)]">What people want to build</h2>
              <ul className="mt-4 space-y-3">
                {stats.byType.map((t) => (
                  <li key={t.type}>
                    <span className="flex items-center justify-between gap-3 text-sm leading-snug">
                      <span className="min-w-0 truncate text-[var(--text)]">{t.type}</span>
                      <span className="font-semibold text-[var(--text)]">{t.count}</span>
                    </span>
                    <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-white/[0.07]">
                      <span className="a-grow block h-2 rounded-full" style={{ width: `${(t.count / maxType) * 100}%`, background: 'var(--gold-grad)' }} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className={`${card} p-5 sm:p-6`} style={cardBg} aria-labelledby="recent-h">
            <div className="flex items-center justify-between">
              <h2 id="recent-h" className="text-base font-bold leading-snug text-[var(--text)]">Latest enquiries</h2>
              <Link to="/admin/enquiries" className="text-sm font-semibold leading-snug text-[var(--gold-1)] hover:underline">View all</Link>
            </div>
            <ul className="mt-3 divide-y divide-[var(--line)]">
              {stats.recent.map((r) => (
                <li key={r._id}>
                  <Link to={`/admin/enquiries?q=${encodeURIComponent(r.enquiryId)}`} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-lg px-1 py-3 hover:bg-white/[0.04]">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold leading-snug text-[var(--text)]">{r.name}</span>
                      <span className="block truncate text-xs leading-snug text-[var(--muted)]">{r.projectType} · <span className="font-mono">{r.enquiryId}</span></span>
                    </span>
                    <span className="flex items-center gap-3">
                      <StatusBadge status={r.status} />
                      <span className="whitespace-nowrap text-xs text-[var(--muted)]">{timeAgo(r.createdAt)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}







// import { useEffect, useState } from 'react';
// import { CheckCircle2, AlertTriangle } from 'lucide-react';
// import { useAuth } from './AuthContext.jsx';
// import { api } from '../utils/api.js';
// import { Spinner } from './AdminUi.jsx';

// export default function Dashboard() {
//   const { user } = useAuth();
//   const [stats, setStats] = useState(null);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     let alive = true;
//     api.stats().then((d) => alive && setStats(d)).catch((e) => alive && setError(e.message));
//     return () => { alive = false; };
//   }, []);

//   return (
//     <div>
//       <h1 className="text-2xl font-extrabold leading-snug text-[var(--text)] sm:text-3xl">Welcome, {user.name}</h1>
//       <p className="mt-2 text-sm text-[var(--muted)]">The full dashboard arrives in the next stage.</p>

//       <div className="mt-8 max-w-md rounded-2xl border border-[var(--line)] p-5" style={{ background: 'var(--surface)' }}>
//         <p className="text-xs text-[var(--muted)]">Connection check</p>
//         {error ? (
//           <p role="alert" className="mt-2 flex items-start gap-2 text-sm text-red-300"><AlertTriangle size={18} className="mt-0.5 shrink-0" /> {error}</p>
//         ) : stats ? (
//           <p className="mt-2 flex items-start gap-2 text-sm text-[var(--text)]">
//             <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[var(--gold-1)]" />
//             Signed in and connected. {stats.total} {stats.total === 1 ? 'enquiry' : 'enquiries'} in the database.
//           </p>
//         ) : (
//           <Spinner />
//         )}
//       </div>
//     </div>
//   );
// }