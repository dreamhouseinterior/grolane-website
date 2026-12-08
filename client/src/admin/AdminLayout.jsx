import { useEffect, useState } from 'react';
import { NavLink, Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Inbox, LogOut, Menu, X, ExternalLink } from 'lucide-react';
import { useAuth } from './AuthContext.jsx';
import { AdminLogo, useAdminHead } from './AdminUi.jsx';

const NAV = [
  { to: '/admin', label: 'Dashboard', Icon: LayoutDashboard, end: true },
  { to: '/admin/enquiries', label: 'Enquiries', Icon: Inbox },
];

function Side({ onSignOut }) {
  const { user } = useAuth();
  return (
    <>
      <div className="px-5 pb-4 pt-6"><AdminLogo className="h-9" /></div>

      <nav aria-label="Admin" className="flex-1 space-y-1.5 px-3 py-2">
        {NAV.map(({ to, label, Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            style={({ isActive }) => (isActive ? { background: 'var(--gold-grad)' } : undefined)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold leading-snug transition-colors ${isActive ? 'text-[var(--ink)]' : 'text-[var(--muted)] hover:bg-white/5 hover:text-[var(--text)]'}`
            }
          >
            <Icon size={18} aria-hidden /> {label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-3 border-t border-[var(--line)] p-4">
        <Link to="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-2 text-xs text-[var(--muted)] hover:text-[var(--text)]">
          <ExternalLink size={14} aria-hidden /> View website
        </Link>
        <div className="rounded-xl bg-white/[0.04] p-3">
          <p className="truncate text-sm font-semibold text-[var(--text)]">{user.name}</p>
          <p className="truncate text-xs text-[var(--muted)]">{user.email}</p>
          <span className="mt-2 inline-block rounded-full border border-[rgba(240,217,160,.4)] px-2.5 py-0.5 text-[11px] capitalize leading-snug text-[var(--gold-1)]">{user.role}</span>
        </div>
        <button type="button" onClick={onSignOut} className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--line)] px-4 py-2.5 text-sm font-semibold leading-snug text-[var(--text)] hover:bg-white/5">
          <LogOut size={16} aria-hidden /> Sign out
        </button>
      </div>
    </>
  );
}

export default function AdminLayout() {
  useAdminHead('Admin');
  const { logout } = useAuth();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const signOut = async () => {
    await logout();
    nav('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen lg:pl-64" style={{ background: 'var(--ink)', color: 'var(--text)' }}>
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-[var(--line)] lg:flex" style={{ background: 'var(--surface)' }}>
        <Side onSignOut={signOut} />
      </aside>

      {/* mobile top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--line)] px-4 lg:hidden" style={{ background: 'var(--surface)' }}>
        <AdminLogo className="h-7" />
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-[var(--text)]">
          <Menu size={20} />
        </button>
      </header>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
          <aside className="a-rise absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-[var(--line)]" style={{ background: 'var(--surface)' }}>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="absolute right-3 top-4 grid h-9 w-9 place-items-center rounded-full border border-[var(--line)] text-[var(--text)]">
              <X size={16} />
            </button>
            <Side onSignOut={signOut} />
          </aside>
        </div>
      )}

      <main className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}