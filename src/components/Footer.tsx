import { Github, Instagram, Linkedin, Twitter, Heart } from 'lucide-react';
import { navLinks } from '@/data/content';
import { useAiPanel } from '@/hooks/useAiPanel';

const socials = [
  { icon: Twitter, label: 'Twitter / X — placeholder link' },
  { icon: Instagram, label: 'Instagram — placeholder link' },
  { icon: Linkedin, label: 'LinkedIn — placeholder link' },
  { icon: Github, label: 'GitHub — placeholder link' },
];

export default function Footer() {
  const { openPanel } = useAiPanel();
  return (
    <footer className="border-t border-white/10 bg-navy-900/60">
      <div className="section-shell py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 font-display font-bold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-electric via-violet to-cyan-glow text-sm text-white">
                iN
              </span>
              INTERACTUP <span className="text-gradient">NEXUS</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Discover. Connect. Lead. A youth platform for students and young
              professionals to find opportunities, communities and real projects.
            </p>
            <div className="mt-5 flex gap-2.5">
              {socials.map((s) => (
                <span
                  key={s.label}
                  title={s.label}
                  aria-label={s.label}
                  className="flex h-9 w-9 cursor-default items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-cyan-glow/50 hover:text-white"
                >
                  <s.icon size={16} />
                </span>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-slate-500">
              Social links are placeholders — official profiles launch with the platform.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => {
                      if (l.id === 'ai') {
                        openPanel();
                        return;
                      }
                      document
                        .getElementById(l.id)
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-sm text-slate-400 transition-colors hover:text-cyan-glow"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              A note on this preview
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              This site is a design demo. Listings, dates, statistics, testimonials,
              partnerships and contact details that haven&apos;t been verified are shown
              as clearly-labelled placeholders.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} INTERACTUP NEXUS. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            Built with <Heart size={12} className="text-rose-400" /> for the next
            generation of leaders
          </p>
        </div>
      </div>
    </footer>
  );
}
