import { CalendarClock, Trophy, PartyPopper } from 'lucide-react';
import { events } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';

export default function Events() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="events" ref={ref} className="relative py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_15%_30%,rgba(34,211,238,0.1),transparent)]"
      />
      <div className="section-shell relative">
        <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="section-kicker">Events &amp; Competitions</p>
            <h2 className="section-title mt-3">Show up, compete, level up</h2>
            <p className="mt-4 leading-relaxed text-slate-400">
              Hackathons, pitch nights and open mics designed for people early in their
              journey. Dates and details will be published once each event is confirmed.
            </p>
          </div>
          <span className="placeholder-badge shrink-0 self-start sm:self-auto">
            <CalendarClock size={13} /> Dates to be announced
          </span>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((e, i) => {
            const Icon = e.category === 'Competition' ? Trophy : PartyPopper;
            return (
              <article
                key={e.title}
                className="card-surface card-hover reveal flex flex-col p-6"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      e.category === 'Competition'
                        ? 'bg-amber-400/10 text-amber-300'
                        : 'bg-cyan-glow/10 text-cyan-glow'
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {e.category}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white">
                  {e.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-500">{e.format}</p>
                <p className="mt-3 text-sm font-medium text-cyan-glow">{e.dateLabel}</p>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-500">{e.note}</p>
                <button
                  className="btn-ghost mt-5 w-full !py-2.5 text-sm"
                  onClick={() =>
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Get notified
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
