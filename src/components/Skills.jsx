import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Layers } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICONS = [Code2, Layers, Database, Cpu];

export function Skills() {
  return (
    <section
      id="skills"
      className="py-20 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 / Skills & Tech Stack"
          title="Tools and technologies I work with"
          description="A practical toolkit spanning frontend interfaces, backend services, databases, and collaborative engineering."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 shadow-sm hover:border-sky-400/60 dark:hover:border-sky-500/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                    {category.skills.length}
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-5">
                  {category.description}
                </p>

                <ul className="flex flex-wrap gap-2" aria-label={category.title}>
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/70 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-sky-400 dark:hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-300 transition-colors"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
