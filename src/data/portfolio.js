/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Edit this file to update your personal info, skills, projects, experience,
 * education, and certifications without touching any component code.
 */

export const PERSONAL_INFO = {
  fullName: 'Ritesh Dhote',
  initials: 'RD',
  title: 'Full-Stack Developer (MERN Stack)',
  tagline:
    'Building clean, scalable web applications that solve real-world problems.',
  location: 'Indore, Madhya Pradesh / Remote',
  phone: '+91-9302959264',
  email: 'dhoteritesh66@gmail.com',
  resumeUrl: '/Ritesh_Dhote_Resume.pdf',
  availabilityBadge: 'Open to Opportunities',
  heroRoles: [
    'Full-Stack Developer (MERN Stack)',
    'React & JavaScript Engineer',
    'Backend & Real-Time API Developer',
  ],
  professionalSummary:
    'Full-Stack Developer with 1+ year of production experience designing, building, and deploying scalable web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js). Proven track record of delivering enterprise CRM systems, REST and WebSocket APIs, WhatsApp Cloud API integrations, and Asterisk PBX telephony, with hands-on Linux server deployment. Shipped 4+ production applications end to end, from database schema design to responsive front-end interfaces and live deployment.',
  aboutParagraphs: [
    'Full-Stack Developer with 1+ year of production experience designing, building, and deploying scalable web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js). I have a proven track record of delivering enterprise CRM systems, REST and WebSocket APIs, Meta WhatsApp Cloud API integrations, and Asterisk PBX telephony.',
    'I have shipped 4+ production applications end to end—from MongoDB and MySQL schema design to responsive React + Tailwind CSS interfaces and live Linux server deployments (Ubuntu, Rocky Linux, PM2, Nginx, Vercel). I am open to impactful full-time engineering roles and challenging full-stack projects.',
  ],
  stats: [
    { label: 'Production Apps Shipped', value: '4+' },
    { label: 'Production Experience', value: '1+ Yr' },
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
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Languages & Frontend',
    description: 'Core web languages and modern reactive UI frameworks.',
    skills: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'React.js', 'Redux', 'Tailwind CSS', 'Vite'],
  },
  {
    title: 'Backend & Real-Time APIs',
    description: 'Server-side architecture, real-time events, and messaging.',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'WebSockets',
      'WhatsApp Cloud API',
    ],
  },
  {
    title: 'Databases & Telephony',
    description: 'Data persistence and enterprise telephony integrations.',
    skills: [
      'MongoDB',
      'MySQL',
      'Asterisk PBX (SIP)',
      'WebRTC',
      'GSM Gateway',
    ],
  },
  {
    title: 'DevOps & Tools',
    description: 'Linux server administration, process management, and deployment.',
    skills: [
      'Linux (Ubuntu, Rocky Linux)',
      'PM2',
      'Nginx',
      'Git',
      'GitHub',
      'Vercel',
    ],
  },
];

export const PROJECT_CATEGORIES = ['All', 'Web Dev', 'AI/ML', 'Design'];

export const PROJECTS = [
  {
    id: 'enterprise-crm',
    title: 'CRM — Enterprise Sales & Telephony CRM',
    category: 'Web Dev',
    summary:
      'Full-stack CRM for financial advisory teams with automated round-robin lead distribution, RBAC, and real-time WebSocket tracking.',
    highlight:
      'Integrated Asterisk PBX and GSM gateways for browser-based WebRTC click-to-call alongside Meta WhatsApp Cloud API messaging.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'WebSockets'],
    liveUrl: 'https://github.com/robotritesh',
    githubUrl: 'https://github.com/robotritesh',
    accent: 'sky',
    featured: true,
  },
  {
    id: 'gsm-news-media',
    title: 'GSM News Media — National & International News Portal',
    category: 'AI/ML',
    summary:
      'Responsive, mobile-first news platform covering national, international, business, and market headlines with live breaking news tickers.',
    highlight:
      'Developed a News Impact Analysis module and an integrated AI News Assistant Chatbot for story summaries and Q&A, backed by an admin CMS.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    liveUrl: 'https://github.com/robotritesh',
    githubUrl: 'https://github.com/robotritesh',
    accent: 'indigo',
    featured: true,
  },
  {
    id: 'makemyaim',
    title: 'MakeMyAim — Venture Capital & Founder Valuation Platform',
    category: 'Web Dev',
    summary:
      'Interactive Founder Round & Valuation Simulator with INR/USD support, funding stages, and live financial sliders.',
    highlight:
      'Computes pre/post-money valuation, capital runway, and investment fit in real time; deployed to Vercel with custom domain, SSL, and DNS.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://github.com/robotritesh',
    githubUrl: 'https://github.com/robotritesh',
    accent: 'emerald',
  },
  {
    id: 'vaidure',
    title: 'Vaidure — Luxury B2B Hospitality Catalog',
    category: 'Design',
    summary:
      'B2B product catalog for luxury hotel amenities featuring category filtering, detailed product views, and inquiry forms.',
    highlight:
      'Designed clean, high-contrast hospitality product showcases and deployed to Vercel with custom domain DNS configuration.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Vercel'],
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
    organization: 'Amigo Associates (Stock Market Advisory & Broking Firm)',
    location: 'Indore, Madhya Pradesh',
    duration: 'Sep 2025 — Present',
    bullets: [
      'Architected and deployed a multi-user production web and CRM using React.js, Node.js, Express.js, and MongoDB to streamline lead management, sales workflows, and client operations.',
      'Engineered a duplicate-free automated round-robin lead distribution system using atomic MongoDB operations and unique phone indexing, preventing lead collisions across sales teams.',
      'Integrated WebSockets for instant lead notifications, Meta WhatsApp webhooks for automated client communication, and a self-hosted Asterisk PBX SIP/WebSocket click-to-call system connected to a GSM gateway.',
      'Deployed and maintained backend and frontend services on Ubuntu and Rocky Linux servers using PM2, Nginx reverse proxies, and secure environment variable management.',
      'Partnered with research analysts and team leaders to translate operational and compliance requirements into production software features.',
    ],
    tags: ['React.js', 'Node.js', 'MongoDB', 'WebSockets', 'Asterisk PBX', 'Linux'],
  },
  {
    id: 'edu-btech',
    type: 'education',
    roleOrDegree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering',
    organization: 'Bansal Institute of Research & Technology',
    location: 'Bhopal, India',
    duration: 'Nov 2021 — Jun 2025',
    bullets: [
      'Built a strong foundation in Computer Science & Engineering theoretical concepts, data structures, databases, and software design.',
      'Focused on personality development, communication, and collaborative problem-solving alongside academics (CGPA: 7.73).',
    ],
    tags: ['Computer Science', 'CGPA: 7.73', 'Core Engineering'],
  },
  {
    id: 'edu-masai',
    type: 'education',
    roleOrDegree: 'Full Stack Web Development Program (MERN Stack)',
    organization: 'Masai School',
    location: 'Bengaluru, Karnataka (Online)',
    duration: 'May 2023 — May 2025',
    bullets: [
      'Completed intensive, hands-on training in full-stack web development with MongoDB, Express.js, React.js, and Node.js.',
      'Built real-world full-stack projects, practiced Data Structures & Algorithms, and collaborated in agile team sprints.',
    ],
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'DSA'],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Full Stack Web Development Program',
    issuer: 'Masai School',
    url: 'https://github.com/robotritesh',
  },
  {
    title: 'Advanced Google Analytics',
    issuer: 'Google',
    url: 'https://github.com/robotritesh',
  },
  {
    title: 'Data Analytics Workshop',
    issuer: 'Certification',
    url: 'https://github.com/robotritesh',
  },
];
