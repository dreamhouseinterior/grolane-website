import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CalendarCheck, Languages, ArrowUpRight, Check } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext.jsx';

function Dashboard() {
  const bars = [38, 62, 48, 80, 58, 92, 70];
  return (
    <div className="glass rounded-2xl p-4 w-[400px] h-[250px]">
      <div className="flex items-center gap-1.5 mb-3">
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => <i key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}
        <span className="ml-3 h-2 w-24 rounded bg-white/10" />
      </div>
      <div className="grid grid-cols-[56px_1fr] gap-3 h-[190px]">
        <div className="space-y-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-6 rounded-md" style={{ background: i === 1 ? 'var(--gold-1)' : 'rgba(255,255,255,.08)' }} />
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-lg bg-white/[0.06] p-2">
                <div className="h-1.5 w-8 rounded bg-white/20" />
                <div className="mt-2 h-3 w-12 rounded bg-white/30" />
              </div>
            ))}
          </div>
          <div className="flex-1 flex items-end gap-2 rounded-lg bg-white/[0.04] p-3">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 rounded-t a-growy" style={{ height: `${h}%`, background: 'var(--gold-grad)', animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div className="w-[176px] h-[340px] rounded-[30px] border-4 border-[#1b2236] bg-[#0b1020] p-3 shadow-2xl">
      <div className="mx-auto h-1.5 w-12 rounded-full bg-white/15" />
      <div className="mt-3 rounded-2xl p-3 h-20" style={{ background: 'var(--gold-grad)' }}>
        <div className="h-2 w-16 rounded bg-[#1a1204]/40" />
        <div className="mt-2 h-4 w-24 rounded bg-[#1a1204]/60" />
      </div>
      <div className="mt-3 space-y-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded-xl bg-white/[0.06] p-2">
            <span className="h-8 w-8 rounded-lg bg-white/10" />
            <span className="flex-1 space-y-1.5"><i className="block h-1.5 w-full rounded bg-white/25" /><i className="block h-1.5 w-2/3 rounded bg-white/12" /></span>
          </div>
        ))}
      </div>
      <div className="mt-4 h-9 rounded-xl text-center text-[11px] font-semibold leading-9 text-[#1a1204]" style={{ background: 'var(--gold-grad)' }}>Continue</div>
    </div>
  );
}

function WeekCard() {
  return (
    <div className="glass rounded-2xl p-4 w-[240px]">
      <p className="text-[11px] font-semibold text-[var(--gold-1)]">Week 3 update</p>
      <ul className="mt-3 space-y-2 text-[12px] text-[var(--text)]">
        {['Login screens', 'Order list', 'Payment test'].map((x) => (
          <li key={x} className="flex items-center gap-2"><Check size={14} className="text-[var(--gold-1)]" />{x}</li>
        ))}
      </ul>
      <div className="mt-4 h-1.5 rounded bg-white/10"><div className="h-1.5 w-3/5 rounded a-grow" style={{ background: 'var(--gold-grad)' }} /></div>
    </div>
  );
}

export default function Hero() {
  const { t } = useLang();
  const scene = useRef(null);

  const onMove = (e) => {
    const r = scene.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    scene.current.style.setProperty('--ry', `${-14 + x * 16}deg`);
    scene.current.style.setProperty('--rx', `${6 - y * 12}deg`);
  };
  const onLeave = () => {
    scene.current.style.setProperty('--ry', '-14deg');
    scene.current.style.setProperty('--rx', '6deg');
  };

  return (
    <section className="mesh dark-section relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:py-28 grid lg:grid-cols-[1.05fr_1fr] gap-14 items-center">
        <div>
          <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1.5 text-[var(--gold-1)]">
            <i className="h-1.5 w-1.5 rounded-full bg-[var(--gold-1)] animate-pulse" />
            {t('hero.eyebrow')}
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] tracking-tight text-[var(--text)]">
            {t('hero.title')}
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--muted)]">{t('hero.desc')}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 leading-snug">
              {t('hero.cta1')} <ArrowUpRight size={17} aria-hidden />
            </Link>
            <a href="#how-we-work" className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 font-semibold leading-snug text-[var(--text)] hover:bg-white/5">
              {t('hero.cta2')}
            </a>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-3 max-w-2xl">
            {[[ShieldCheck, 'hero.b1'], [CalendarCheck, 'hero.b2'], [Languages, 'hero.b3']].map(([Icon, k]) => (
              <li key={k} className="flex items-start gap-2.5 text-sm leading-snug text-[var(--text)]">
                <Icon size={18} className="mt-0.5 shrink-0 text-[var(--gold-1)]" aria-hidden />{t(k)}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-[var(--muted)]">{t('hero.support')}</p>
        </div>

        {/* 3D product scene (desktop/tablet) */}
        <div className="hidden md:block" style={{ perspective: '1500px' }} onMouseMove={onMove} onMouseLeave={onLeave}>
          <div
            ref={scene}
            className="preserve-3d relative mx-auto h-[470px] w-[520px] transition-transform duration-200 ease-out"
            style={{ transform: 'rotateX(var(--rx,6deg)) rotateY(var(--ry,-14deg))' }}
          >
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" style={{ background: 'rgba(201,151,63,.22)', transform: 'translateZ(-80px)' }} />
            <div className="absolute left-0 top-8" style={{ transform: 'translateZ(0)' }}><Dashboard /></div>
            <div className="absolute right-0 top-0" style={{ transform: 'translateZ(90px)' }}><div className="a-float"><Phone /></div></div>
            <div className="absolute bottom-0 left-8" style={{ transform: 'translateZ(150px)' }}><div className="a-float" style={{ animationDelay: '1.5s' }}><WeekCard /></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}








// import { Link } from 'react-router-dom';
// import { useLang } from '../i18n/LanguageContext.jsx';

// export default function Hero() {
//   const { t } = useLang();
//   return (
//     <section className="mesh dark-section">
//       <div className="mx-auto max-w-7xl px-4 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
//         <div>
//           <p className="font-mono text-xs tracking-wider text-indigo-300">{t('hero.eyebrow')}</p>
//           <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold leading-tight">{t('hero.title')}</h1>
//           <p className="mt-5 text-slate-300 max-w-xl">{t('hero.desc')}</p>
//           <div className="mt-8 flex flex-wrap gap-3">
//             <Link to="/contact" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-lg">{t('hero.cta1')}</Link>
//             <a href="#how-we-work" className="border border-slate-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/5">{t('hero.cta2')}</a>
//           </div>
//           <p className="mt-6 text-sm text-slate-400 max-w-md">{t('hero.support')}</p>
//         </div>

//         {/* Product showcase: replace with the full interactive component in the next phase */}
//         <div className="relative h-80 hidden lg:block" aria-hidden>
//           <div className="absolute right-0 top-0 w-80 rounded-xl border border-slate-700 bg-slate-900/70 p-4">
//             <p className="font-mono text-xs text-slate-400">Web Dashboard</p>
//             <div className="mt-3 grid grid-cols-3 gap-2">{[1, 2, 3].map((i) => <div key={i} className="h-12 rounded bg-slate-800" />)}</div>
//             <div className="mt-3 h-24 rounded bg-gradient-to-r from-indigo-600/40 to-violet-600/40" />
//           </div>
//           <div className="absolute left-4 bottom-0 w-56 rounded-xl border border-slate-700 bg-slate-900/90 p-4">
//             <p className="font-mono text-xs text-slate-400">Week 3 progress</p>
//             <div className="mt-3 h-2 rounded bg-slate-800"><div className="h-2 w-3/5 rounded bg-indigo-500" /></div>
//             <p className="mt-2 text-xs text-slate-300">Completed this week · Next week’s plan</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
