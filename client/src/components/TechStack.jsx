import { TECH } from '../data/services.js';

const fade = 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)';

export default function TechStack({ title }) {
  const items = [...TECH, ...TECH];
  return (
    <section className="mesh dark-section overflow-hidden py-16 lg:py-20">
      <h2 className="mx-auto max-w-3xl px-5 text-center text-3xl font-extrabold leading-snug text-[var(--text)] sm:text-4xl">{title}</h2>
      <div className="mt-10 overflow-hidden" style={{ maskImage: fade, WebkitMaskImage: fade }}>
        <ul className="a-marquee flex gap-3">
          {items.map((x, i) => (
            <li
              key={i}
              aria-hidden={i >= TECH.length}
              className="shrink-0 rounded-full border border-[rgba(240,217,160,.35)] bg-white/[0.04] px-7 py-3.5 font-mono text-sm text-[var(--text)]"
            >
              {x}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}