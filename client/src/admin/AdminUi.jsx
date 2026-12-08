import { useEffect, useState } from 'react';

export const inp =
  'mt-1.5 w-full rounded-xl border border-[var(--line)] bg-white/[0.04] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-white/30 transition-colors focus:border-[var(--gold-1)] focus:bg-white/[0.07] outline-none [color-scheme:dark]';

export function Spinner({ full = false }) {
  const ring = <span role="status" aria-label="Loading" className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[var(--gold-1)]" />;
  return full ? <div className="grid min-h-screen place-items-center" style={{ background: 'var(--ink)' }}>{ring}</div> : <div className="grid place-items-center py-16">{ring}</div>;
}

export function AdminLogo({ className = 'h-8' }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="font-heading text-xl font-extrabold text-[var(--text)]">Grolane</span>;
  return <img src="/logo/grolane-logo-light.png" alt="Grolane" className={`${className} w-auto`} onError={() => setFailed(true)} />;
}

// Sets the tab title and tells search engines not to index admin pages
export function useAdminHead(title) {
  useEffect(() => {
    const prev = document.title;
    document.title = `${title} · Grolane Admin`;
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => { document.title = prev; meta.remove(); };
  }, [title]);
}