/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Edit this file to update your personal info, skills, projects, experience,
 * and education without touching any component code.
 */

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
    'React & JavaScript Engineer',
    'Backend & API Architect',
  ],
  aboutParagraphs: [
    "I'm a Full-Stack Web Developer based in Indore, India, passionate about turning complex ideas into fast, intuitive, and reliable web applications. My journey into software engineering started with curiosity about how the web works under the hood, which quickly grew into building end-to-end products with modern JavaScript, React, and cloud-native tools.",
    'Currently, I focus on crafting responsive user interfaces, designing maintainable backend APIs, and optimizing application performance. I am actively open to full-time software engineering roles, impactful internships, and select freelance collaborations where I can contribute and grow with a strong engineering team.',
  ],
  stats: [
    { label: 'Projects Built', value: '12+' },
    { label: 'Technologies', value: '15+' },
    { label: 'Status', value: 'Open to Work' },
  ],
};

export const SOCIAL_LINKS = [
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

export const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    description: 'Core programming languages I use to build software.',
    skills: ['JavaScript (ES6+)', 'Python', 'Java', 'C++', 'HTML5', 'SQL'],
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

export const PROJECT_CATEGORIES = ['All', 'Web Dev', 'AI/ML', 'Design'];

export const PROJECTS = [
  {
    id: 'devflow-tracker',
    title: 'DevFlow — Issue & Sprint Workspace',
    category: 'Web Dev',
    summary:
      'A full-stack project management workspace with real-time Kanban boards, sprint analytics, and role-based access.',
    highlight:
      'Solved fragmented team tracking by unifying task workflows with optimistic UI updates and PostgreSQL-backed REST APIs.',
    techStack: ['React', 'JavaScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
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
    techStack: ['Next.js', 'JavaScript', 'Python', 'FastAPI', 'Tailwind CSS'],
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
    techStack: ['JavaScript', 'React', 'Tailwind CSS', 'Figma', 'Storybook'],
    liveUrl: 'https://github.com/robotritesh',
    githubUrl: 'https://github.com/robotritesh',
    accent: 'amber',
  },
];

export const EXPERIENCE_AND_EDUCATION = [
  {
    id: 'exp-amigo',
    type: 'experience',
    roleOrDegree: 'Full-Stack Web Developer',
    organization: 'Amigo Associates',
    location: 'Indore, Madhya Pradesh',
    duration: '1 Sep 2025 — 10 Dec 2026',
    bullets: [
      'Designed and built multiple responsive, user-friendly websites with clean, modern UI.',
      'Integrated an interactive chatbot within GRM media channels to automate user engagement and support.',
      'Developed custom CRM software with real-time telephone call integration and live call tracking.',
    ],
    tags: ['MERN Stack', 'React', 'Node.js', 'CRM', 'Chatbot', 'Real-Time'],
  },
  {
    id: 'edu-masai',
    type: 'education',
    roleOrDegree: 'Full-Stack Web Development (MERN Stack) — Online',
    organization: 'Masai School',
    location: 'Bengaluru, Karnataka (Online)',
    duration: 'May 2023 — Jun 2025',
    bullets: [
      'Completed intensive, hands-on training in full-stack web development with MongoDB, Express.js, React, and Node.js.',
      'Built real-world full-stack projects, practiced Data Structures & Algorithms, and collaborated in agile team sprints.',
    ],
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'DSA'],
  },
  {
    id: 'edu-btech',
    type: 'education',
    roleOrDegree: 'Bachelor of Technology (B.Tech)',
    organization: 'Bansal Institute of Research & Technology',
    location: 'Bhopal, India',
    duration: '2025 | CGPA: 7.73',
    bullets: [
      'Built a strong foundation in theoretical knowledge across my core engineering field.',
      'Focused on personality development, communication, and collaborative problem-solving alongside academics.',
    ],
    tags: ['Core Engineering', 'CGPA: 7.73', 'Personality Development'],
  },
];
