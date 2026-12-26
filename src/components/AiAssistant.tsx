import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, User, X, Info } from 'lucide-react';
import { useAiPanel } from '@/hooks/useAiPanel';

interface Msg {
  role: 'user' | 'ai';
  text: string;
}

// Keyword-matched demo responses. No real AI backend is connected.
const demoAnswers: { keys: string[]; answer: string }[] = [
  {
    keys: ['opportunit', 'internship', 'scholarship', 'fellowship', 'program'],
    answer:
      'Head to the Opportunities & Programs section — it lists internships, programs, scholarships and fellowships for young builders. Right now those listings are labelled placeholders while the curation pipeline is set up. Demo answer, not a live AI reply.',
  },
  {
    keys: ['friend', 'communiti', 'club', 'people', 'connect'],
    answer:
      'The Friends Zone has interest-based communities like Coding, AI, Web Development, Entrepreneurship, Public Speaking, Photography and Career Development. You can search, filter by category, and try the demo join buttons. Demo answer, not a live AI reply.',
  },
  {
    keys: ['project', 'build', 'portfolio', 'team'],
    answer:
      'Check out Live Projects — demo team listings like a campus events web app, an AI study buddy concept and a community podcast. Each is open for collaborators and would give you real portfolio work. Demo answer, not a live AI reply.',
  },
  {
    keys: ['event', 'competit', 'hackathon', 'pitch'],
    answer:
      'The Events & Competitions section plans hackathons, pitch nights and open mics for members. Dates are not announced yet — listings are clearly marked "to be announced" placeholders. Demo answer, not a live AI reply.',
  },
  {
    keys: ['dashboard', 'point', 'level', 'progress', 'skill'],
    answer:
      'The Student Dashboard demo tracks starter quests, points and skill growth bars. Tick a quest there and watch your progress update in real time. Demo answer, not a live AI reply.',
  },
  {
    keys: ['contact', 'email', 'reach', 'join'],
    answer:
      'Use the Contact section to send a message — the form is a working demo that confirms your message locally. Real contact details will replace the placeholders once verified. Demo answer, not a live AI reply.',
  },
  {
    keys: ['ai', 'assistant', 'nexus ai', 'bot', 'real?'],
    answer:
      'I am the InteractUp AI demo assistant — I match keywords to pre-written answers and clearly label every reply. A real AI backend is not connected yet, so I cannot answer anything outside my demo script. Demo answer, not a live AI reply.',
  },
];

const fallbackAnswer =
  "I'm the InteractUp AI demo assistant with a pre-written script — I couldn't match that to a demo answer. Try asking about opportunities, communities, projects, events, or the dashboard. Demo answer, not a live AI reply.";

const suggestions = [
  'How do I find communities?',
  'What opportunities are listed?',
  'How does the dashboard work?',
  'Are there events coming up?',
];

function replyTo(question: string): string {
  const q = question.toLowerCase();
  const match = demoAnswers.find((a) => a.keys.some((k) => q.includes(k)));
  return match ? match.answer : fallbackAnswer;
}

export default function AiAssistant() {
  const { open, openPanel, closePanel } = useAiPanel();
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: 'ai',
      text: "Hi! I'm the InteractUp AI demo assistant. Ask me about opportunities, communities, projects or events — every reply is a labelled demo response, since no real AI backend is connected.",
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    inputRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePanel();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, messages, typing, closePanel]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    setMessages((m) => [...m, { role: 'user', text: trimmed }]);
    setInput('');
    setTyping(true);
    window.setTimeout(() => {
      setMessages((m) => [...m, { role: 'ai', text: replyTo(trimmed) }]);
      setTyping(false);
    }, 900);
  };

  return (
    <>
      {/* Floating launcher */}
      <button
        onClick={openPanel}
        aria-label="Open the InteractUp AI demo assistant"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-electric to-violet text-white shadow-xl shadow-electric/40 transition-transform duration-300 hover:scale-110 active:scale-95"
      >
        <Bot size={24} />
      </button>

      {/* Drawer */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] transition-all duration-300 ${
          open ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={closePanel} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="InteractUp AI demo assistant"
          className={`absolute inset-x-0 bottom-0 mx-auto flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-navy-900 shadow-2xl transition-transform duration-300 sm:inset-y-auto sm:bottom-6 sm:right-6 sm:left-auto sm:mx-0 sm:h-[600px] sm:max-h-[80vh] sm:rounded-3xl ${
            open ? 'translate-y-0' : 'translate-y-full sm:translate-y-8'
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-navy-800/80 px-5 py-3.5">
            <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-electric to-violet">
                <Bot size={16} />
              </span>
              Nexus AI Assistant
            </span>
            <div className="flex items-center gap-2">
              <span className="demo-badge">Demo mode</span>
              <button
                onClick={closePanel}
                aria-label="Close assistant"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={17} />
              </button>
            </div>
          </div>

          <div className="scrollbar-thin flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    m.role === 'ai'
                      ? 'bg-gradient-to-br from-electric to-violet text-white'
                      : 'bg-white/10 text-slate-300'
                  }`}
                >
                  {m.role === 'ai' ? <Bot size={15} /> : <User size={15} />}
                </div>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === 'ai'
                      ? 'rounded-tl-sm bg-navy-700/70 text-slate-200'
                      : 'rounded-tr-sm bg-gradient-to-r from-electric/90 to-violet/90 text-white'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-electric to-violet text-white">
                  <Bot size={15} />
                </div>
                <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-navy-700/70 px-4 py-3.5">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 rounded-full bg-slate-300 animate-typing"
                      style={{ animationDelay: `${d * 0.2}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="border-t border-white/10 bg-navy-900/80 p-4">
            <div className="scrollbar-thin mb-3 flex gap-2 overflow-x-auto pb-1">
              {suggestions.map((s) => (
                <button key={s} onClick={() => send(s)} className="chip shrink-0 !text-xs">
                  <Sparkles size={12} className="text-cyan-glow" /> {s}
                </button>
              ))}
            </div>
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about opportunities, communities..."
                aria-label="Ask the demo assistant"
                className="flex-1 rounded-xl border border-white/10 bg-navy-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-electric/60 focus:ring-2 focus:ring-electric/30"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="btn-primary !px-4"
                aria-label="Send message"
              >
                <Send size={17} />
              </button>
            </form>
            <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-slate-500">
              <Info size={11} /> Demo assistant — scripted replies only, no real AI connected.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

