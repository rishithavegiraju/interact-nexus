import { BadgeInfo, ExternalLink } from 'lucide-react';
import { opportunities } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';

const typeColors: Record<string, string> = {
  Internship: 'text-cyan-glow border-cyan-glow/30 bg-cyan-glow/10',
  Program: 'text-violet-light border-violet/30 bg-violet/10',
  Scholarship: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
  Fellowship: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
};

export default function Opportunities() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="opportunities" ref={ref} className="relative py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_20%,rgba(139,92,246,0.12),transparent)]"
      />
      <div className="section-shell relative">
        <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="section-kicker">Opportunities &amp; Programs</p>
            <h2 className="section-title mt-3">Open doors, listed in one place</h2>
            <p className="mt-4 leading-relaxed text-slate-400">
              Internships, programs, scholarships and fellowships curated for young
              builders. The listings below are placeholders while our curation pipeline
              is being set up.
            </p>
          </div>
          <span className="placeholder-badge shrink-0 self-start sm:self-auto">
            <BadgeInfo size={13} /> Placeholder listings
          </span>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((o, i) => (
            <article
              key={o.title}
              className="card-surface card-hover reveal flex flex-col p-6"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${typeColors[o.type]}`}
                >
                  {o.type}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-slate-500">
                  Demo listing
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white">
                {o.title}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{o.org}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {o.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex-1" />
              <button
                className="btn-ghost mt-5 w-full !py-2.5 text-sm"
                onClick={() =>
                  document
                    .getElementById('contact')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Enquire via Contact <ExternalLink size={15} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
