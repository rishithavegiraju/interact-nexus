import { Flame, Trophy, TrendingUp, RotateCcw, CheckCircle2, Circle } from 'lucide-react';
import { dashboardTasks, skillTrack } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';
import { useDemoState } from '@/hooks/useDemoState';

export default function Dashboard() {
  const ref = useReveal<HTMLElement>();
  const [doneIds, toggleDone] = useDemoState('inexus-quests-done');
  const done = new Set(doneIds);

  const totalPoints = dashboardTasks.reduce((sum, t) => sum + t.points, 0);
  const earned = dashboardTasks
    .filter((t) => done.has(t.id))
    .reduce((sum, t) => sum + t.points, 0);
  const pct = totalPoints === 0 ? 0 : Math.round((earned / totalPoints) * 100);
  const level = Math.max(1, Math.floor(pct / 20) + 1);

  const toggle = (id: string) => toggleDone(id);

  const resetProgress = () => {
    doneIds.forEach((id) => toggleDone(id));
  };

  return (
    <section id="dashboard" ref={ref} className="relative py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_20%_20%,rgba(139,92,246,0.12),transparent)]"
      />
      <div className="section-shell relative">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="section-kicker">Student Dashboard</p>
          <h2 className="section-title mt-3">Your growth, made visible</h2>
          <p className="mt-4 leading-relaxed text-slate-400">
            This is an interactive demo of the member dashboard. Tick the starter tasks
            below and watch your progress update — the real dashboard will sync your
            activity across the platform.
          </p>
        </div>

        <div className="reveal mt-12 grid gap-5 lg:grid-cols-5">
          {/* Profile + progress */}
          <div className="card-surface p-6 sm:p-7 lg:col-span-2">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-violet font-display text-lg font-bold text-white shadow-lg shadow-electric/30">
                YN
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">Your Name</h3>
                <p className="text-sm text-slate-400">Member · Demo profile</p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-navy-900/60 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                  <Flame size={15} /> Level {level}
                </span>
                <span className="text-slate-400">
                  {earned} / {totalPoints} pts
                </span>
              </div>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-electric via-violet to-cyan-glow transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-2.5 text-xs text-slate-500">
                Demo progress — saved in this browser only.
              </p>
            </div>

            <div className="mt-6 space-y-4">
              <h4 className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                <TrendingUp size={15} className="text-cyan-glow" /> Skill growth
                <span className="demo-badge">Demo values</span>
              </h4>
              {skillTrack.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>{s.name}</span>
                    <span>{s.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-electric to-cyan-glow"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="card-surface p-6 sm:p-7 lg:col-span-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-white">Starter quests</h3>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                  <Trophy size={13} className="text-amber-300" /> {done.size}/{dashboardTasks.length} done
                </span>
                {done.size > 0 && (
                  <button
                    onClick={resetProgress}
                    aria-label="Reset demo quest progress"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400 transition-colors hover:border-rose-400/40 hover:text-rose-300"
                  >
                    <RotateCcw size={12} /> Reset
                  </button>
                )}
              </div>
            </div>

            <ul className="mt-5 space-y-3">
              {dashboardTasks.map((t) => {
                const isDone = done.has(t.id);
                return (
                  <li key={t.id}>
                    <button
                      onClick={() => toggle(t.id)}
                      className={`flex w-full items-center gap-3.5 rounded-xl border p-4 text-left transition-all duration-200 ${
                        isDone
                          ? 'border-emerald-400/30 bg-emerald-400/5'
                          : 'border-white/10 bg-navy-900/50 hover:border-electric/40 hover:bg-navy-700/50'
                      }`}
                      aria-pressed={isDone}
                    >
                      {isDone ? (
                        <CheckCircle2 size={20} className="shrink-0 text-emerald-400" />
                      ) : (
                        <Circle size={20} className="shrink-0 text-slate-500" />
                      )}
                      <span
                        className={`flex-1 text-sm ${
                          isDone ? 'text-slate-400 line-through' : 'text-slate-200'
                        }`}
                      >
                        {t.label}
                      </span>
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold ${
                          isDone
                            ? 'bg-emerald-400/15 text-emerald-300'
                            : 'bg-white/5 text-slate-400'
                        }`}
                      >
                        +{t.points}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
