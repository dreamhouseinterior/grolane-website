import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { PRIVACY, TERMS, LEGAL_UPDATED } from '../data/legal.js';
import { COMPANY } from '../config/company.js';

export default function Legal({ kind }) {
  const doc = kind === 'terms' ? TERMS : PRIVACY;
  const other = kind === 'terms' ? ['/privacy-policy', 'Privacy Policy'] : ['/terms-and-conditions', 'Terms & Conditions'];
  const hasContact = COMPANY.email || COMPANY.phone || COMPANY.address.length > 0;

  return (
    <>
      <section className="mesh dark-section">
        <div className="mx-auto max-w-4xl px-5 py-16 lg:py-20">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-5xl">{doc.title}</h1>
          <p className="mt-3 text-sm text-[var(--muted)]">Last updated: {LEGAL_UPDATED}</p>
          <p className="mt-5 max-w-2xl leading-relaxed text-[var(--muted)]">{doc.intro}</p>
        </div>
      </section>

      <section className="py-14" style={{ background: 'var(--ink)' }}>
        <div className="mx-auto max-w-4xl px-5">
          <ol className="space-y-9">
            {doc.sections.map((s, i) => (
              <li key={s.h}>
                <h2 className="flex items-baseline gap-3 text-xl font-bold leading-snug text-[var(--text)]">
                  <span className="font-mono text-sm text-[var(--gold-1)]">{String(i + 1).padStart(2, '0')}</span>{s.h}
                </h2>
                {s.p.map((para) => <p key={para} className="mt-3 leading-relaxed text-[var(--muted)]">{para}</p>)}
                {s.ul && (
                  <ul className="mt-3 space-y-2">
                    {s.ul.map((x) => (
                      <li key={x} className="flex gap-3 leading-relaxed text-[var(--muted)]">
                        <i className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold-1)]" aria-hidden />{x}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>

          <div className="mt-12 rounded-3xl border border-[var(--line)] p-6 sm:p-8" style={{ background: 'var(--surface)' }}>
            <h2 className="text-xl font-bold leading-snug text-[var(--text)]">Contact us about this {kind === 'terms' ? 'page' : 'policy'}</h2>
            {hasContact ? (
              <ul className="mt-4 space-y-3 text-[var(--text)]">
                {COMPANY.email && <li className="flex items-center gap-3"><Mail size={17} className="text-[var(--gold-1)]" aria-hidden /><a href={`mailto:${COMPANY.email}`} className="hover:underline">{COMPANY.email}</a></li>}
                {COMPANY.phone && <li className="flex items-center gap-3"><Phone size={17} className="text-[var(--gold-1)]" aria-hidden /><a href={`tel:${COMPANY.phone.replace(/[^\d+]/g, '')}`} className="hover:underline">{COMPANY.phone}</a></li>}
                {COMPANY.address.length > 0 && <li className="flex items-start gap-3"><MapPin size={17} className="mt-1 shrink-0 text-[var(--gold-1)]" aria-hidden /><span>{COMPANY.address.map((l) => <span key={l} className="block">{l}</span>)}</span></li>}
              </ul>
            ) : (
              <p className="mt-3 text-[var(--muted)]">Please use the <Link to="/contact" className="text-[var(--gold-1)] underline underline-offset-4">contact page</Link> to reach us.</p>
            )}
            <p className="mt-6 text-sm text-[var(--muted)]">See also: <Link to={other[0]} className="text-[var(--gold-1)] underline underline-offset-4">{other[1]}</Link></p>
          </div>
        </div>
      </section> {/*</div> -> section*/}
    </>
  );
}