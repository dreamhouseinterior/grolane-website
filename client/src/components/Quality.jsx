import { useEffect, useState } from 'react';
import { Layers, ShieldCheck, TrendingUp } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';

const PILLARS = [Layers, ShieldCheck, TrendingUp];

export default function Quality() {
  const { t } = useLang();
  const [a, setA] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setA((x) => (x + 1) % 3), 3200);
    return () => clearInterval(id);
  }, [paused]);

  const ActiveIcon = PILLARS[a];

  return (
    <section className="bg-[#0a0f1c] py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-[var(--text)] max-w-xl">{t('quality.title')}</h2>
          <p className="mt-5 max-w-lg leading-relaxed text-[var(--muted)]">{t('quality.sub')}</p>

          <div className="mt-10 space-y-3" onMouseLeave={() => setPaused(false)}>
            {PILLARS.map((Icon, i) => {
              const on = a === i;
              return (
                <button
                  key={i}
                  type="button"
                  onMouseEnter={() => { setA(i); setPaused(true); }}
                  onFocus={() => { setA(i); setPaused(true); }}
                  onClick={() => setA(i)}
                  aria-pressed={on}
                  className={`relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500 ${
                    on ? 'border-[rgba(240,217,160,.55)] bg-white/[0.06]' : 'border-[var(--line)] bg-white/[0.02] hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors ${on ? 'text-[#1a1204]' : 'bg-white/10 text-[var(--gold-1)]'}`}
                      style={on ? { background: 'var(--gold-grad)' } : undefined}
                    >
                      <Icon size={22} aria-hidden />
                    </span>
                    <span>
                      <span className="block text-lg font-bold leading-snug text-[var(--text)]">{t(`quality.p${i + 1}`)}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-[var(--muted)]">{t(`quality.p${i + 1}d`)}</span>
                    </span>
                  </div>
                  {on && !paused && (
                    <span key={a} className="a-grow absolute bottom-0 left-0 h-[2px] w-full" style={{ background: 'var(--gold-grad)', animationDuration: '3.2s', animationTimingFunction: 'linear' }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D isometric stack */}
        <div className="relative h-[480px] grid place-items-center" style={{ perspective: '1300px' }} aria-hidden>
          <div className="absolute h-72 w-72 rounded-full blur-3xl" style={{ background: 'rgba(201,151,63,.14)' }} />
          <div className="preserve-3d relative" style={{ width: 260, height: 260, transform: 'rotateX(58deg) rotateZ(-38deg) translateY(40px)' }}>
            <div className="absolute inset-0 rounded-3xl" style={{ transform: 'translateZ(-30px)', background: 'rgba(0,0,0,.55)', filter: 'blur(26px)' }} />
            {[0, 1, 2].map((i) => {
              const on = a === i;
              return (
                <div
                  key={i}
                  className="grid-plate absolute inset-0 rounded-3xl transition-all duration-700 ease-out"
                  style={{
                    transform: `translateZ(${i * 74 + (on ? 38 : 0)}px)`,
                    backgroundColor: on ? 'rgba(201,151,63,.24)' : 'rgba(14,19,34,.88)',
                    border: `1px solid ${on ? 'rgba(240,217,160,.95)' : 'rgba(255,255,255,.16)'}`,
                    boxShadow: on ? '0 0 70px rgba(240,217,160,.38), inset 0 0 40px rgba(240,217,160,.15)' : 'inset 0 0 30px rgba(255,255,255,.03)',
                  }}
                >
                  <span className="absolute left-4 top-4 h-2 w-2 rounded-full" style={{ background: on ? 'var(--gold-1)' : 'rgba(255,255,255,.3)' }} />
                  <span className="absolute right-4 bottom-4 h-px w-16" style={{ background: on ? 'var(--gold-1)' : 'rgba(255,255,255,.2)' }} />
                </div>
              );
            })}
          </div>

          <div key={a} className="a-pop absolute right-2 top-10 flex items-center gap-2 rounded-full border border-[rgba(240,217,160,.5)] bg-[#0e1322] px-4 py-2 shadow-xl">
            <ActiveIcon size={16} className="text-[var(--gold-1)]" />
            <span className="text-sm font-semibold leading-snug text-[var(--text)]">{t(`quality.p${a + 1}`)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}









// import { useLang } from '../i18n/LanguageContext.jsx';

// export default function Quality() {
//   const { t } = useLang();
//   return (
//     <section className="bg-white py-16">
//       <div className="mx-auto max-w-7xl px-4">
//         <h2 className="text-3xl font-bold max-w-2xl">{t('quality.title')}</h2>
//         <div className="mt-10 grid gap-6 md:grid-cols-3">
//           {[1, 2, 3].map((n) => (
//             <div key={n} className="rounded-2xl bg-alabaster border border-slate-200 p-6">
//               <h3 className="font-bold text-lg">{t(`quality.p${n}`)}</h3>
//               <p className="mt-2 text-sm">{t(`quality.p${n}d`)}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
