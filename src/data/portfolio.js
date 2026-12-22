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
  ],
  aboutParagraphs: [
    "I'm a Full-Stack Web Developer based in Indore, India, passionate about turning complex ideas into fast, intuitive, and reliable web applications. My journey into software engineering started with curiosity about how the web works under the hood, which quickly grew into building end-to-end products with modern JavaScript, React, and cloud-native tools.",
    'Currently, I focus on crafting responsive user interfaces, designing maintainable backend APIs, and optimizing application performance. I am actively open to full-time software engineering roles, impactful internships, and select freelance collaborations where I can contribute and grow with a strong engineering team.',
  ],
  stats: [
    { label: 'Projects Built', value: '5+' },
    { label: 'Technologies', value: '7+' },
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
    skills: ['JavaScript (ES6+)', 'HTML5', 'CSS'],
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
    ],
  },
  {
    title: 'Tools & Databases',
    description: 'Data persistence, API testing, and developer tooling.',
    skills: [
      'Git',
      'GitHub',
      'MongoDB',
      'REST APIs',
      'Postman',
    ],
  },
  {
    title: 'Soft Skills & Domains',
    description: 'Engineering practices and collaborative strengths.',
    skills: [
      'Problem Solving',
      'System Design',
      'Agile Workflow',
      'Code Review',
      'Clean Architecture',
    ],
  },
];

export const PROJECT_CATEGORIES = ['All', 'Web Dev', 'AI/ML'];

export const PROJECTS = [
  {
    id: 'crm-realtime',
    title: 'CRM Software — Real-Time Call & Lead Manager',
    category: 'Web Dev',
    summary:
      'A full-stack CRM platform featuring real-time telephone call integration, lead tracking, and client workflow management.',
    highlight:
      'Streamlined customer communication and sales tracking by connecting live telephone call logs directly with client records.',
    techStack: ['React', 'JavaScript', 'Node.js', 'Express.js', 'SQL', 'Tailwind CSS'],
    accent: 'sky',
    featured: true,
  },
  {
    id: 'amigo-associates',
    title: 'Amigo Associates — Company Website',
    category: 'Web Dev',
    summary:
      'A responsive, multi-page company website built for Amigo Associates with a clean, modern, and user-friendly UI.',
    highlight:
      'Delivered a fast, multi-page web presence showcasing company services with intuitive navigation and mobile-first responsiveness.',
    techStack: ['React', 'JavaScript', 'HTML5', 'CSS', 'Tailwind CSS'],
    liveUrl: 'https://www.amigoassociate.com/',
    accent: 'indigo',
    featured: true,
  },
  {
    id: 'vaidure-hospitality',
    title: 'Vaidure — Hotel & Hospitality Platform',
    category: 'Web Dev',
    summary:
      'A multi-page website built for Vaidure, a hotel and hospitality provider, showcasing services, amenities, and client offerings.',
    highlight:
      'Crafted a clean, responsive UI tailored for hospitality clients with intuitive navigation across service pages.',
    techStack: ['React', 'JavaScript', 'HTML5', 'CSS', 'Tailwind CSS'],
    liveUrl: 'https://www.vaidure.com/',
    accent: 'emerald',
  },
  {
    id: 'makemyaim-vc',
    title: 'MakeMyAim — Venture Capital Website',
    category: 'Web Dev',
    summary:
      'A modern corporate website for MakeMyAim, a venture capital firm, built for clarity, trust, and fast performance.',
    highlight:
      'Designed an executive-ready, mobile-responsive interface highlighting investment focus areas and company vision.',
    techStack: ['React', 'JavaScript', 'HTML5', 'CSS', 'Tailwind CSS'],
    liveUrl: 'https://www.makemyaim.com/',
    accent: 'amber',
  },
  {
    id: 'gfs-news',
    title: 'GFS News — Real-Time Global & Business News',
    category: 'AI/ML',
    summary:
      'A real-time global news platform built for company employees covering business, geopolitics, and market impact with an integrated chatbot.',
    highlight:
      'Implemented automatic 30-second live news synchronization and an interactive chatbot for quick news insights and queries.',
    techStack: ['React', 'JavaScript', 'Node.js', 'REST APIs', 'Chatbot', 'Tailwind CSS'],
    liveUrl: 'https://news-ten-topaz.vercel.app/',
    accent: 'sky',
    featured: true,
  },
  {
    id: 'job-portal',
    title: 'Job Portal — Final Year Group Project',
    category: 'Web Dev',
    summary:
      'A collaborative job portal built in a 4-member college team, where I served as the Frontend Developer crafting the interface.',
    highlight:
      'Built responsive job listings, search and filter views, and clean application flows for candidates and recruiters.',
    techStack: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'HTML5', 'CSS', 'Tailwind CSS'],
    githubUrl: 'https://github.com/robotritesh/JP',
    accent: 'indigo',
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
