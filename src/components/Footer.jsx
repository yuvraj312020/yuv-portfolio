import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 dark:border-white/[0.08] bg-white/40 dark:bg-[#05060A]/80 py-10 pb-20 md:pb-10 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row md:pr-24 lg:px-8 lg:pr-24">
        <div className="text-center md:text-left">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white"
          >
            {PERSONAL_INFO.name}
            <span className="text-gradient">.</span>
          </a>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {PERSONAL_INFO.tagline}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-xs font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 transition hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-cyan-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 transition hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-cyan-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.socials.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 transition hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-slate-200/70 dark:border-white/[0.06] px-4 pt-6 text-center text-xs text-slate-500 dark:text-slate-500 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} {PERSONAL_INFO.name} · VIT Chennai · Built with React, Vite, Tailwind CSS &amp; Framer Motion.
      </div>
    </footer>
  );
}
