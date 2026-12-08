import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mesh dark-section grid min-h-[70vh] place-items-center px-5 py-20 text-center">
      <div>
        <p className="num-outline font-heading text-8xl font-extrabold leading-none">404</p>
        <h1 className="mt-6 text-3xl font-extrabold leading-snug text-[var(--text)]">This page does not exist</h1>
        <p className="mx-auto mt-3 max-w-md text-[var(--muted)]">The link may be old or mistyped. Let us take you somewhere useful.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 leading-snug">Go to home <ArrowUpRight size={17} aria-hidden /></Link>
          <Link to="/contact" className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 font-semibold leading-snug text-[var(--text)] hover:bg-white/5">Share your idea</Link>
        </div>
      </div>
    </section>
  );
}