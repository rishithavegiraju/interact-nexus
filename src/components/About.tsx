import { Compass, Users, Zap, Award } from 'lucide-react';
import { aboutPillars } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';

const iconMap = {
  compass: Compass,
  users: Users,
  zap: Zap,
  award: Award,
} as const;

export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="reveal max-w-2xl">
          <p className="section-kicker">About InteractUp</p>
          <h2 className="section-title mt-3">
            A launchpad built for the next generation
          </h2>
          <p className="mt-4 leading-relaxed text-slate-400">
            INTERACTUP NEXUS brings everything a student or young professional needs into
            one place: opportunities worth applying to, communities worth belonging to, and
            projects worth building. No endless scrolling, no gatekeeping — just a clear
            path from curious to capable.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {aboutPillars.map((p, i) => {
            const Icon = iconMap[p.icon];
            return (
              <div
                key={p.title}
                className="card-surface card-hover reveal p-6"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-electric/25 to-violet/25 text-cyan-glow">
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
