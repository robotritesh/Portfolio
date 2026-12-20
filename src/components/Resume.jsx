import { motion } from 'framer-motion';
import {
  Award,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Printer,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCE_AND_EDUCATION,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
} from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Resume() {
  const experienceItems = EXPERIENCE_AND_EDUCATION.filter(
    (item) => item.type === 'experience'
  );
  const educationItems = EXPERIENCE_AND_EDUCATION.filter(
    (item) => item.type === 'education'
  );

  const github = SOCIAL_LINKS.find((s) => s.name === 'GitHub');
  const linkedin = SOCIAL_LINKS.find((s) => s.name === 'LinkedIn');

  return (
    <section
      id="resume"
      className="py-20 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="05 / Resume"
            title="Curriculum Vitae"
            description="A complete overview of my production experience, technical stack, key projects, education, and certifications."
          />

          <div className="flex flex-wrap items-center gap-3 md:mb-12">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Ritesh_Dhote_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 hover:bg-sky-400 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/70 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-300 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print
            </button>
          </div>
        </div>

        {/* Resume Document Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 sm:p-10 shadow-sm space-y-8"
        >
          {/* Resume Header */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6 text-center sm:text-left sm:flex sm:items-end sm:justify-between gap-4">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {PERSONAL_INFO.fullName}
              </h3>
              <p className="mt-1 text-base sm:text-lg font-semibold text-sky-600 dark:text-sky-400">
                {PERSONAL_INFO.title}
              </p>
            </div>

            <div className="mt-4 sm:mt-0 flex flex-wrap justify-center sm:justify-end gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                Indore, Madhya Pradesh
              </span>
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-sky-500 transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                {PERSONAL_INFO.phone}
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-sky-500 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                {PERSONAL_INFO.email}
              </a>
              {linkedin && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-sky-500/40 hover:text-sky-500 transition-colors"
                >
                  LinkedIn
                </a>
              )}
              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-sky-500/40 hover:text-sky-500 transition-colors"
                >
                  GitHub
                </a>
              )}
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-2">
              Professional Summary
            </h4>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {PERSONAL_INFO.professionalSummary}
            </p>
          </div>

          {/* Technical Skills */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-3">
              Technical Skills
            </h4>
            <div className="grid gap-2.5 sm:grid-cols-2 text-sm">
              {SKILL_CATEGORIES.map((cat) => (
                <div
                  key={cat.title}
                  className="rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 px-4 py-2.5"
                >
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {cat.title}:{' '}
                  </span>
                  <span className="text-slate-600 dark:text-slate-300">
                    {cat.skills.join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Experience */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-3">
              Professional Experience
            </h4>
            <div className="space-y-5">
              {experienceItems.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-base font-bold text-slate-900 dark:text-white">
                      {exp.roleOrDegree} —{' '}
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {exp.organization}
                      </span>
                    </p>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                    {exp.location}
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                    {exp.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-3">
              Key Projects
            </h4>
            <div className="grid gap-4 sm:grid-cols-2">
              {PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {proj.title}
                    </p>
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${proj.title}`}
                      className="text-sky-600 dark:text-sky-400 hover:underline shrink-0"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-sky-600 dark:text-sky-400">
                    {proj.techStack.join(' • ')}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {proj.summary} {proj.highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid gap-8 lg:grid-cols-12 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="lg:col-span-7">
              <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-3">
                Education
              </h4>
              <div className="space-y-3">
                {educationItems.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {edu.organization}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        {edu.roleOrDegree}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {edu.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400 mb-3">
                Certifications
              </h4>
              <ul className="space-y-2.5">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200">
                      <Award
                        className="h-4 w-4 text-sky-500 shrink-0"
                        aria-hidden="true"
                      />
                      {cert.title}
                    </span>
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-sky-600 dark:text-sky-400 hover:underline shrink-0"
                    >
                      View Certificate
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
