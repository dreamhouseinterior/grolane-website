import { Settings, ArrowRightLeft } from 'lucide-react';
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

const Website = () => (
  <div className="absolute inset-x-[10%] bottom-[10%] top-[10%] overflow-hidden rounded-xl border border-white/15 bg-white/[0.04]">
    <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2"><Dots /><i className="h-2 flex-1 rounded-full bg-white/10" /></div>
    <div className="p-3">
      <div className="a-rise h-20 rounded-lg" style={gold} />
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => <i key={i} className="a-rise block h-12 rounded-lg bg-white/[0.08]" style={{ animationDelay: `${0.4 + i * 0.25}s` }} />)}
      </div>
      <i className="a-rise mt-3 block h-2 w-2/3 rounded bg-white/20" style={{ animationDelay: '1.2s' }} />
    </div>
  </div>
);

const Crm = () => (
  <div className="absolute inset-x-[10%] top-[12%] space-y-2.5">
    {[100, 78, 56, 34].map((w, i) => (
      <div key={i} className="mx-auto" style={{ width: `${w}%` }}>
        <div className="a-growl flex h-9 items-center gap-2 rounded-lg px-3" style={{ ...(i === 3 ? gold : { background: 'rgba(255,255,255,.1)' }), animationDelay: `${i * 0.25}s` }}>
          <i className="h-4 w-4 rounded-full" style={{ background: i === 3 ? 'rgba(26,18,4,.4)' : 'rgba(255,255,255,.25)' }} />
          <i className="h-1.5 flex-1 rounded" style={{ background: i === 3 ? 'rgba(26,18,4,.4)' : 'rgba(255,255,255,.25)' }} />
        </div>
      </div>
    ))}
  </div>
);

const Fintech = () => (
  <>
    <div className="a-float absolute left-[8%] top-[10%] h-[34%] w-[46%] rounded-2xl p-3" style={gold}>
      <div className="h-4 w-6 rounded bg-[#1a1204]/35" />
      <div className="mt-3 h-2 w-3/4 rounded bg-[#1a1204]/40" />
      <div className="mt-2 h-2 w-1/2 rounded bg-[#1a1204]/30" />
    </div>
    <span className="absolute right-[14%] top-[16%] grid h-12 w-12 place-items-center">
      <i className="a-ripple absolute inset-0 rounded-full border border-[var(--gold-1)]" />
      <ArrowRightLeft size={20} className="text-[var(--gold-1)]" />
    </span>
    <div className="absolute inset-x-[8%] bottom-[10%] space-y-1.5">
      {[0, 1, 2].map((i) => (
        <div key={i} className="a-rise flex items-center justify-between rounded-lg bg-white/[0.07] px-3 py-1.5" style={{ animationDelay: `${i * 0.4}s` }}>
          <span className="flex items-center gap-2"><i className="h-4 w-4 rounded-full bg-white/20" /><i className="h-1.5 w-16 rounded bg-white/25" /></span>
          <i className="h-1.5 w-10 rounded" style={gold} />
        </div>
      ))}
    </div>
  </>
);

const Custom = () => (
  <>
    <Settings size={78} className="a-spin absolute left-[14%] top-[14%] text-[var(--gold-1)]" style={{ animationDuration: '10s' }} />
    <Settings size={54} className="a-spin absolute left-[42%] top-[46%] text-white/60" style={{ animationDuration: '7s', animationDirection: 'reverse' }} />
    <Settings size={40} className="a-spin absolute right-[14%] top-[16%] text-[var(--gold-1)]/80" style={{ animationDuration: '6s' }} />
    {[[30, 78], [62, 30], [78, 66]].map(([l, t], i) => (
      <i key={i} className="a-blink absolute h-2.5 w-2.5 rounded-full bg-[var(--gold-1)]" style={{ left: `${l}%`, top: `${t}%`, animationDelay: `${i * 0.6}s` }} />
    ))}
  </>
);

const ARTS = { web: Web, mobile: Mobile, website: Website, crm: Crm, fintech: Fintech, custom: Custom };

export default function ServiceArt({ id, className = '' }) {
  const s = SERVICES.find((x) => x.id === id);
  const Art = ARTS[id];
  if (!s || !Art) return null;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `radial-gradient(70% 90% at 80% 10%, rgba(${s.glow},.28), transparent 70%), #0e1322` }} aria-hidden>
      <div className="grid-plate absolute inset-0 opacity-30" />
      <div className="absolute inset-0"><Art /></div>
    </div>
  );
}