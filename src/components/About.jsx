import { motion } from 'framer-motion';
import {
  Compass,
  Cpu,
  FlaskConical,
  Users,
  Radar,
  Sparkles,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { ABOUT_HIGHLIGHTS, EDUCATION_TIMELINE, PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const ICON_MAP = {
  Compass,
  Cpu,
  FlaskConical,
  Users,
  Radar,
  Sparkles,
};

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / About Me"
          title="Where Software Engineering Meets AI & Robotics"
          description="From Ganganagar, Rajasthan to VIT Chennai — building a strong engineering foundation through curiosity, experimentation, and purposeful code."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Narrative & Career Interests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="rounded-3xl p-6 glass-panel sm:p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-cyan-300">
                Engineering Narrative
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {PERSONAL_INFO.tagline}
              </h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                <p>
                  I&apos;m currently pursuing my{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.degree}
                  </span>{' '}
                  at{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.university}
                  </span>
                  . Originally from {PERSONAL_INFO.hometown}, moving to {PERSONAL_INFO.currentLocation}{' '}
                  opened up an energetic ecosystem of technical communities, workshops, and hands-on builders.
                </p>
                <p>
                  My goal is to bridge{' '}
                  <span className="text-blue-600 dark:text-cyan-300 font-medium">
                    software engineering
                  </span>
                  ,{' '}
                  <span className="text-violet-600 dark:text-violet-300 font-medium">
                    artificial intelligence
                  </span>
                  , and{' '}
                  <span className="text-cyan-600 dark:text-blue-300 font-medium">
                    robotics
                  </span>{' '}
                  to create practical systems that solve meaningful problems—learning deliberately from every bug, prototype, and collaborative project along the way.
                </p>
              </div>

              {/* Career Interest Pills */}
              <div className="mt-6 border-t border-slate-200/80 dark:border-white/[0.08] pt-5">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Core Domains &amp; Career Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {PERSONAL_INFO.careerInterests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg border border-blue-500/20 bg-blue-500/[0.07] px-3 py-1 text-xs font-medium text-blue-700 dark:text-slate-200"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 6 Mindset Pillars */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = ICON_MAP[item.icon] || Sparkles;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="rounded-2xl p-5 glass-panel glass-panel-hover"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 dark:text-cyan-300 border border-blue-500/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Clean Education Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="h-full rounded-3xl p-6 glass-panel sm:p-8">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300 border border-violet-500/25">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Education Timeline
                  </h3>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Academic Journey
                  </p>
                </div>
              </div>

              <div className="relative mt-8 space-y-8 pl-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-blue-500 before:via-violet-500 before:to-transparent">
                {EDUCATION_TIMELINE.map((edu, index) => (
                  <div key={index} className="relative">
                    <span
                      className={`absolute -left-6 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 ${
                        index === 0
                          ? 'border-cyan-400 bg-blue-500 shadow-[0_0_12px_rgba(6,182,212,0.8)]'
                          : 'border-slate-400 bg-slate-200 dark:border-slate-600 dark:bg-slate-800'
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-blue-600 dark:text-cyan-300">
                        {edu.period}
                      </span>
                      <span className="rounded-full border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                        {edu.status}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {edu.title}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                      {edu.institution}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-violet-500" />
                      {edu.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
