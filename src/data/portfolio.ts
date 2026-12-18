/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Edit this file to update your personal info, skills, projects, experience,
 * and education without touching any component code.
 */

export interface SocialLink {
  name: 'GitHub' | 'LinkedIn' | 'Twitter' | 'Email';
  url: string;
  handle: string;
}

export interface StatBadge {
  label: string;
  value: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export type ProjectCategory = 'All' | 'Web Dev' | 'AI/ML' | 'Design';

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  highlight: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  /** Accent gradient & motif used for the built-in preview card */
  accent: 'sky' | 'indigo' | 'emerald' | 'amber';
  featured?: boolean;
}

export interface TimelineItem {
  id: string;
  type: 'experience' | 'education';
  roleOrDegree: string;
  organization: string;
  location: string;
  duration: string;
  bullets: string[];
  tags?: string[];
}

export const PERSONAL_INFO = {
  fullName: 'Ritesh Dhote',
  initials: 'RD',
  title: 'Full-Stack Web Developer',
  tagline:
    'Building clean, scalable web applications that solve real-world problems.',
  location: 'Indore, India / Remote',
  email: 'dhoteritesh66@gmail.com',
  resumeUrl: '/Ritesh_Dhote_Resume.pdf',
  availabilityBadge: 'Open to Opportunities',
  heroRoles: [
    'Full-Stack Web Developer',
    'React & TypeScript Engineer',
    'Backend & API Architect',
  ],
  aboutParagraphs: [
    "I'm a Full-Stack Web Developer based in Indore, India, passionate about turning complex ideas into fast, intuitive, and reliable web applications. My journey into software engineering started with curiosity about how the web works under the hood, which quickly grew into building end-to-end products with modern JavaScript, TypeScript, and cloud-native tools.",
    'Currently, I focus on crafting responsive user interfaces, designing maintainable backend APIs, and optimizing application performance. I am actively open to full-time software engineering roles, impactful internships, and select freelance collaborations where I can contribute and grow with a strong engineering team.',
  ],
  stats: [
    { label: 'Projects Built', value: '12+' },
    { label: 'Technologies', value: '15+' },
    { label: 'Status', value: 'Open to Work' },
  ] as StatBadge[],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/robotritesh',
    handle: '@robotritesh',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ritesh-dhote-512772289/',
    handle: 'Ritesh Dhote',
  },
  {
    name: 'Twitter',
    url: 'https://x.com/RiteshDhot8723',
    handle: '@RiteshDhot8723',
  },
  {
    name: 'Email',
    url: 'mailto:dhoteritesh66@gmail.com',
    handle: 'dhoteritesh66@gmail.com',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages',
    description: 'Core programming languages I use to build software.',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'Java', 'C++', 'SQL'],
  },
  {
    title: 'Frameworks & Libraries',
    description: 'Modern frontend and backend ecosystems for rapid delivery.',
    skills: [
      'React',
      'Next.js',
      'Node.js',
      'Express.js',
      'Tailwind CSS',
      'Framer Motion',
    ],
  },
  {
    title: 'Tools & Databases',
    description: 'Data persistence, containerization, and developer tooling.',
    skills: [
      'Git',
      'GitHub',
      'MongoDB',
      'PostgreSQL',
      'Docker',
      'REST APIs',
      'Figma',
    ],
  },
  {
    title: 'Soft Skills & Domains',
    description: 'Engineering practices and collaborative strengths.',
    skills: [
      'Problem Solving',
      'System Design',
      'UI/UX Thinking',
      'Agile Workflow',
      'Code Review',
      'Clean Architecture',
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Dev',
  'AI/ML',
  'Design',
];

export const PROJECTS: Project[] = [
  {
    id: 'devflow-tracker',
    title: 'DevFlow — Issue & Sprint Workspace',
    category: 'Web Dev',
    summary:
      'A full-stack project management workspace with real-time Kanban boards, sprint analytics, and role-based access.',
    highlight:
      'Solved fragmented team tracking by unifying task workflows with optimistic UI updates and PostgreSQL-backed REST APIs.',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://github.com/robotritesh',
    githubUrl: 'https://github.com/robotritesh',
    accent: 'sky',
    featured: true,
  },
  {
    id: 'codebrief-ai',
    title: 'CodeBrief — AI PR & Doc Summarizer',
    category: 'AI/ML',
    summary:
      'An intelligent developer assistant that summarizes pull requests, generates changelogs, and explains complex diffs.',
    highlight:
      'Cut manual PR review prep time by automatically structuring diff context into actionable summaries and risk checks.',
    techStack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'Tailwind CSS'],
    liveUrl: 'https://github.com/robotritesh',
    githubUrl: 'https://github.com/robotritesh',
    accent: 'indigo',
    featured: true,
  },
  {
    id: 'commerce-pulse',
    title: 'PulseCart — Modern Storefront & Admin',
    category: 'Web Dev',
    summary:
      'A high-performance e-commerce storefront featuring instant search, cart persistence, and an inventory dashboard.',
    highlight:
      'Engineered fast client-side filtering, server-validated checkout flows, and responsive product galleries.',
    techStack: ['React', 'Express.js', 'MongoDB', 'Redux Toolkit', 'Stripe'],
    liveUrl: 'https://github.com/robotritesh',
    githubUrl: 'https://github.com/robotritesh',
    accent: 'emerald',
  },
  {
    id: 'prism-ui-kit',
    title: 'Prism UI — Accessible Design System',
    category: 'Design',
    summary:
      'A lightweight, WCAG-compliant component library and token system built for dark-first developer tools.',
    highlight:
      'Standardized keyboard navigation, focus management, and semantic color tokens across 20+ reusable primitives.',
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Figma', 'Storybook'],
    liveUrl: 'https://github.com/robotritesh',
    githubUrl: 'https://github.com/robotritesh',
    accent: 'amber',
  },
];

export const EXPERIENCE_AND_EDUCATION: TimelineItem[] = [
  {
    id: 'exp-freelance',
    type: 'experience',
    roleOrDegree: 'Full-Stack Web Developer (Freelance)',
    organization: 'Independent / Remote Clients',
    location: 'Indore, India / Remote',
    duration: '2025 — Present',
    bullets: [
      'Architected and delivered responsive web applications using React, TypeScript, and Node.js with clean, modular codebases.',
      'Designed RESTful APIs and relational/NoSQL schemas (PostgreSQL, MongoDB) to support reliable user authentication and data workflows.',
      'Improved Lighthouse performance and accessibility scores above 95+ through semantic HTML, code splitting, and asset optimization.',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'exp-intern',
    type: 'experience',
    roleOrDegree: 'Web Development Intern',
    organization: 'Tech & Product Studio (Placeholder)',
    location: 'Remote',
    duration: 'Summer 2024',
    bullets: [
      'Built reusable UI components in React and Tailwind CSS, reducing frontend development time for new feature pages.',
      'Collaborated with backend engineers to integrate API endpoints, handle loading/error states, and write clean unit tests.',
      'Participated in agile sprint reviews and Git pull request workflows to maintain high code quality.',
    ],
    tags: ['JavaScript', 'React', 'Tailwind CSS', 'Git'],
  },
  {
    id: 'edu-btech',
    type: 'education',
    roleOrDegree: 'B.Tech in Computer Science & Engineering',
    organization: 'University / Institute of Technology (Update Name)',
    location: 'Indore, India',
    duration: '2022 — 2026',
    bullets: [
      'Relevant Coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Web Engineering.',
      'Active participant in coding clubs, hackathons, and open-source web development initiatives.',
    ],
    tags: ['DSA', 'DBMS', 'System Design', 'Web Tech'],
  },
];
