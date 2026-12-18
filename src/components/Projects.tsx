import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Sparkles } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const ACCENT_CLASSES: Record<Project['accent'], string> = {
  sky: 'from-sky-500/20 via-cyan-500/10 to-slate-900/5 border-sky-500/20',
  indigo:
    'from-indigo-500/20 via-violet-500/10 to-slate-900/5 border-indigo-500/20',
  emerald:
    'from-emerald-500/20 via-teal-500/10 to-slate-900/5 border-emerald-500/20',
  amber:
    'from-amber-500/20 via-orange-500/10 to-slate-900/5 border-amber-500/20',
};

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-20 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="03 / Featured Projects"
            title="Selected work & builds"
            description="Practical applications engineered for speed, clarity, and maintainability. Swap in your own links and screenshots anytime in src/data/portfolio.ts."
          />

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/70 p-1.5 self-start md:mb-12"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Project Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 overflow-hidden shadow-sm hover:border-sky-400/70 dark:hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/5 transition-all"
            >
              <div>
                {/* Visual Preview Thumbnail Placeholder */}
                <div
                  className={`relative h-48 w-full bg-gradient-to-br ${ACCENT_CLASSES[project.accent]} border-b border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between overflow-hidden`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 dark:bg-slate-950/80 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:text-slate-200 shadow-sm">
                      <FolderGit2 className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Minimalist UI Mockup Wireframe */}
                  <div
                    aria-hidden="true"
                    className="mt-4 rounded-t-xl border border-b-0 border-slate-300/60 dark:border-slate-700/60 bg-white/80 dark:bg-slate-950/70 p-3 shadow-sm translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    <div className="flex items-center gap-1.5 mb-2.5">
                      <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                      <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                      <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                      <span className="ml-2 h-2 w-24 rounded-full bg-slate-200 dark:bg-slate-800" />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-12 rounded-md bg-slate-200/80 dark:bg-slate-800/80" />
                      <div className="col-span-2 space-y-2">
                        <div className="h-3 w-3/4 rounded bg-slate-200/80 dark:bg-slate-800/80" />
                        <div className="h-3 w-1/2 rounded bg-sky-400/30" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Problem Solved / Key Feature */}
                  <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 p-3.5">
                    <p className="text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1">
                      Key Impact
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {project.highlight}
                    </p>
                  </div>

                  {/* Tech Stack Tags */}
                  <ul
                    className="mt-4 flex flex-wrap gap-1.5"
                    aria-label="Technologies used"
                  >
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer Links */}
              <div className="flex items-center gap-3 px-6 pb-6 pt-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/70 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub Repo
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
