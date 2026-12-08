import { motion } from 'framer-motion';
import { Bot, Globe, Compass } from 'lucide-react';
import { ACTIVE_CLUBS, COMMUNITY_INTERESTS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 / Experience & Communities"
          title="Campus Club & Technical Communities"
          description="Active participation in the Robotics Club at VIT Chennai alongside technical societies I follow and explore."
        />

        {/* Active Club Membership */}
        <div className="grid grid-cols-1 gap-6">
          {ACTIVE_CLUBS.map((club, idx) => (
            <motion.div
              key={club.organization}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative overflow-hidden rounded-3xl p-6 glass-panel glass-panel-hover sm:p-8"
            >
              <div className="absolute right-0 top-0 h-36 w-36 -translate-y-12 translate-x-12 rounded-full bg-cyan-500/10 blur-2xl" />

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-blue-600 dark:text-cyan-300">
                    <Bot className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-cyan-300">
                      {club.department}
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {club.organization}
                    </h3>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {club.role}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {club.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {club.focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Community Interests (explicitly labeled as interests) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-8 rounded-3xl p-6 glass-panel sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-600 dark:text-violet-300">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Communities &amp; Ecosystems of Interest
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Technical societies I follow and explore (areas of interest)
                </p>
              </div>
            </div>
            <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 font-mono text-[11px] text-violet-700 dark:text-violet-300">
              Exploring &amp; Following
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {COMMUNITY_INTERESTS.map((community) => (
              <div
                key={community.name}
                className="rounded-2xl border border-slate-200/80 dark:border-white/[0.07] bg-white/60 dark:bg-white/[0.02] p-5 transition hover:border-violet-500/35"
              >
                <div className="flex items-center justify-between gap-2">
                  <Globe className="h-4 w-4 text-violet-500" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {community.status}
                  </span>
                </div>
                <h4 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                  {community.name}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {community.note}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
