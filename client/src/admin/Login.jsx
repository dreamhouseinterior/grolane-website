import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Lock, ArrowLeft } from 'lucide-react';
import { useAuth } from './AuthContext.jsx';
import { AdminLogo, inp, useAdminHead } from './AdminUi.jsx';

export default function Login() {
  useAdminHead('Sign in');
  const { user, login, expired } = useAuth();
  const { state } = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (user) {
    const back = state?.from && state.from.startsWith('/admin') ? state.from : '/admin';
    return <Navigate to={back} replace />;
  }

  async function submit(e) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError('');
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="mesh dark-section grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center"><AdminLogo className="h-10" /></div>

        <div className="glass rounded-3xl p-7 sm:p-9">
          <span className="grid h-12 w-12 place-items-center rounded-2xl text-[var(--ink)]" style={{ background: 'var(--gold-grad)' }}>
            <Lock size={22} aria-hidden />
          </span>
          <h1 className="mt-5 text-2xl font-extrabold leading-snug text-[var(--text)]">Admin sign in</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">Authorised Grolane team members only.</p>

          {expired && !error && (
            <p role="status" className="mt-5 rounded-xl border border-[rgba(240,217,160,.4)] bg-white/[0.05] px-4 py-3 text-sm text-[var(--text)]">
              Your session ended. Please sign in again.
            </p>
          )}

          <form onSubmit={submit} className="mt-6 space-y-5" noValidate>
            <label className="block text-sm font-medium text-[var(--text)]">Email
              <input className={inp} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required autoFocus />
            </label>

            <label className="block text-sm font-medium text-[var(--text)]">Password
              <span className="relative block">
                <input className={`${inp} pr-12`} type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
                <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--text)]">
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>

            {error && <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

            <button disabled={loading || !email || !password} className="btn-gold w-full rounded-full py-3.5 leading-snug disabled:pointer-events-none disabled:opacity-50">
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>

        <Link to="/" className="mt-6 flex items-center justify-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--text)]">
          <ArrowLeft size={15} aria-hidden /> Back to website
        </Link>
      </div>
    </div>
  );
}