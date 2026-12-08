import { motion } from 'framer-motion';
import {
  PenTool,
  Palette,
  Film,
  GraduationCap,
  Lightbulb,
  Telescope,
} from 'lucide-react';
import { BEYOND_CODING } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const ICON_MAP = {
  PenTool,
  Palette,
  Film,
  GraduationCap,
  Lightbulb,
  Telescope,
};

export default function BeyondCoding() {
  return (
    <section id="beyond" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 / Beyond Coding"
          title="Creativity, Communication & Exploration"
          description="Great engineering does not live in a vacuum—visual design, storytelling, and mentoring sharpen how I build and share ideas."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BEYOND_CODING.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Lightbulb;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group rounded-3xl p-6 glass-panel glass-panel-hover"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-500/15 to-blue-500/15 text-violet-600 dark:text-violet-300 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
