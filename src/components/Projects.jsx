import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Layers,
  X,
  TrendingUp,
  Layout,
  Workflow,
  Cpu,
  Info,
} from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

function ProjectVisual({ type }) {
  if (type === 'market') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950/90 via-slate-900 to-violet-950/90 p-5">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <svg viewBox="0 0 280 110" className="relative z-10 h-full w-full">
          <defs>
            <linearGradient id="marketLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <path
            d="M12 85 L48 68 L76 74 L112 42 L148 52 L188 26 L222 36 L268 14"
            fill="none"
            stroke="url(#marketLine)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="112" cy="42" r="4" fill="#8B5CF6" />
          <circle cx="188" cy="26" r="4" fill="#06B6D4" />
          <circle cx="268" cy="14" r="5" fill="#22D3EE" />
          <rect x="20" y="92" width="38" height="4" rx="2" fill="#3B82F6" opacity="0.45" />
          <rect x="66" y="92" width="54" height="4" rx="2" fill="#8B5CF6" opacity="0.45" />
        </svg>
        <div className="absolute bottom-3 left-4 flex items-center gap-1.5 rounded-md bg-black/50 px-2.5 py-1 font-mono text-[10px] text-cyan-300 backdrop-blur">
          <TrendingUp className="h-3 w-3" />
          PATTERN_ENGINE :: NSE/BSE
        </div>
      </div>
    );
  }

  if (type === 'portfolio') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950/90 to-slate-950 p-5">
        <div className="absolute inset-0 bg-grid-pattern opacity-25" />
        <div className="relative z-10 w-full max-w-[230px] rounded-xl border border-white/15 bg-slate-950/80 p-3 shadow-2xl">
          <div className="mb-2 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <div className="space-y-2">
            <div className="h-3 w-2/3 rounded bg-gradient-to-r from-blue-500 to-cyan-400 opacity-80" />
            <div className="h-2 w-full rounded bg-white/10" />
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              <div className="h-8 rounded bg-blue-500/20 border border-blue-400/25" />
              <div className="h-8 rounded bg-violet-500/20 border border-violet-400/25" />
              <div className="h-8 rounded bg-cyan-500/20 border border-cyan-400/25" />
            </div>
          </div>
        </div>
        <div className="absolute bottom-3 left-4 flex items-center gap-1.5 rounded-md bg-black/50 px-2.5 py-1 font-mono text-[10px] text-blue-300 backdrop-blur">
          <Layout className="h-3 w-3" />
          REACT × VITE × MOTION
        </div>
      </div>
    );
  }

  if (type === 'automation') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950/80 to-slate-900 p-5">
        <div className="absolute inset-0 bg-grid-pattern opacity-25" />
        <div className="relative z-10 flex items-center gap-3">
          {['Trigger', 'Python Script', 'Output'].map((node, i) => (
            <div key={node} className="flex items-center gap-3">
              <div className="rounded-xl border border-cyan-400/30 bg-slate-900/90 px-3 py-2 text-center shadow-lg">
                <span className="block font-mono text-[10px] text-cyan-300">{node}</span>
              </div>
              {i < 2 && <span className="h-0.5 w-4 bg-gradient-to-r from-blue-500 to-cyan-400" />}
            </div>
          ))}
        </div>
        <div className="absolute bottom-3 left-4 flex items-center gap-1.5 rounded-md bg-black/50 px-2.5 py-1 font-mono text-[10px] text-violet-300 backdrop-blur">
          <Workflow className="h-3 w-3" />
          AUTOMATION_LAB :: PY
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-cyan-950/70 to-violet-950/80 p-5">
      <div className="absolute inset-0 bg-grid-pattern opacity-25" />
      <div className="relative z-10 flex items-center justify-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-cyan-400/40">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-blue-400/50 bg-blue-500/15">
            <Cpu className="h-6 w-6 text-cyan-300" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-3 left-4 flex items-center gap-1.5 rounded-md bg-black/50 px-2.5 py-1 font-mono text-[10px] text-cyan-300 backdrop-blur">
        <Cpu className="h-3 w-3" />
        ROBOTICS &amp; EMBEDDED IOT
      </div>
    </div>
  );
}

function statusStyles(status, onDarkBanner = false) {
  if (onDarkBanner) {
    if (status === 'Active Build') {
      return 'border-emerald-400/40 bg-slate-950/75 text-emerald-300';
    }
    if (status === 'In Development') {
      return 'border-amber-400/40 bg-slate-950/75 text-amber-300';
    }
    return 'border-violet-400/40 bg-slate-950/75 text-violet-300';
  }
  if (status === 'Active Build') {
    return 'border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
  }
  if (status === 'In Development') {
    return 'border-amber-500/30 bg-amber-500/15 text-amber-700 dark:text-amber-300';
  }
  return 'border-violet-500/30 bg-violet-500/15 text-violet-700 dark:text-violet-300';
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="04 / Projects"
            title="Featured Builds & Experiments"
            description="Project concepts and active builds spanning AI analytics, web engineering, Python automation, and robotics exploration."
          />

          {/* Category Filter */}
          <div className="mb-12 flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/20'
                    : 'border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 hover:border-blue-500/40'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="group flex flex-col overflow-hidden rounded-3xl glass-panel glass-panel-hover"
              >
                <div className="relative overflow-hidden border-b border-slate-200/70 dark:border-white/[0.08]">
                  <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                    <ProjectVisual type={project.visualType} />
                  </div>
                  <span
                    className={`absolute right-4 top-4 z-20 rounded-full border px-3 py-1 font-mono text-[11px] font-medium backdrop-blur-md ${statusStyles(
                      project.status,
                      true
                    )}`}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-cyan-300">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.shortDescription}
                  </p>

                  {/* Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 dark:border-white/[0.08] pt-4">
                    <div className="flex items-center gap-2.5">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        title="View GitHub profile"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 transition hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-cyan-300"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-500/25 dark:border-cyan-400/25 px-3 py-2 text-xs font-semibold text-blue-700 dark:text-cyan-300 transition hover:bg-blue-600 hover:text-white dark:hover:bg-cyan-500 dark:hover:text-slate-950"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {project.liveDemoUrl === '#top' ? 'Live Demo' : 'Architecture & Demo'}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                      className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 hover:text-blue-500 dark:text-slate-400 dark:hover:text-cyan-300"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Details
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Project Architecture & Demo Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-3xl glass-panel border border-white/15 bg-white dark:bg-[#0D1018]"
            >
              <div className="relative">
                <ProjectVisual type={activeProject.visualType} />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur transition hover:bg-black/90"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-cyan-300">
                    {activeProject.category}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-0.5 font-mono text-[11px] ${statusStyles(
                      activeProject.status
                    )}`}
                  >
                    {activeProject.status}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeProject.shortDescription}
                </p>

                <div className="mt-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] p-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Concept &amp; Architecture Direction
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeProject.architectureNote}
                  </p>
                </div>

                {activeProject.isPlaceholderLinks && (
                  <div className="mt-4 flex items-start gap-2 rounded-xl border border-blue-500/20 bg-blue-500/[0.07] p-3 text-xs text-blue-800 dark:text-cyan-200">
                    <Info className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      A dedicated project repository is not published yet as this work is{' '}
                      {activeProject.status.toLowerCase()}. The GitHub link points to Yuvraj&apos;s GitHub profile.
                    </span>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/40"
                  >
                    <Github className="h-4 w-4" />
                    View GitHub
                  </a>
                  {activeProject.liveDemoUrl === '#top' && (
                    <a
                      href="#top"
                      onClick={() => setActiveProject(null)}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                      You&apos;re Viewing Live Build
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
