import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, MapPin, Terminal } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from './SocialIcons';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [codeTab, setCodeTab] = useState('config');

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.heroRoles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const github = SOCIAL_LINKS.find((s) => s.name === 'GitHub');
  const linkedin = SOCIAL_LINKS.find((s) => s.name === 'LinkedIn');
  const twitter = SOCIAL_LINKS.find((s) => s.name === 'Twitter');

  return (
    <section
      id="top"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_65%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/15 to-transparent blur-3xl dark:from-sky-400/15 dark:via-indigo-500/15"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-medium text-sky-700 dark:text-sky-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {PERSONAL_INFO.availabilityBadge}
              <span className="text-slate-400 dark:text-slate-500">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            <p className="font-mono text-sm sm:text-base font-medium text-sky-600 dark:text-sky-400 mb-2">
              Hi, I&apos;m
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              <span className="bg-gradient-to-r from-slate-900 via-sky-700 to-indigo-700 dark:from-white dark:via-sky-200 dark:to-indigo-200 bg-clip-text text-transparent">
                {PERSONAL_INFO.fullName}
              </span>
            </h1>

            {/* Dynamic Role Title */}
            <div className="mt-3 h-9 sm:h-10 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={PERSONAL_INFO.heroRoles[roleIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400 bg-clip-text text-transparent"
                >
                  {PERSONAL_INFO.heroRoles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {PERSONAL_INFO.tagline} I specialize in modern React, JavaScript,
              and Node.js architectures with a strong focus on performance and
              user experience.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-sm sm:text-base font-semibold text-slate-950 shadow-lg shadow-sky-500/20 hover:bg-sky-400 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/70 px-6 py-3 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-400 dark:hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-300 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Contact Me
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Ritesh_Dhote_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/70 px-6 py-3 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-400 dark:hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-300 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Connect
              </span>
              <div className="h-px w-8 bg-slate-300 dark:bg-slate-700" />
              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:border-sky-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:border-sky-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              )}
              {twitter && (
                <a
                  href={twitter.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter Profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:border-sky-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
                >
                  <TwitterIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Column: Minimalist Developer Code Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-sky-500/25 via-indigo-500/25 to-cyan-500/25 blur-xl opacity-60 dark:opacity-50"
            />
            <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-5 sm:p-6 shadow-xl shadow-slate-900/5 dark:shadow-black/40 backdrop-blur">
              {/* Decorative window bar with interactive file tabs */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-rose-400/90" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/90" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
                </div>
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 p-0.5 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setCodeTab('config')}
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 transition-colors cursor-pointer ${
                      codeTab === 'config'
                        ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <Terminal className="h-3 w-3" aria-hidden="true" />
                    developer.config.js
                  </button>
                  <button
                    type="button"
                    onClick={() => setCodeTab('stack')}
                    className={`rounded-md px-2 py-1 transition-colors cursor-pointer ${
                      codeTab === 'stack'
                        ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    stack.json
                  </button>
                </div>
              </div>

              {codeTab === 'config' ? (
                <pre className="font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-700 dark:text-slate-300">
                  <code>
                    <span className="text-indigo-500 dark:text-indigo-400">const</span>{' '}
                    <span className="text-sky-600 dark:text-sky-300">developer</span>{' '}
                    = {'{\n'}
                    {'  '}name:{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &apos;Ritesh Dhote&apos;
                    </span>
                    {',\n'}
                    {'  '}role:{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &apos;Full-Stack Developer&apos;
                    </span>
                    {',\n'}
                    {'  '}location:{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &apos;Indore, India&apos;
                    </span>
                    {',\n'}
                    {'  '}stack: [
                    <span className="text-amber-600 dark:text-amber-300">
                      &apos;React&apos;
                    </span>
                    ,{' '}
                    <span className="text-amber-600 dark:text-amber-300">
                      &apos;JavaScript&apos;
                    </span>
                    ,{' '}
                    <span className="text-amber-600 dark:text-amber-300">
                      &apos;Node.js&apos;
                    </span>
                    ]{',\n'}
                    {'  '}focus:{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &apos;Clean &amp; Scalable Web Application&apos;
                    </span>
                    {',\n'}
                    {'  '}openToWork:{' '}
                    <span className="text-sky-500 dark:text-sky-400">true</span>
                    {'\n};'}
                  </code>
                </pre>
              ) : (
                <pre className="font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-700 dark:text-slate-300">
                  <code>
                    {'{\n'}
                    {'  '}<span className="text-sky-600 dark:text-sky-300">&quot;frontend&quot;</span>: [
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;React&quot;</span>,{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;Next.js&quot;</span>,{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;Tailwind&quot;</span>],{'\n'}
                    {'  '}<span className="text-sky-600 dark:text-sky-300">&quot;backend&quot;</span>: [
                    <span className="text-amber-600 dark:text-amber-300">&quot;Node.js&quot;</span>,{' '}
                    <span className="text-amber-600 dark:text-amber-300">&quot;Express&quot;</span>,{' '}
                    <span className="text-amber-600 dark:text-amber-300">&quot;REST APIs&quot;</span>],{'\n'}
                    {'  '}<span className="text-sky-600 dark:text-sky-300">&quot;database&quot;</span>: [
                    <span className="text-indigo-500 dark:text-indigo-400">&quot;MongoDB&quot;</span>,{' '}
                    <span className="text-indigo-500 dark:text-indigo-400">&quot;SQL&quot;</span>],{'\n'}
                    {'  '}<span className="text-sky-600 dark:text-sky-300">&quot;realtime&quot;</span>:{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;CRM Calls &amp; Live Sync&quot;</span>
                    {'\n}'}
                  </code>
                </pre>
              )}

              {/* Editor Status Bar */}
              <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between font-mono text-[11px] text-slate-400 dark:text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Ready to collaborate
                </span>
                <span>MERN • JavaScript • UTF-8</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
