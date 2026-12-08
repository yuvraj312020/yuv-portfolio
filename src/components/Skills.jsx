import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, BrainCircuit, Layers, ShieldAlert } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const CATEGORY_ICONS = {
  programming: Code2,
  'core-cs': Cpu,
  'ai-data': BrainCircuit,
  development: Layers,
  'other-interests': ShieldAlert,
};

const LEVEL_META = {
  building: {
    label: 'Building With',
    badgeClass:
      'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
    dots: 3,
    dotColor: 'bg-cyan-400',
  },
  learning: {
    label: 'Learning',
    badgeClass:
      'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300',
    dots: 2,
    dotColor: 'bg-violet-400',
  },
  exploring: {
    label: 'Exploring',
    badgeClass:
      'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300',
    dots: 1,
    dotColor: 'bg-blue-400',
  },
};

const FILTERS = [
  { id: 'all', label: 'All Skills' },
  { id: 'building', label: 'Building With' },
  { id: 'learning', label: 'Actively Learning' },
  { id: 'exploring', label: 'Exploring' },
];

export default function Skills() {
  const [tierFilter, setTierFilter] = useState('all');

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="02 / Technical Stack"
            title="Skills, Foundations & Frontiers"
            description="An honest breakdown distinguishing technologies I actively build with, core subjects I am learning, and emerging domains I am exploring."
          />

          {/* Honest Tier Filter */}
          <div className="mb-12 flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setTierFilter(filter.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  tierFilter === filter.id
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/20'
                    : 'border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 hover:border-blue-500/40'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mb-8 flex flex-wrap items-center gap-4 rounded-2xl px-4 py-3 glass-panel text-xs">
          <span className="font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Stage Indicator:
          </span>
          {Object.entries(LEVEL_META).map(([key, meta]) => (
            <div key={key} className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className={`h-2 w-2 rounded-full ${
                      step <= meta.dots
                        ? meta.dotColor
                        : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                  />
                ))}
              </div>
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {meta.label}
              </span>
            </div>
          ))}
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const visibleItems = category.items.filter(
              (item) => tierFilter === 'all' || item.level === tierFilter
            );

            if (visibleItems.length === 0) return null;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex flex-col rounded-3xl p-6 glass-panel glass-panel-hover"
              >
                <div className="mb-5 flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-500/15 via-violet-500/15 to-cyan-500/15 text-blue-600 dark:text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {visibleItems.map((skill) => {
                    const meta = LEVEL_META[skill.level];
                    return (
                      <div
                        key={skill.name}
                        className="group rounded-2xl border border-slate-200/70 dark:border-white/[0.06] bg-white/60 dark:bg-white/[0.02] p-3.5 transition hover:border-blue-500/35"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                            {skill.name}
                          </span>
                          <div className="flex items-center gap-2">
                            {/* Animated Node Indicator (no fake %) */}
                            <div
                              className="flex items-center gap-1"
                              title={meta.label}
                              aria-label={`${skill.name}: ${meta.label}`}
                            >
                              {[1, 2, 3].map((step) => (
                                <span
                                  key={step}
                                  className={`h-1.5 w-3 rounded-full transition-transform duration-300 group-hover:scale-110 ${
                                    step <= meta.dots
                                      ? meta.dotColor
                                      : 'bg-slate-300/80 dark:bg-slate-700/80'
                                  }`}
                                />
                              ))}
                            </div>
                            <span
                              className={`shrink-0 whitespace-nowrap rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${meta.badgeClass}`}
                            >
                              {meta.label}
                            </span>
                          </div>
                        </div>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {skill.note}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
