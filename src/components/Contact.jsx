import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  MapPin,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored if restricted
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type === 'error') {
      setStatus({ type: 'idle', text: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill out all fields before sending.' });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!emailValid) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setStatus({ type: 'loading', text: 'Sending message...' });

    if (PERSONAL_INFO.contactFormEndpoint) {
      try {
        const res = await fetch(PERSONAL_INFO.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus({
          type: 'success',
          text: 'Thank you! Your message has been sent successfully.',
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus({
          type: 'error',
          text: 'Could not reach the configured form endpoint. Please try emailing directly.',
        });
      }
      return;
    }

    // Local preview mode when no external form endpoint is configured yet
    setTimeout(() => {
      setStatus({
        type: 'success',
        text: 'Message validated! Add a Formspree/Web3Forms URL in src/data/portfolioData.js (contactFormEndpoint) to enable live email delivery, or click Email directly.',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 450);
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 / Contact"
          title="Have an Idea? Let's Build Something Intelligent."
          description="Open to collaborating on AI, software, web, or robotics projects, technical initiatives, and learning opportunities."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="rounded-3xl p-6 glass-panel sm:p-7">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {PERSONAL_INFO.socials.isPlaceholder ? (
                  <>
                    Contact details below currently use placeholders—update{' '}
                    <code className="font-mono text-xs text-blue-600 dark:text-cyan-300">
                      PERSONAL_INFO.socials
                    </code>{' '}
                    with your live profiles anytime.
                  </>
                ) : (
                  'Reach out directly via email or connect on LinkedIn and GitHub.'
                )}
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.03] p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:text-cyan-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Email{PERSONAL_INFO.socials.isPlaceholder ? ' (Placeholder)' : ''}
                      </p>
                      <a
                        href={`mailto:${PERSONAL_INFO.socials.email}`}
                        className="block truncate text-sm font-semibold text-slate-900 dark:text-white hover:text-blue-500"
                      >
                        {PERSONAL_INFO.socials.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-blue-500/40"
                  >
                    {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.03] p-4 transition hover:border-blue-500/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      LinkedIn{PERSONAL_INFO.socials.isPlaceholder ? ' (Placeholder)' : ''}
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {PERSONAL_INFO.socials.linkedinLabel}
                    </p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.03] p-4 transition hover:border-blue-500/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                    <Github className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      GitHub{PERSONAL_INFO.socials.isPlaceholder ? ' (Placeholder)' : ''}
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {PERSONAL_INFO.socials.githubLabel}
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-slate-200/80 dark:border-white/[0.08] pt-4 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="h-4 w-4 text-cyan-500" />
                <span>
                  Currently in {PERSONAL_INFO.currentLocation} · From {PERSONAL_INFO.hometown}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl p-6 glass-panel sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Alex Sharma"
                    className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="alex@example.com"
                    className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, AI/Robotics discussion, or opportunity"
                  className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about what you're building or exploring..."
                  className="w-full resize-none rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                    status.type === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : status.type === 'error'
                        ? 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                        : 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-cyan-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Supports Formspree / Web3Forms endpoint integration
                </p>
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status.type === 'loading' ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
