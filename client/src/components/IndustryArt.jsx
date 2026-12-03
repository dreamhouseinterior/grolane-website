import { Check, ArrowRightLeft, KeyRound, CalendarDays, Star, Wrench, ShoppingCart, Trophy } from 'lucide-react';
import { INDUSTRIES } from '../data/industries.js';

const gold = { background: 'var(--gold-grad)' };

const Gold = () => (
  <>
    <div className="absolute left-[8%] top-1/2 -translate-y-1/2" style={{ perspective: 500 }}>
      <div className="a-flip grid h-[72px] w-[72px] place-items-center rounded-full border-4 border-[#f0d9a0] text-xl font-extrabold text-[#1a1204]" style={gold}>Au</div>
    </div>
    <svg viewBox="0 0 160 80" className="absolute right-[6%] top-[14%] w-[50%]">
      <path d="M4 68 C28 66 36 46 58 48 S92 26 112 24 S142 10 156 6" fill="none" stroke="#f0d9a0" strokeWidth="3" strokeLinecap="round" className="a-drawl" style={{ '--len': 260 }} />
    </svg>
    <div className="absolute bottom-[14%] right-[6%] w-[50%] space-y-2">
      {[80, 55].map((w, i) => (
        <div key={i} className="h-2 rounded bg-white/10"><div className="a-growl h-2 rounded" style={{ width: `${w}%`, ...gold, animationDelay: `${i * 0.4}s` }} /></div>
      ))}
    </div>
  </>
);

const Fintech = () => (
  <>
    <div className="a-float absolute left-[7%] top-[16%] h-[46%] w-[46%] rounded-2xl p-3" style={gold}>
      <div className="h-4 w-6 rounded bg-[#1a1204]/35" />
      <div className="mt-5 h-2 w-3/4 rounded bg-[#1a1204]/40" />
      <div className="mt-2 h-2 w-1/2 rounded bg-[#1a1204]/30" />
    </div>
    <div className="absolute right-[6%] top-[12%] w-[38%] space-y-2">
      {[0, 1, 2].map((i) => (
        <div key={i} className="a-rise flex items-center gap-2 rounded-lg bg-white/[0.07] p-2" style={{ animationDelay: `${i * 0.5}s` }}>
          <i className="h-5 w-5 rounded-full bg-white/20" /><i className="h-1.5 flex-1 rounded bg-white/25" />
          <Check size={12} className="text-[var(--gold-1)]" />
        </div>
      ))}
    </div>
    <div className="absolute bottom-[12%] left-[7%] flex items-center gap-2">
      <span className="relative grid h-7 w-7 place-items-center rounded-full bg-white/10">
        <i className="a-ripple absolute inset-0 rounded-full border border-[var(--gold-1)]" />
        <ArrowRightLeft size={14} className="text-[var(--gold-1)]" />
      </span>
      <i className="h-1.5 w-20 rounded bg-white/20" />
    </div>
  </>
);

const Ride = () => (
  <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full">
    {[40, 80, 120, 160].map((y) => <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="rgba(255,255,255,.07)" />)}
    {[60, 120, 180, 240].map((x) => <line key={x} y1="0" y2="200" x1={x} x2={x} stroke="rgba(255,255,255,.07)" />)}
    <path id="rideRoute" d="M30 165 C90 160 100 100 160 100 S250 70 285 38" fill="none" stroke="rgba(240,217,160,.6)" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" />
    <circle cx="30" cy="165" r="6" fill="#f4f1ea" />
    <circle cx="285" cy="38" r="16" fill="none" stroke="#f0d9a0" className="a-ripple" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
    <circle cx="285" cy="38" r="7" fill="#f0d9a0" />
    <circle r="8" fill="#f0d9a0" stroke="#0e1322" strokeWidth="3">
      <animateMotion dur="5s" repeatCount="indefinite"><mpath href="#rideRoute" /></animateMotion>
    </circle>
  </svg>
);

const Logistics = () => (
  <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full">
    <path id="logiRoute" d="M35 150 L120 150 L120 80 L210 80 L210 130 L285 130" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
    {[[35, 150], [120, 80], [210, 130], [285, 130]].map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r="10" fill="#0e1322" stroke="#f0d9a0" strokeWidth="2" />
        <circle cx={x} cy={y} r="4" fill="#f0d9a0" className="a-blink" style={{ animationDelay: `${i * 0.7}s` }} />
      </g>
    ))}
    <g>
      <rect x="-15" y="-10" width="30" height="20" rx="4" fill="#f0d9a0" />
      <rect x="6" y="-6" width="9" height="9" rx="2" fill="#0e1322" opacity=".5" />
      <animateMotion dur="6s" repeatCount="indefinite"><mpath href="#logiRoute" /></animateMotion>
    </g>
  </svg>
);

const Rental = () => (
  <>
    <div className="absolute left-[7%] top-[14%] grid w-[46%] grid-cols-7 gap-1.5">
      {Array.from({ length: 21 }).map((_, i) => {
        const on = i >= 9 && i <= 13;
        return <i key={i} className={`aspect-square rounded ${on ? 'a-blink' : 'bg-white/10'}`} style={on ? { background: 'var(--gold-1)', animationDelay: `${(i - 9) * 0.25}s` } : undefined} />;
      })}
    </div>
    <div className="absolute right-[6%] top-[14%] w-[36%] rounded-2xl bg-white/[0.07] p-3">
      <KeyRound size={22} className="a-float text-[var(--gold-1)]" />
      <div className="mt-3 h-2 w-3/4 rounded bg-white/25" />
      <div className="mt-2 h-2 w-1/2 rounded bg-white/15" />
      <div className="mt-3 h-6 rounded-lg" style={gold} />
    </div>
    <CalendarDays size={20} className="absolute bottom-[12%] left-[7%] text-[var(--gold-1)]" />
  </>
);

const Service = () => (
  <>
    <div className="absolute left-[7%] top-[13%] w-[50%] space-y-2">
      {[0, 1, 2].map((i) => (
        <div key={i} className="a-rise flex items-center gap-2 rounded-xl bg-white/[0.07] p-2" style={{ animationDelay: `${i * 0.4}s` }}>
          <i className="h-7 w-7 rounded-full bg-white/20" />
          <span className="flex-1 space-y-1"><i className="block h-1.5 w-full rounded bg-white/25" /><i className="block h-1.5 w-2/3 rounded bg-white/12" /></span>
          <Star size={12} className="text-[var(--gold-1)]" />
        </div>
      ))}
    </div>
    <div className="absolute right-[6%] top-[13%] w-[32%] space-y-2">
      {[0, 1, 2].map((i) => (
        <i key={i} className="a-pop block h-6 rounded-lg bg-white/10" style={{ animationDelay: `${1.2 + i * 0.2}s`, ...(i === 1 ? gold : {}) }} />
      ))}
    </div>
    <Wrench size={22} className="a-float absolute bottom-[10%] right-[10%] text-[var(--gold-1)]" />
  </>
);

const Ecommerce = () => (
  <>
    <div className="absolute left-[7%] top-[12%] grid w-[58%] grid-cols-2 gap-2.5">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="a-rise rounded-xl bg-white/[0.07] p-2" style={{ animationDelay: `${i * 0.25}s` }}>
          <div className="h-12 rounded-lg" style={{ background: i % 2 ? 'rgba(240,217,160,.35)' : 'rgba(255,255,255,.12)' }} />
          <i className="mt-2 block h-1.5 w-3/4 rounded bg-white/25" />
        </div>
      ))}
    </div>
    <span className="absolute right-[12%] top-[16%] block">
      <ShoppingCart size={34} className="text-[var(--gold-1)]" />
      <span className="a-pop absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold text-[#1a1204]" style={{ ...gold, animationDelay: '1.2s' }}>3</span>
    </span>
    <div className="a-float absolute bottom-[12%] right-[8%] h-8 w-[26%] rounded-full" style={gold} />
  </>
);

const Crm = () => (
  <div className="absolute inset-x-[6%] top-[12%] grid grid-cols-3 gap-2">
    {[0, 1, 2].map((c) => (
      <div key={c} className="relative min-h-[126px] rounded-xl bg-white/[0.05] p-2">
        <i className="block h-1.5 w-2/3 rounded bg-white/30" />
        <div className="mt-2 space-y-1.5">
          {Array.from({ length: c === 0 ? 2 : c === 1 ? 2 : 1 }).map((_, r) => <div key={r} className="h-7 rounded-lg bg-white/[0.09]" />)}
        </div>
        {c === 0 && <div className="a-hop absolute inset-x-2 top-[90px] h-7 rounded-lg" style={gold} />}
      </div>
    ))}
  </div>
);

const Sports = () => (
  <>
    <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full">
      {[30, 70, 110, 150].map((y) => <rect key={y} x="24" y={y} width="62" height="18" rx="5" fill="rgba(255,255,255,.1)" />)}
      {[50, 130].map((y) => <rect key={y} x="134" y={y} width="56" height="18" rx="5" fill="rgba(240,217,160,.18)" />)}
      {['M86 39 H110 V79 M86 79 H110 M110 59 H134', 'M86 119 H110 V159 M86 159 H110 M110 139 H134', 'M190 59 H214 V139 H190 M214 99 H238'].map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#f0d9a0" strokeWidth="2" strokeLinecap="round" className="a-drawl" style={{ '--len': 200, animationDelay: `${i * 0.3}s` }} />
      ))}
    </svg>
    <Trophy size={34} className="a-float absolute right-[8%] top-1/2 -translate-y-1/2 text-[var(--gold-1)]" />
  </>
);

const ARTS = { gold: Gold, fintech: Fintech, ride: Ride, logistics: Logistics, rental: Rental, service: Service, ecommerce: Ecommerce, crm: Crm, sports: Sports };

export default function IndustryArt({ id, className = '' }) {
  const ind = INDUSTRIES.find((i) => i.id === id);
  const Art = ARTS[id];
  if (!ind || !Art) return null;
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `radial-gradient(70% 90% at 80% 10%, rgba(${ind.glow},.28), transparent 70%), #0e1322` }}
      aria-hidden
    >
      <div className="grid-plate absolute inset-0 opacity-30" />
      <div className="absolute inset-0"><Art /></div>
    </div>
  );
}