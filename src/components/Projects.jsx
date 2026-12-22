import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  FolderGit2,
  MessageSquare,
  PhoneCall,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { GitHubIcon } from './SocialIcons';

const ACCENT_CLASSES = {
  sky: 'from-sky-500/25 via-cyan-500/10 to-slate-900/10 border-sky-500/25',
  indigo:
    'from-indigo-500/25 via-violet-500/10 to-slate-900/10 border-indigo-500/25',
  emerald:
    'from-emerald-500/25 via-teal-500/10 to-slate-900/10 border-emerald-500/25',
  amber:
    'from-amber-500/25 via-orange-500/10 to-slate-900/10 border-amber-500/25',
};

function ProjectPreviewContent({ id }) {
  switch (id) {
    case 'crm-realtime':
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-md bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
              <PhoneCall className="h-3 w-3 animate-pulse" />
              Live Call • 02:14
            </span>
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] text-emerald-700 dark:text-emerald-300">
              CRM Synced
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="rounded bg-slate-100 dark:bg-slate-800/90 p-1.5">
              <div className="h-1.5 w-8 rounded bg-sky-400/60 mb-1" />
              <div className="h-2 w-10 rounded bg-slate-300 dark:bg-slate-700" />
            </div>
            <div className="rounded bg-slate-100 dark:bg-slate-800/90 p-1.5">
              <div className="h-1.5 w-8 rounded bg-indigo-400/60 mb-1" />
              <div className="h-2 w-10 rounded bg-slate-300 dark:bg-slate-700" />
            </div>
            <div className="rounded bg-slate-100 dark:bg-slate-800/90 p-1.5">
              <div className="h-1.5 w-8 rounded bg-emerald-400/60 mb-1" />
              <div className="h-2 w-10 rounded bg-slate-300 dark:bg-slate-700" />
            </div>
          </div>
        </div>
      );

    case 'amigo-associates':
      return (
        <div className="space-y-2">
          <div className="rounded-md bg-gradient-to-r from-indigo-500/20 to-sky-500/20 border border-indigo-400/20 p-2 flex items-center justify-between">
            <div className="space-y-1">
              <div className="h-2 w-20 rounded bg-slate-700 dark:bg-slate-200/80" />
              <div className="h-1.5 w-28 rounded bg-slate-400/60" />
            </div>
            <div className="h-4 w-12 rounded bg-indigo-500/70" />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-7 rounded bg-slate-100 dark:bg-slate-800/80 border border-slate-200/50 dark:border-slate-700/50" />
            <div className="h-7 rounded bg-slate-100 dark:bg-slate-800/80 border border-slate-200/50 dark:border-slate-700/50" />
            <div className="h-7 rounded bg-slate-100 dark:bg-slate-800/80 border border-slate-200/50 dark:border-slate-700/50" />
          </div>
        </div>
      );

    case 'vaidure-hospitality':
      return (
        <div className="space-y-2">
          <div className="rounded-md bg-gradient-to-r from-emerald-500/20 to-teal-500/15 border border-emerald-500/20 p-2 flex items-center justify-between">
            <div className="space-y-1">
              <div className="font-mono text-[9px] font-semibold text-emerald-600 dark:text-emerald-300">
                HOTEL &amp; HOSPITALITY
              </div>
              <div className="h-1.5 w-24 rounded bg-slate-400/60" />
            </div>
            <div className="h-4 w-14 rounded bg-emerald-500/60" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-7 rounded bg-slate-100 dark:bg-slate-800/80" />
            <div className="h-7 rounded bg-slate-100 dark:bg-slate-800/80" />
          </div>
        </div>
      );

    case 'makemyaim-vc':
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-md bg-amber-500/10 border border-amber-500/20 px-2.5 py-1.5">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-amber-600 dark:text-amber-300">
              <TrendingUp className="h-3 w-3" />
              Venture Capital
            </span>
            <span className="font-mono text-[9px] text-slate-500 dark:text-slate-400">
              Portfolio
            </span>
          </div>
          <div className="flex items-end gap-1.5 h-8 px-1">
            <div className="w-1/5 h-3 rounded-t bg-amber-400/40" />
            <div className="w-1/5 h-5 rounded-t bg-amber-400/55" />
            <div className="w-1/5 h-4 rounded-t bg-amber-400/45" />
            <div className="w-1/5 h-7 rounded-t bg-amber-400/75" />
            <div className="w-1/5 h-8 rounded-t bg-amber-500/90" />
          </div>
        </div>
      );

    case 'gfs-news':
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-md bg-sky-500/10 border border-sky-500/25 px-2.5 py-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-sky-600 dark:text-sky-300">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping" />
              LIVE • 30s Sync
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[9px] text-indigo-500 dark:text-indigo-300">
              <MessageSquare className="h-2.5 w-2.5" />
              AI Bot
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="col-span-2 space-y-1.5">
              <div className="h-2.5 w-full rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-2 w-4/5 rounded bg-sky-400/35" />
            </div>
            <div className="h-8 rounded bg-indigo-500/20 border border-indigo-400/25" />
          </div>
        </div>
      );

    default:
      return (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 rounded-md bg-slate-100 dark:bg-slate-800/90 px-2.5 py-1.5">
            <div className="h-2 w-24 rounded bg-slate-300 dark:bg-slate-600" />
            <div className="ml-auto h-3 w-10 rounded bg-indigo-500/60" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-7 rounded bg-slate-100 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60" />
            <div className="h-7 rounded bg-slate-100 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60" />
          </div>
        </div>
      );
  }
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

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
            description="Production websites, real-time business tools, and full-stack applications engineered for speed and clarity."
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
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 overflow-hidden shadow-sm hover:border-sky-400/70 dark:hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10 hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                {/* Visual Preview Thumbnail */}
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

                  {/* Custom App Preview Mockup */}
                  <div
                    aria-hidden="true"
                    className="mt-3 rounded-t-xl border border-b-0 border-slate-300/60 dark:border-slate-700/60 bg-white/90 dark:bg-slate-950/85 p-3 shadow-sm translate-y-1.5 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    <div className="flex items-center gap-1.5 mb-2.5">
                      <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                      <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                      <span className="ml-2 truncate rounded bg-slate-100 dark:bg-slate-800/90 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {(project.liveUrl || project.githubUrl || project.id)
                          .replace(/^https?:\/\/(www\.)?/, '')
                          .replace(/\/$/, '')}
                      </span>
                    </div>
                    <ProjectPreviewContent id={project.id} />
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
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/70 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub Repo
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
