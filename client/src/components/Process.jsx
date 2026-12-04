import { useEffect, useRef, useState } from 'react';
import { Check, Rocket, Globe, Smartphone } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';

/* ---------- 8 animated previews (demo content only, not client data) ---------- */
const P1 = () => (
  <div className="space-y-3 pt-2">
    {[
      ['ನನ್ನ ಅಂಗಡಿಗೆ ಒಂದು ಆಪ್ ಬೇಕು', 'r'],
      ['ಸರಿ! ಯಾವ ಫೀಚರ್‌ಗಳು ಮುಖ್ಯ?', 'l'],
      ['ಆರ್ಡರ್ ಮಾಡಿ, ಪಾವತಿ ಮಾಡಬೇಕು', 'r'],
    ].map(([m, side], i) => (
      <div key={i} className={`flex ${side === 'r' ? 'justify-end' : ''}`}>
        <p
          className={`a-rise max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${side === 'r' ? 'text-[#07142b]' : 'bg-white/10 text-[var(--text)]'}`}
          style={{ animationDelay: `${i * 0.8}s`, background: side === 'r' ? 'var(--gold-grad)' : undefined }}
        >{m}</p>
      </div>
    ))}
    <div className="a-rise flex gap-1.5 pl-2" style={{ animationDelay: '2.6s' }}>
      {[0, 1, 2].map((d) => <i key={d} className="h-2 w-2 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />)}
    </div>
  </div>
);

const P2 = () => {
  const cols = [['Launch', ['Login', 'Orders', 'Payments']], ['Later', ['Loyalty', 'Reports']]];
  return (
    <div className="grid grid-cols-2 gap-4 pt-2">
      {cols.map(([title, items], c) => (
        <div key={title} className="rounded-2xl border border-[var(--line)] bg-white/[0.03] p-3">
          <p className="text-xs font-semibold text-[var(--gold-1)]">{title}</p>
          <ul className="mt-3 space-y-2">
            {items.map((x, i) => (
              <li key={x} className="a-rise flex items-center gap-2 rounded-lg bg-white/[0.06] px-3 py-2 text-sm text-[var(--text)]" style={{ animationDelay: `${c * 0.3 + i * 0.45}s` }}>
                <Check size={14} className={c === 0 ? 'text-[var(--gold-1)]' : 'text-white/30'} />{x}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

const P3 = () => (
  <svg viewBox="0 0 400 230" className="h-full w-full">
    {[20, 150, 280].map((x, i) => (
      <g key={x} className="a-rise" style={{ animationDelay: `${i * 0.5}s` }}>
        <rect x={x} y="30" width="100" height="170" rx="10" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.28)" strokeDasharray="4 4" />
        <rect x={x + 10} y="42" width="80" height="14" rx="3" fill="rgba(255,255,255,.16)" />
        <rect x={x + 10} y="64" width="80" height="50" rx="3" fill="rgba(255,255,255,.08)" />
        <rect x={x + 10} y="124" width="50" height="8" rx="3" fill="rgba(255,255,255,.16)" />
        <rect x={x + 10} y="140" width="80" height="8" rx="3" fill="rgba(255,255,255,.1)" />
        <rect x={x + 10} y="170" width="80" height="18" rx="5" fill="rgba(255,138,76,.65)" />
      </g>
    ))}
    {[124, 254].map((x, i) => (
      <path key={x} d={`M${x} 115 H${x + 20} M${x + 14} 109 L${x + 22} 115 L${x + 14} 121`} fill="none" stroke="#ff8a4c" strokeWidth="2" strokeLinecap="round" className="a-draw" style={{ '--len': 50, animationDelay: `${1.2 + i * 0.5}s` }} />
    ))}
  </svg>
);

const P4 = () => (
  <div className="flex h-full items-center gap-4 pt-1">
    <div className="a-rise h-[270px] w-[116px] shrink-0 rounded-[26px] border-4 border-[#1b2236] bg-[#0b1020] p-2.5 sm:w-[150px]">
      <div className="h-16 rounded-xl" style={{ background: 'var(--gold-grad)' }} />
      <div className="mt-2 grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map((i) => <div key={i} className="a-pop h-14 rounded-lg bg-white/10" style={{ animationDelay: `${0.4 + i * 0.2}s` }} />)}
      </div>
      <div className="mt-2 h-8 rounded-lg" style={{ background: 'var(--gold-1)', opacity: 0.7 }} />
    </div>
    <div className="min-w-0 flex-1 space-y-4">
      <div className="flex flex-wrap gap-2">
        {['var(--ink)', 'var(--surface)', 'var(--gold-2)', 'var(--gold-1)', 'var(--text)'].map((c, i) => (
          <i key={i} className="a-pop h-7 w-7 shrink-0 rounded-full border border-white/20" style={{ background: c, animationDelay: `${0.8 + i * 0.15}s` }} />
        ))}
      </div>
      <div className="a-rise space-y-2" style={{ animationDelay: '1.6s' }}>
        <p className="font-heading text-lg font-bold text-[var(--text)]">Aa</p>
        <i className="block h-1.5 w-full rounded bg-white/20" /><i className="block h-1.5 w-2/3 rounded bg-white/10" />
      </div>
    </div>
  </div>
);

const P5 = () => (
  <div className="relative h-full pt-1">
    <div className="rounded-2xl border border-[var(--line)] bg-white/[0.05] p-5">
      <i className="block h-2 w-1/3 rounded bg-white/30" />
      {[100, 92, 96, 60].map((w, i) => <i key={i} className="mt-3 block h-1.5 rounded bg-white/12" style={{ width: `${w}%` }} />)}
      <svg viewBox="0 0 240 70" className="mt-4 h-16 w-full">
        <path d="M10 45 C30 5, 50 65, 70 30 S110 20, 130 40 S170 10, 200 35" fill="none" stroke="#ff8a4c" strokeWidth="2.5" strokeLinecap="round" className="a-draw" style={{ '--len': 320, animationDelay: '.5s', animationDuration: '2s' }} />
      </svg>
    </div>
    <div className="a-pop absolute bottom-3 right-3 flex -rotate-6 items-center gap-1.5 rounded-lg border-2 border-[var(--gold-1)] px-3 py-1.5 text-sm font-bold text-[var(--gold-1)]" style={{ animationDelay: '2.6s' }}>
      <Check size={16} /> Approved
    </div>
  </div>
);

const P6 = () => (
  <div className="space-y-4 pt-1">
    <div className="rounded-xl bg-[#050e1f] p-4 font-mono text-[11px]">
      {[[60, '#ff8a4c'], [80, '#9fb0cc'], [45, '#ff5a0f'], [70, '#9fb0cc'], [55, '#ff8a4c']].map(([w, c], i) => (
        <div key={i} className="a-grow mb-2 h-2 rounded" style={{ width: `${w}%`, background: c, opacity: 0.8, animationDelay: `${i * 0.35}s` }} />
      ))}
    </div>
    <div className="flex gap-2">
      {['W1', 'W2', 'W3', 'W4'].map((w, i) => (
        <span key={w} className="a-pop rounded-full px-3 py-1 text-xs font-semibold" style={{ animationDelay: `${1.5 + i * 0.2}s`, background: i < 3 ? 'var(--gold-grad)' : 'transparent', color: i < 3 ? '#07142b' : '#9fb0cc', border: i < 3 ? 'none' : '1px dashed rgba(255,255,255,.3)' }}>{w}</span>
      ))}
    </div>
    <div className="h-2 rounded bg-white/10"><div className="a-grow h-2 w-3/4 rounded" style={{ background: 'var(--gold-grad)', animationDelay: '1.4s' }} /></div>
  </div>
);

const P7 = () => (
  <ul className="space-y-2.5 pt-1">
    {['Login & signup', 'Payment flow', 'API responses', 'Phone & tablet sizes', 'Slow network'].map((x, i) => (
      <li key={x} className="a-rise flex items-center justify-between rounded-xl bg-white/[0.05] px-4 py-2.5 text-sm text-[var(--text)]" style={{ animationDelay: `${i * 0.5}s` }}>
        {x}
        <span className="a-pop grid h-6 w-6 place-items-center rounded-full text-[#07142b]" style={{ background: 'var(--gold-grad)', animationDelay: `${i * 0.5 + 0.4}s` }}><Check size={14} /></span>
      </li>
    ))}
  </ul>
);

const P8 = () => (
  <div className="flex h-full flex-col items-center justify-center gap-5">
    <div className="a-float">
      <svg viewBox="0 0 100 140" className="h-36">
        <defs><linearGradient id="rk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f6fb" /><stop offset="1" stopColor="#9fb0cc" /></linearGradient></defs>
        <path d="M50 8 C70 30 74 70 66 100 H34 C26 70 30 30 50 8Z" fill="url(#rk)" />
        <circle cx="50" cy="52" r="9" fill="#0c1a33" stroke="#ff8a4c" strokeWidth="2" />
        <path d="M34 80 L16 108 L34 100Z M66 80 L84 108 L66 100Z" fill="#ff5a0f" />
        <path d="M42 104 Q50 144 58 104Z" fill="#ff8a4c" />
      </svg>
    </div>
    <div className="flex gap-2">
      {[['Web', Globe], ['Android', Smartphone], ['iOS', Smartphone]].map(([n, I], i) => (
        <span key={n} className="a-pop flex items-center gap-1.5 rounded-full border border-[rgba(255,138,76,.5)] px-3 py-1.5 text-xs font-semibold text-[var(--gold-1)]" style={{ animationDelay: `${0.5 + i * 0.25}s` }}>
          <I size={13} /> {n} · Live
        </span>
      ))}
    </div>
  </div>
);

const PREVIEWS = [P1, P2, P3, P4, P5, P6, P7, P8];

function PreviewCard({ n, className = '' }) {
  const { t } = useLang();
  const Body = PREVIEWS[n - 1];
  return (
    <div className={`glass relative h-[340px] overflow-hidden rounded-3xl p-5 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="flex gap-1.5">{['#ff5f57', '#febc2e', '#28c840'].map((c) => <i key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}</span>
        <span className="eyebrow text-[var(--gold-1)]">{t('process.stepWord')} 0{n}</span>
      </div>
      <div className="h-[260px]"><Body /></div>
    </div>
  );
}

/* ---------- section ---------- */
export default function Process() {
  const { t } = useLang();
  const [active, setActive] = useState(1);
  const [seen, setSeen] = useState(() => new Set([1]));
  const refs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          const n = Number(e.target.dataset.step);
          setActive(n);
          setSeen((s) => new Set(s).add(n));
        }
      }),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="how-we-work" className="mesh dark-section py-24">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="max-w-2xl text-3xl sm:text-4xl font-extrabold leading-tight text-[var(--text)]">{t('process.title')}</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-[var(--muted)]">{t('process.intro')}</p>

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_1.05fr]">
          {/* steps */}
          <div className="relative min-w-0 pl-7 lg:pl-9">
            <div className="absolute bottom-0 left-0 top-0 w-px bg-white/10">
              <div className="w-px transition-all duration-700" style={{ height: `${(active / 8) * 100}%`, background: 'var(--gold-grad)' }} />
            </div>
            {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
              <article
                key={n}
                ref={(el) => (refs.current[n - 1] = el)}
                data-step={n}
                className={`flex min-h-[46vh] flex-col justify-center py-10 transition-opacity duration-500 lg:min-h-[62vh] ${active === n ? 'opacity-100' : 'lg:opacity-40'}`}
              >
                <span className="num-outline font-heading text-7xl font-extrabold leading-none">0{n}</span>
                <h3 className="mt-4 text-2xl font-bold leading-snug text-[var(--text)] sm:text-3xl">{t(`process.s${n}`)}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-[var(--muted)]">{t(`process.d${n}`)}</p>
                <div className="mt-6 lg:hidden">{seen.has(n) && <PreviewCard n={n} />}</div>
              </article>
            ))}
          </div>

          {/* sticky 3D preview (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-28 grid h-[440px] place-items-center" style={{ perspective: '1500px' }}>
              <div className="preserve-3d relative" style={{ transform: 'rotateY(-12deg) rotateX(5deg)' }}>
                <div className="absolute -inset-10 rounded-full blur-3xl" style={{ background: 'rgba(255,90,15,.14)', transform: 'translateZ(-90px)' }} />
                <div className="absolute inset-0 rounded-3xl border border-[var(--line)] bg-white/[0.03]" style={{ transform: 'translateZ(-60px) translate(28px,24px)' }} />
                <div className="absolute inset-0 rounded-3xl border border-[var(--line)] bg-white/[0.04]" style={{ transform: 'translateZ(-30px) translate(14px,12px)' }} />
                <div className="a-float">
                  <div key={active} className="a-rise"><PreviewCard n={active} className="w-[470px]" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}






// import { useLang } from '../i18n/LanguageContext.jsx';

// export default function Process() {
//   const { t } = useLang();
//   return (
//     <section id="how-we-work" className="bg-alabaster py-16">
//       <div className="mx-auto max-w-7xl px-4">
//         <h2 className="text-3xl font-bold">{t('process.title')}</h2>
//         <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
//             <li key={n} className="bg-white border border-slate-200 rounded-xl p-5">
//               <span className="font-mono text-xs text-indigo-600">0{n}</span>
//               <p className="mt-2 font-semibold text-ink">{t(`process.s${n}`)}</p>
//             </li>
//           ))}
//         </ol>
//       </div>
//     </section>
//   );
// }
