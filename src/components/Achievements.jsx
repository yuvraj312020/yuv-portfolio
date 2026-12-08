import { motion } from 'framer-motion';
import { Award, CheckCircle2, Clock, GraduationCap } from 'lucide-react';
import { ACHIEVEMENT_SLOTS, PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 / Education & Milestones"
          title="Academic Foundation & Achievement Roadmap"
          description="Academic foundation at VIT Chennai alongside clean, editable slots for upcoming certifications, hackathons, and technical events."
        />

        {/* Highlighted University Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-8 rounded-3xl p-6 glass-panel sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-600/20 via-violet-600/20 to-cyan-500/20 text-blue-600 dark:text-cyan-300">
                <GraduationCap className="h-7 w-7" />
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-cyan-300">
                  Primary Education
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {PERSONAL_INFO.university}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300 sm:text-base">
                  {PERSONAL_INFO.degree}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-xl border border-blue-500/25 bg-blue-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-blue-700 dark:text-cyan-300">
                {PERSONAL_INFO.status}
              </span>
              <span className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-slate-600 dark:text-slate-300">
                Chennai, India
              </span>
            </div>
          </div>
        </motion.div>

        {/* Verified & Editable Placeholder Milestone Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ACHIEVEMENT_SLOTS.map((slot, idx) => (
            <motion.div
              key={slot.category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`rounded-2xl p-6 glass-panel ${
                slot.verified
                  ? 'border-emerald-500/30 dark:border-emerald-500/25'
                  : 'border-dashed border-slate-300 dark:border-white/15'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-cyan-300">
                  <Award className="h-3.5 w-3.5" />
                  {slot.category}
                </span>
                {slot.verified ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                    <Clock className="h-3 w-3" />
                    {slot.subtitle}
                  </span>
                )}
              </div>

              <h4 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                {slot.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {slot.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
