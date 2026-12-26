import { useMemo, useState } from 'react';
import {
  Search, Code2, Brain, Globe, Rocket, Mic, Camera, Briefcase, PenTool,
  Sparkles, Aperture, UserPlus, UserCheck, Users, Loader2, CheckCheck,
} from 'lucide-react';
import { communities, communityCategories } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';
import { useDemoState } from '@/hooks/useDemoState';

const iconMap: Record<string, typeof Code2> = {
  code: Code2,
  brain: Brain,
  globe: Globe,
  rocket: Rocket,
  mic: Mic,
  camera: Camera,
  briefcase: Briefcase,
  pen: PenTool,
  sparkles: Sparkles,
  aperture: Aperture,
};

export default function FriendsZone() {
  const ref = useReveal<HTMLElement>();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [joined, toggleJoined] = useDemoState('inexus-friends-joined');
  const [pending, setPending] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return communities.filter((c) => {
      const inCategory = category === 'All' || c.category === category;
      const inQuery =
        q === '' ||
        c.name.toLowerCase().includes(q) ||
        c.blurb.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return inCategory && inQuery;
    });
  }, [query, category]);

  const toggleJoin = (id: string) => {
    setPending(id);
    window.setTimeout(() => {
      toggleJoined(id);
      setPending(null);
    }, 450);
  };

  return (
    <section id="friends-zone" ref={ref} className="relative py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_35%_at_50%_10%,rgba(59,130,246,0.12),transparent)]"
      />
      <div className="section-shell relative">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="section-kicker">Friends Zone</p>
          <h2 className="section-title mt-3">Find your people by interest</h2>
          <p className="mt-4 leading-relaxed text-slate-400">
            Communities built around what you love — coding, AI, speaking, photography and
            more. Search, filter, and hit join to save your picks in this demo.
          </p>
        </div>

        {/* Search + filters */}
        <div className="reveal mt-10">
          <div className="relative mx-auto max-w-xl">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search communities or interests..."
              aria-label="Search communities"
              className="w-full rounded-xl border border-white/10 bg-navy-800/80 py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-electric/60 focus:ring-2 focus:ring-electric/30"
            />
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {communityCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`chip ${category === c ? 'chip-active' : ''}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c, i) => {
              const Icon = iconMap[c.icon] ?? Users;
              const isJoined = joined.includes(c.id);
              const isPending = pending === c.id;
              return (
                <article
                  key={c.id}
                  className="card-surface card-hover reveal flex flex-col overflow-hidden"
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <div
                    className={`flex h-28 items-center justify-center bg-gradient-to-br ${c.gradient}`}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-navy-900/70 text-white shadow-lg backdrop-blur">
                      <Icon size={24} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-glow">
                      {c.category}
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                      {c.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                      {c.blurb}
                    </p>
                    <button
                      onClick={() => toggleJoin(c.id)}
                      disabled={isPending}
                      aria-pressed={isJoined}
                      className={`mt-5 w-full !py-2.5 text-sm ${
                        isJoined ? 'btn-ghost' : 'btn-primary'
                      }`}
                    >
                      {isPending ? (
                        <>
                          <Loader2 size={15} className="animate-spin" /> Updating...
                        </>
                      ) : isJoined ? (
                        <>
                          <UserCheck size={15} /> Joined — tap to leave
                        </>
                      ) : (
                        <>
                          <UserPlus size={15} /> Join community
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="reveal mt-10 rounded-2xl border border-dashed border-white/15 bg-navy-800/50 p-10 text-center">
            <Users size={28} className="mx-auto text-slate-500" />
            <p className="mt-3 font-display font-semibold text-white">No communities found</p>
            <p className="mt-1 text-sm text-slate-400">
              Try a different search term or clear the category filter.
            </p>
            <button
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="btn-ghost mt-5 !py-2.5 text-sm"
            >
              Reset search &amp; filters
            </button>
          </div>
        )}

        <p className="reveal mt-8 text-center text-xs text-slate-500">
          <CheckCheck size={13} className="mr-1 inline text-emerald-400" />
          Demo experience: your joined communities are saved in this browser only. Live
          communities launch with the full platform.
        </p>
      </div>
    </section>
  );
}
