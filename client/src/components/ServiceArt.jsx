import { Check, Cloud as CloudIcon } from 'lucide-react';
import { SERVICES } from '../data/services.js';

const gold = { background: 'var(--gold-grad)' };
const Dots = () => (
  <span className="flex gap-1.5">{['#ff5f57', '#febc2e', '#28c840'].map((c) => <i key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />)}</span>
);

const Web = () => (
  <div className="absolute inset-x-[8%] bottom-[10%] top-[10%] rounded-xl border border-white/15 bg-white/[0.04] p-3">
    <Dots />
    <div className="mt-3 grid h-[80%] grid-cols-[18%_1fr] gap-3">
      <div className="space-y-2">
        {[0, 1, 2, 3].map((i) => <i key={i} className="block h-4 rounded" style={i === 0 ? gold : { background: 'rgba(255,255,255,.1)' }} />)}
      </div>
      <div className="flex items-end gap-2 rounded-lg bg-white/[0.05] p-3">
        {[40, 70, 52, 88, 64, 96].map((h, i) => (
          <i key={i} className="a-growy flex-1 rounded-t" style={{ height: `${h}%`, ...gold, animationDelay: `${i * 0.12}s` }} />
        ))}
      </div>
    </div>
  </div>
);

const Mobile = () => (
  <>
    {[['12%', 0], ['50%', 1.6]].map(([left, d], i) => (
      <div key={i} className="a-float absolute w-[36%] rounded-[22px] border-4 border-[#1b2236] bg-[#0b1020] p-2" style={{ left, top: i ? '18%' : '8%', height: '76%', animationDelay: `${d}s` }}>
        <div className="mx-auto h-1 w-8 rounded-full bg-white/15" />
        <div className="mt-2 h-10 rounded-xl" style={gold} />
        <div className="mt-2 space-y-1.5">
          {[0, 1, 2].map((r) => (
            <div key={r} className="a-rise flex items-center gap-1.5 rounded-lg bg-white/[0.07] p-1.5" style={{ animationDelay: `${r * 0.3 + i * 0.4}s` }}>
              <i className="h-4 w-4 rounded bg-white/20" /><i className="h-1.5 flex-1 rounded bg-white/25" />
            </div>
          ))}
        </div>
      </div>
    ))}
  </>
);

const Backend = () => (
  <>
    <div className="absolute left-[8%] top-[12%] w-[44%] space-y-2.5">
      {['API', 'Auth', 'Database'].map((x, i) => (
        <div key={x} className="a-rise flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-3" style={{ animationDelay: `${i * 0.35}s` }}>
          <i className="a-blink h-2.5 w-2.5 rounded-full" style={{ background: 'var(--gold-1)', animationDelay: `${i * 0.5}s` }} />
          <span className="font-mono text-[11px] text-[var(--text)]">{x}</span>
          <i className="ml-auto h-1.5 w-10 rounded bg-white/20" />
        </div>
      ))}
    </div>
    <div className="absolute right-[8%] top-[14%] w-[36%] rounded-xl bg-black/40 p-3 font-mono text-[10px] leading-relaxed text-[var(--muted)]">
      <p className="text-[var(--gold-1)]">GET /orders</p><p>200 OK</p>
      <p className="mt-2 text-[var(--gold-1)]">POST /login</p><p>200 OK</p>
      <p className="mt-2 text-[var(--gold-1)]">GET /stock</p><p>200 OK</p>
    </div>
  </>
);

const Qa = () => (
  <div className="absolute inset-x-[10%] top-[10%] space-y-2.5">
    {['Login flow', 'Payment API', 'Stock calculation', 'Phone and tablet views'].map((x, i) => (
      <div key={x} className="a-rise flex items-center justify-between rounded-xl bg-white/[0.07] px-3.5 py-2.5 text-xs text-[var(--text)]" style={{ animationDelay: `${i * 0.4}s` }}>
        {x}
        <span className="a-pop grid h-5 w-5 place-items-center rounded-full text-[var(--ink)]" style={{ ...gold, animationDelay: `${i * 0.4 + 0.5}s` }}><Check size={12} /></span>
      </div>
    ))}
  </div>
);

const Pm = () => (
  <div className="absolute inset-x-[8%] top-[12%] grid grid-cols-3 gap-2.5">
    {[2, 2, 1].map((n, c) => (
      <div key={c} className="rounded-xl bg-white/[0.05] p-2">
        <i className="block h-1.5 w-8 rounded bg-white/30" />
        <div className="mt-2 space-y-2">
          {Array.from({ length: n }).map((_, r) => (
            <div key={r} className="a-rise h-8 rounded-lg" style={{ background: c === 2 ? 'var(--gold-grad)' : 'rgba(255,255,255,.1)', animationDelay: `${(c * 2 + r) * 0.25}s` }} />
          ))}
        </div>
      </div>
    ))}
  </div>
);

const Cloud = () => (
  <>
    <CloudIcon size={84} className="a-float absolute left-1/2 top-[12%] -translate-x-1/2 text-[var(--gold-1)]" />
    <div className="absolute inset-x-[8%] bottom-[12%] flex items-center justify-between">
      {['Build', 'Test', 'Deploy'].map((x, i) => (
        <div key={x} className="flex items-center gap-2">
          <span className="a-rise rounded-full border border-[rgba(240,217,160,.5)] px-3 py-1.5 font-mono text-[11px] text-[var(--text)]" style={{ animationDelay: `${i * 0.5}s` }}>{x}</span>
          {i < 2 && <i className="h-px w-6 bg-white/30" />}
        </div>
      ))}
    </div>
  </>
);

const ARTS = { web: Web, mobile: Mobile, backend: Backend, qa: Qa, pm: Pm, cloud: Cloud };

export default function ServiceArt({ id, className = '' }) {
  const s = SERVICES.find((x) => x.id === id);
  const Art = ARTS[id];
  if (!s || !Art) return null;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `radial-gradient(70% 90% at 80% 10%, rgba(${s.glow},.28), transparent 70%), var(--surface)` }} aria-hidden>
      <div className="grid-plate absolute inset-0 opacity-30" />
      <div className="absolute inset-0"><Art /></div>
    </div>
  );
}
