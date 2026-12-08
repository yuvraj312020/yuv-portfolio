import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import NeuralSphereCanvas from './NeuralSphereCanvas';

function TypingRole({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 65);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 36);
    } else {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex, roles]);

  return (
    <span className="inline-flex items-center font-mono text-sm font-medium text-blue-600 dark:text-cyan-300 sm:text-base">
      <span>{roles[roleIndex].slice(0, charIndex)}</span>
      <span className="ml-1 inline-block h-4 w-0.5 bg-cyan-400 animate-pulse" />
    </span>
  );
}

export default function Hero({ isDark, onOpenResume }) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center pt-24 pb-14 sm:pt-28 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7"
        >
          {/* Status / Location Pill */}
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-blue-700 dark:text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              VIT Chennai · B.Tech CSE (AI &amp; Robotics)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-violet-500" />
              Chennai · From Rajasthan
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            <span className="block">{PERSONAL_INFO.headline}</span>
          </h1>

          <p className="mt-3 font-mono text-xs font-semibold tracking-[0.14em] text-slate-600 dark:text-slate-300 sm:text-sm">
            {PERSONAL_INFO.subHeadline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-white/60 dark:bg-white/[0.03] px-3.5 py-2 w-fit">
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              &gt; role_focus:
            </span>
            <TypingRole roles={PERSONAL_INFO.typingRoles} />
          </div>

          <p className="mt-5 font-display text-lg font-medium text-gradient sm:text-xl">
            &ldquo;{PERSONAL_INFO.heroQuote}&rdquo;
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {PERSONAL_INFO.shortIntro}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:shadow-blue-500/40"
            >
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.05] px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-cyan-300"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-300 transition hover:border-violet-500/40 hover:bg-violet-500/[0.07] hover:text-violet-600 dark:hover:text-violet-300"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Connect:
            </span>
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 transition hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-cyan-300"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 transition hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-cyan-300"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.socials.email}`}
              aria-label="Email Yuvraj"
              title="Email Yuvraj"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 transition hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-cyan-300"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
            {PERSONAL_INFO.socials.isPlaceholder && (
              <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                (Placeholder links)
              </span>
            )}
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D Neural Sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative lg:col-span-5"
        >
          <div className="relative rounded-3xl p-2 glass-panel">
            <div className="pointer-events-none absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-blue-500/20 via-violet-500/15 to-cyan-500/20 blur-xl opacity-70" />
            <div className="relative overflow-hidden rounded-2xl bg-slate-950/[0.03] dark:bg-[#070910]/90">
              <NeuralSphereCanvas isDark={isDark} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
