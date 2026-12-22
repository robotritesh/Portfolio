import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section
      id="about"
      className="py-20 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / About Me"
          title="Crafting reliable software with purpose"
        />

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            {PERSONAL_INFO.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </motion.div>

          {/* Highlight Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4"
          >
            {PERSONAL_INFO.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-5 py-4 shadow-sm hover:border-sky-400/60 dark:hover:border-sky-500/40 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    {stat.label}
                  </span>
                </div>
                <span className="font-mono text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
