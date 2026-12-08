import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Download, Info } from 'lucide-react';
import {
  ACTIVE_CLUBS,
  BEYOND_CODING,
  COMMUNITY_INTERESTS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadSummary = () => {
    const content = [
      `${PERSONAL_INFO.name.toUpperCase()} — PORTFOLIO RESUME SUMMARY`,
      `${PERSONAL_INFO.degree}`,
      `${PERSONAL_INFO.university} | Current: ${PERSONAL_INFO.currentLocation} | Origin: ${PERSONAL_INFO.hometown}`,
      `Email: ${PERSONAL_INFO.socials.email}`,
      `GitHub: ${PERSONAL_INFO.socials.github}`,
      `LinkedIn: ${PERSONAL_INFO.socials.linkedin}`,
      '',
      'PROFILE',
      PERSONAL_INFO.shortIntro,
      '',
      'TECHNICAL SKILLS',
      ...SKILL_CATEGORIES.map(
        (cat) =>
          `${cat.title}: ${cat.items.map((s) => `${s.name} (${s.level})`).join(', ')}`
      ),
      '',
      'CAMPUS CLUB & COMMUNITIES',
      ...ACTIVE_CLUBS.map(
        (c) => `- ${c.organization} (${c.department}) — ${c.role}: ${c.description}`
      ),
      ...COMMUNITY_INTERESTS.map(
        (c) => `- ${c.name} (${c.status}): ${c.note}`
      ),
      '',
      'PROJECTS',
      ...PROJECTS.map(
        (p) => `- ${p.title} [${p.status}]: ${p.shortDescription}`
      ),
      '',
      'BEYOND CODING',
      BEYOND_CODING.map((b) => b.title).join(', '),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Yuvraj_Resume_Summary.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0D1018] shadow-2xl"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 px-6 py-4">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-lg font-bold text-slate-900 dark:text-white"
                >
                  Resume Preview &amp; Export
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Accurate verified snapshot — print as PDF or download summary
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Save / Print PDF
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSummary}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/40"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download .TXT
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Printable Sheet */}
            <div id="resume-printable" className="overflow-y-auto p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-2 rounded-xl border border-blue-500/20 bg-blue-500/[0.07] p-3 text-xs text-blue-800 dark:text-cyan-200 print:hidden">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  This dynamically generated resume reflects your verified details from{' '}
                  <code className="font-mono">src/data/portfolioData.js</code>. You can also drop a custom{' '}
                  <code className="font-mono">public/resume.pdf</code> file later if preferred.
                </span>
              </div>

              <div className="border-b border-slate-200 dark:border-white/10 pb-5">
                <h3 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-600 dark:text-cyan-300">
                  {PERSONAL_INFO.degree} · {PERSONAL_INFO.university}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {PERSONAL_INFO.currentLocation} (From {PERSONAL_INFO.hometown}) · {PERSONAL_INFO.socials.email}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Summary
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {PERSONAL_INFO.shortIntro}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Technical Skills
                </h4>
                <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div
                      key={cat.id}
                      className="rounded-xl border border-slate-200 dark:border-white/10 p-3"
                    >
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {cat.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {cat.items.map((i) => i.name).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Campus Club &amp; Communities
                </h4>
                <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {ACTIVE_CLUBS.map((club) => (
                    <li key={club.organization}>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {club.organization}
                      </span>{' '}
                      — {club.role} ({club.department}): {club.description}
                    </li>
                  ))}
                  {COMMUNITY_INTERESTS.map((community) => (
                    <li key={community.name}>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {community.name}
                      </span>{' '}
                      — {community.status}: {community.note}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Projects &amp; Exploration
                </h4>
                <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {PROJECTS.map((project) => (
                    <li key={project.id}>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {project.title}
                      </span>{' '}
                      <span className="font-mono text-xs text-blue-600 dark:text-cyan-300">
                        [{project.status}]
                      </span>{' '}
                      — {project.shortDescription}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
