import { GitBranch, MessageCircle, Users } from 'lucide-react';
import { projects } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';

export default function Projects() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="projects" ref={ref} className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="reveal max-w-2xl">
          <p className="section-kicker">Live Projects</p>
          <h2 className="section-title mt-3">Learn by shipping, not just watching</h2>
          <p className="mt-4 leading-relaxed text-slate-400">
            Join a small team, own a piece of the work, and finish with something you can
            actually show. Every listing below is a demo — no real teams have formed yet,
            so you would be joining from day one.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="card-surface card-hover reveal flex flex-col p-6 sm:p-7"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric/25 to-cyan-glow/20 text-cyan-glow">
                  <GitBranch size={20} />
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                    p.status === 'Open for collaborators'
                      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                      : 'border-amber-400/30 bg-amber-400/10 text-amber-300'
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-400"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Users size={13} /> {p.seats}
                </span>
                <button
                  className="btn-primary !px-5 !py-2.5 text-sm"
                  onClick={() => {
                    document
                      .getElementById('contact')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <MessageCircle size={15} /> Express interest
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
