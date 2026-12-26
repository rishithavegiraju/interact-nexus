import { useState } from 'react';
import { Mail, MapPin, Phone, CheckCircle2, ShieldCheck, Loader2 } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'Placeholder — official address coming soon' },
  { icon: Phone, label: 'Phone', value: 'Placeholder — not published yet' },
  { icon: MapPin, label: 'Location', value: 'Placeholder — city / region not confirmed' },
];

export default function Contact() {
  const ref = useReveal<HTMLElement>();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 800);
  };

  const field =
    'w-full rounded-xl border border-white/10 bg-navy-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-electric/60 focus:ring-2 focus:ring-electric/30';

  return (
    <section id="contact" ref={ref} className="relative py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_80%,rgba(59,130,246,0.12),transparent)]"
      />
      <div className="section-shell relative">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="section-kicker">Contact</p>
          <h2 className="section-title mt-3">Let&apos;s build something together</h2>
          <p className="mt-4 leading-relaxed text-slate-400">
            Questions, partnerships or feedback — send a message and we&apos;ll get back
            to you. The form below is a working demo that confirms locally.
          </p>
        </div>

        <div className="reveal mx-auto mt-12 grid max-w-5xl gap-5 lg:grid-cols-5">
          <div className="card-surface p-6 sm:p-7 lg:col-span-2">
            <h3 className="font-display text-lg font-semibold text-white">Reach out</h3>
            <ul className="mt-6 space-y-5">
              {contactInfo.map((c) => (
                <li key={c.label} className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric/25 to-violet/25 text-cyan-glow">
                    <c.icon size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{c.label}</p>
                    <p className="mt-0.5 text-sm text-slate-400">{c.value}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck size={13} /> We never share your details. Demo form only.
            </p>
          </div>

          <div className="card-surface p-6 sm:p-7 lg:col-span-3">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 size={44} className="text-emerald-400" />
                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  Message received (demo)
                </h3>
                <p className="mt-2 max-w-sm text-sm text-slate-400">
                  Thanks, {form.name || 'friend'}! This demo form confirms locally and
                  doesn&apos;t send real email yet. Real contact details will replace the
                  placeholders once verified.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ name: '', email: '', message: '' });
                  }}
                  className="btn-ghost mt-6 !py-2.5 text-sm"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-slate-300">
                      Name
                    </label>
                    <input
                      id="c-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium text-slate-300">
                      Email
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={field}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-msg" className="mb-1.5 block text-sm font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us what you're curious about..."
                    className={`${field} resize-none`}
                  />
                </div>
                <button type="submit" disabled={sending} className="btn-primary w-full sm:w-auto">
                  {sending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    'Send message'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
