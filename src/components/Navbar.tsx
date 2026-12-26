import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/data/content';
import { useAiPanel } from '@/hooks/useAiPanel';

export default function Navbar() {
  const { openPanel } = useAiPanel();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((s): s is HTMLElement => s !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    if (id === 'ai') {
      openPanel();
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-navy-950/85 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-shell flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <button
          onClick={() => go('home')}
          className="flex items-center gap-2.5 font-display font-bold tracking-tight text-white"
          aria-label="INTERACTUP NEXUS home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-electric via-violet to-cyan-glow text-sm font-bold text-white shadow-lg shadow-violet/30">
            iN
          </span>
          <span className="text-base sm:text-lg">
            INTERACTUP <span className="text-gradient">NEXUS</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 xl:flex">
          {navLinks.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active === l.id
                  ? 'text-white bg-white/10'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {l.label}
            </button>
          ))}
          <button onClick={() => go('friends-zone')} className="btn-primary ml-3 !py-2.5">
            Join Nexus
          </button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-200 xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <div
        className={`overflow-hidden border-b border-white/10 bg-navy-950/95 backdrop-blur-xl transition-all duration-300 xl:hidden ${
          open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="section-shell grid grid-cols-2 gap-1 py-4">
          {navLinks.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                active === l.id
                  ? 'bg-white/10 text-white'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go('friends-zone')}
            className="btn-primary col-span-2 mt-2 !py-2.5"
          >
            Join Nexus
          </button>
        </div>
      </div>
    </header>
  );
}
