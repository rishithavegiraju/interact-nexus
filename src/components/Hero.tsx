import { ArrowRight, Sparkles, Users, Rocket, Bot, BadgeInfo } from 'lucide-react';
import { useAiPanel } from '@/hooks/useAiPanel';

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

const highlights = [
  { icon: Sparkles, label: 'Discover opportunities' },
  { icon: Users, label: 'Connect with communities' },
  { icon: Rocket, label: 'Lead real projects' },
];

export default function Hero() {
  const { openPanel } = useAiPanel();
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-electric/25 blur-[130px] animate-glow-pulse" />
        <div className="absolute top-40 -left-24 h-80 w-80 rounded-full bg-violet/25 blur-[110px]" />
        <div className="absolute top-64 -right-24 h-80 w-80 rounded-full bg-cyan-glow/20 blur-[110px] animate-float" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_35%,black,transparent)]" />
      </div>

      <div className="section-shell relative">
        <div className="mx-auto max-w-4xl text-center">
          <span className="reveal reveal-visible inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-glow backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow animate-glow-pulse" />
            The youth platform for builders
          </span>

          <h1 className="reveal reveal-visible mt-6 font-display text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Discover. Connect. <span className="text-gradient">Lead.</span>
          </h1>

          <p className="reveal reveal-visible mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            INTERACTUP NEXUS is where students and young professionals find opportunities,
            join communities that share their interests, build real projects, and grow the
            skills that school alone doesn&apos;t teach.
          </p>

          <div className="reveal reveal-visible mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button onClick={() => scrollTo('friends-zone')} className="btn-primary w-full sm:w-auto">
              Join the Friends Zone <ArrowRight size={17} />
            </button>
            <button onClick={() => scrollTo('opportunities')} className="btn-ghost w-full sm:w-auto">
              Explore Opportunities
            </button>
            <button onClick={openPanel} className="btn-ghost w-full text-cyan-glow sm:w-auto">
              <Bot size={17} /> Talk to Nexus AI
            </button>
          </div>

          <div className="reveal reveal-visible mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {highlights.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-navy-800/70 px-4 py-2 text-sm text-slate-300 backdrop-blur"
              >
                <Icon size={15} className="text-cyan-glow" />
                {label}
              </span>
            ))}
            <span className="placeholder-badge">
              <BadgeInfo size={13} /> Demo preview — listings are placeholders
            </span>
          </div>
        </div>

        {/* How it works */}
        <div className="reveal mt-16 mx-auto max-w-4xl">
          <div className="mb-6 text-center">
            <p className="section-kicker">How it works</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Pick your interests',
                text: 'Tell the platform what you care about — from coding to photography.',
                id: 'friends-zone',
              },
              {
                step: '02',
                title: 'Join & contribute',
                text: 'Enter communities, take starter quests and join live projects.',
                id: 'dashboard',
              },
              {
                step: '03',
                title: 'Grow & lead',
                text: 'Earn points, unlock opportunities and step into leadership roles.',
                id: 'opportunities',
              },
            ].map((c) => (
              <button
                key={c.step}
                onClick={() => scrollTo(c.id)}
                className="card-surface card-hover group relative p-5 text-left"
              >
                <span className="font-display text-3xl font-bold text-white/10 transition-colors group-hover:text-cyan-glow/30">
                  {c.step}
                </span>
                <h3 className="mt-2 font-display font-semibold text-white">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{c.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan-glow opacity-0 transition-opacity group-hover:opacity-100">
                  Explore <ArrowRight size={13} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
