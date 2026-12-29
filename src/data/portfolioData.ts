export type Palette = { from: string; via: string; to: string; accent: string };

export type ProfileId = 'shakir' | 'cloud' | 'recruiter' | 'fullstack';

export type SectionId = 'hero' | 'services' | 'originals' | 'journey' | 'skills' | 'screenplay' | 'faqs' | 'contact';

export interface ViewerProfile {
  id: ProfileId;
  name: string;
  role: string;
  blurb: string;
  color: string;
  order: SectionId[];
}

export const viewerProfiles: ViewerProfile[] = [
  {
    id: 'shakir',
    name: 'General Overview',
    role: 'Full-Stack & Cloud',
    blurb: 'Comprehensive view — full background, technical stack, featured projects, and journey.',
    color: '#ea0044',
    order: ['services', 'originals', 'journey', 'skills', 'screenplay', 'faqs'],
  },
  {
    id: 'cloud',
    name: 'Tech Reviewer',
    role: 'Full-Stack & Backend',
    blurb: 'Prioritizes full-stack development, backends, and Route Rescue.',
    color: '#00f0ff',
    order: ['services', 'skills', 'originals', 'journey', 'screenplay', 'faqs'],
  },
  {
    id: 'recruiter',
    name: 'Tech Recruiter',
    role: 'Talent Scout',
    blurb: 'Fast tracks the Resume, verified SLTC credentials, GPA, and contact channels.',
    color: '#10b981',
    order: ['screenplay', 'originals', 'journey', 'services', 'skills', 'faqs'],
  },
  {
    id: 'fullstack',
    name: 'Full-Stack Lead',
    role: 'Product Engineer',
    blurb: 'Focuses on React/TypeScript, Mahapola LMS, Java, Android, and clean system architecture.',
    color: '#ff2a6d',
    order: ['originals', 'services', 'skills', 'journey', 'screenplay', 'faqs'],
  },
];

export const personalInfo = {
  fullName: 'Mohomed Shakir',
  displayName: 'Mohomed Shakir',
  firstName: 'SHAKIR',
  seriesTag: 'FULL-STACK DEVELOPER | CLOUD COMPUTING STUDENT',
  originalLabel: 'MOHOMED SHAKIR • WEB & MOBILE',
  role: 'Full-Stack Developer | Cloud Computing Student',
  tagline: ['Full-Stack Developer', 'Cloud Computing Student', 'Web & Mobile Apps'],
  location: 'Sri Lanka',
  email: 'shakirmohomed8685@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/shakir-mohomed-9912ab27b/',
    github: 'https://github.com/shakir-mhd',
    instagram: 'https://www.instagram.com/_shakir_skr_/',
  },
  resumePdf: '/assets/Mohomed_Shakir_Resume.pdf',
  statusText: 'Open for Internships & Projects',
  heroPreTitle: 'ARCHITECT & BUILD',
  heroMainWord: 'SYSTEMS',
  heroSubtitle: 'I build full-stack web and mobile apps that solve real problems in Sri Lanka, from the interface to the database.',
  aboutHeadline: 'Building complete web and mobile applications.',
  aboutBio: [
    'I am a Full-Stack Developer currently reading for my BSc (Hons) in Cloud Computing at SLTC Research University, backed by foundational software development training through my NVQ Level 4 certification from VTA Padukka.',
    'My practical engineering background spans road-hazard spatial platforms like Route Rescue LK, institutional learning platforms developed during my on-the-job training at Mahapola Port & Maritime Academy, desktop database systems in Java/MySQL, and native Android mobile apps.',
    'As an active IEEE student member, I prioritize clean architectural patterns, automated deployment pipelines, and practical problem-solving that scales reliably.',
    "I enjoy building complete systems, front end and back end. I'm now learning Docker and growing towards cloud engineering."
  ],
  stats: [
    { label: 'Degree Track', value: 'BSc Cloud Computing' },
    { label: 'Technical Grounding', value: 'NVQ Level 4' },
    { label: 'Key Projects', value: '4 Live & Active' },
    { label: 'Availability', value: 'Open for Internships' }
  ]
};

export const socialLinks = {
  github: 'https://github.com/shakir-mhd',
  linkedin: 'https://www.linkedin.com/in/shakir-mohomed-9912ab27b/',
  instagram: 'https://www.instagram.com/_shakir_skr_/',
  email: 'shakirmohomed8685@gmail.com',
  cal: 'mailto:shakirmohomed8685@gmail.com?subject=Meeting%20Request%20-%20Mohomed%20Shakir'
};

export const partnerLogos = [
  { name: 'Docker (learning)', tag: 'Containerization' },
  { name: 'React', tag: 'Frontend Library' },
  { name: 'TypeScript', tag: 'Type-Safe Code' },
  { name: 'Node.js', tag: 'Backend Runtime' },
  { name: 'MySQL', tag: 'Relational DB' },
  { name: 'Linux (basics)', tag: 'System OS' },
  { name: 'Vercel', tag: 'Edge Deployment' },
  { name: 'Git & GitHub', tag: 'Version Control' }
];

export const editorialQuote = {
  quote: "Shakir's engineering mindset is structured and detail-driven. He prioritizes architectural clarity and reliable fundamentals before writing code, ensuring every component has a purpose.",
  author: 'Academic & Project Review',
  role: 'Software Engineering Evaluation',
  organization: 'SLTC Research University'
};

export const cyclingWords = ['create', 'deploy', 'engineer', 'scale', 'build'];

export const sectionMeta: Record<SectionId, { card: string; meta: string; palette: Palette }> = {
  hero: { card: 'OVERVIEW', meta: 'Systems & Engineering Overview', palette: { from: '#140308', via: '#590a1c', to: '#07070a', accent: '#ea0044' } },
  services: { card: 'DISCIPLINES', meta: 'Cloud & Full-Stack Stack', palette: { from: '#02131d', via: '#063f5c', to: '#07070a', accent: '#00f0ff' } },
  originals: { card: 'PROJECTS', meta: '4 Selected Projects', palette: { from: '#1a060d', via: '#730d25', to: '#07070a', accent: '#ea0044' } },
  journey: { card: 'EXPERIENCE', meta: 'Milestones & Education', palette: { from: '#120220', via: '#46087a', to: '#07070a', accent: '#b98bff' } },
  skills: { card: 'TECH STACK', meta: 'Technology Universe & Evidence', palette: { from: '#021810', via: '#095738', to: '#07070a', accent: '#10b981' } },
  screenplay: { card: 'RESUME', meta: 'Curriculum Vitae & Credentials', palette: { from: '#1c1202', via: '#694107', to: '#07070a', accent: '#ffb547' } },
  faqs: { card: 'INTEL & FAQS', meta: 'Direct Answers to Inquiries', palette: { from: '#140e1c', via: '#3e245c', to: '#07070a', accent: '#d946ef' } },
  contact: { card: 'CONNECT', meta: 'Let’s Build Together', palette: { from: '#140308', via: '#590a1c', to: '#07070a', accent: '#ea0044' } },
};

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  poster: string;
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  demo?: string;
  statusBadge: string;
  palette: Palette;
}

export const featuredProjects: Project[] = [
  {
    id: 'mahapola-lms',
    title: 'Mahapola LMS',
    year: '2026',
    genre: 'Institutional Web App • PHP • MySQL',
    logline: 'Learning management system in development during on-the-job training at Mahapola Port & Maritime Academy, organizing course materials and student records.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'HTML5 / CSS3', 'Institutional OJT'],
    poster: '/assets/projects/mahapola-lms-poster.png',
    build: [
      'Designing course material delivery and student access for maritime trainees.',
      'Designing MySQL database schemas with role-based access for students, lecturers and administrators.',
      'Building responsive dashboards for staff and administrators.'
    ],
    features: [
      'Digital course material distribution & curriculum management',
      'Course access for registered students',
      'Role-based access permissions (Students, Lecturers, Admins)',
      'MySQL database for courses, users and materials'
    ],
    metrics: [
      { value: '3', label: 'Login roles' },
      { value: 'PHP + MySQL', label: 'Core stack' },
      { value: 'OJT', label: 'Maritime Academy' },
      { value: '2026', label: 'In development' }
    ],
    statusBadge: 'In Development (OJT)',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' }
  },
  {
    id: 'route-rescue-lk',
    title: 'Route Rescue LK',
    year: '2026',
    genre: 'Full-Stack Web • Spatial Mapping • Geolocation',
    logline: 'Emergency road hazard & motorist assistance web platform connecting drivers across Sri Lanka with live hazard alerts, roadside mechanics, and route visualization. I built the complete system, both front end and back end.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Leaflet / Maps', 'Vercel'],
    poster: '/assets/projects/route-rescue-poster.png?v=2',
    build: [
      'Architected live spatial reporting engine with Leaflet map markers, user geolocation radius queries, and emergency mechanic dispatch.',
      'Engineered responsive, mobile-first emergency workflows for drivers needing immediate breakdown support.',
      'Deployed on Vercel with automated CI/CD pipelines from GitHub.'
    ],
    features: [
      'Live road hazard spatial incident reporting',
      'Interactive GPS-enabled Leaflet routing & hazard markers',
      'Nearby roadside mechanic and emergency service discovery',
      'Real-time status updates with responsive mobile UX'
    ],
    metrics: [
      { value: 'Live Demo', label: 'Web Platform' },
      { value: '3', label: 'Driver, garage and admin portals' },
      { value: 'Leaflet', label: 'Interactive maps' },
      { value: 'Full-Stack', label: 'Front end and back end' }
    ],
    github: 'https://github.com/shakir-mhd/RouteRescue-LK',
    demo: 'https://route-rescue-lk.vercel.app/',
    statusBadge: 'Live Demo',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ea0044' }
  },
  {
    id: 'hotel-the-blue-moon',
    title: 'Hotel The Blue Moon',
    year: '2025',
    genre: 'Hospitality Web • HTML5, CSS3, Bootstrap 5, JavaScript',
    logline: 'Academic project — luxury beach resort web presence and reservation inquiry channels with dynamic amenity showcases and room gallery.',
    stack: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'Supabase'],
    poster: '/assets/projects/hotel-blue-moon-poster.png',
    build: [
      'Developed a room showcase and interactive guest booking inquiry system.',
      'Engineered bespoke CSS styles with fluid typography and dark editorial imagery.',
      'Optimized media assets and responsive styling for mobile and desktop screens.'
    ],
    features: [
      'Immersive room & suite photo presentations',
      'Streamlined reservation inquiry channels',
      'Location highlights & amenity showcase',
      'Mobile-first responsive layout'
    ],
    metrics: [
      { value: 'Live Demo', label: 'Hospitality Website' },
      { value: 'Responsive', label: 'Mobile and desktop' },
      { value: 'Online', label: 'Booking requests' },
      { value: 'Bootstrap 5', label: 'Custom styling' }
    ],
    github: 'https://github.com/shakir-mhd/Hotel-The-Blue-Moon-Web',
    demo: 'https://hotel-the-blue-moon-web.vercel.app/',
    statusBadge: 'Live Demo',
    palette: { from: '#02162a', via: '#09437a', to: '#040b12', accent: '#00f0ff' }
  },
  {
    id: 'hotel-app',
    title: 'Hotel Companion App',
    year: '2025',
    genre: 'Mobile Android • Java • Material Design',
    logline: 'Native Android app for browsing rooms, prices and amenities, with a room booking flow.',
    stack: ['Android SDK', 'Java', 'Material Design', 'XML Layouts', 'Mobile UX'],
    poster: '/assets/projects/hotel-app-poster.png',
    build: [
      'Engineered native Android UI with XML layouts, room catalog browsing, and a room booking flow.',
      'Organized the code into separate screens, adapters, dialogs and data models.',
      'Designed Material Design components adhering to modern Android UI conventions.'
    ],
    features: [
      'Room catalog browsing with prices and amenities',
      '3-step room booking flow on mobile',
      'Contact screen with call, email and enquiry form',
      'Native Android performance and smooth transitions'
    ],
    metrics: [
      { value: 'Android', label: 'Native Architecture' },
      { value: 'Material', label: 'Design components' },
      { value: '3-Step', label: 'Room booking flow' },
      { value: 'Clean', label: 'Java Codebase' }
    ],
    github: 'https://github.com/shakir-mhd/blue-moon-mobile-v2',
    statusBadge: 'Android App',
    palette: { from: '#160228', via: '#510c85', to: '#0a0314', accent: '#b98bff' }
  }
];

export interface ServiceStackItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'Cloud' | 'Code2' | 'Database' | 'Layers';
  description: string;
  pills: string[];
  highlight: boolean;
}

export const servicesData: ServiceStackItem[] = [
  {
    id: 'service-cloud',
    title: 'Deployment & Cloud Basics',
    subtitle: 'Web App Hosting & Cloud Foundations',
    icon: 'Cloud',
    description:
      "I deploy web apps with Vercel and GitHub, and I'm learning Docker as part of my Cloud Computing degree.",
    pills: ['Vercel', 'Git & GitHub', 'Docker (learning)'],
    highlight: false,
  },
  {
    id: 'service-web',
    title: 'Full-Stack Web Engineering',
    subtitle: 'High-Performance Modern Applications',
    icon: 'Code2',
    description:
      'Building performant, accessible web platforms using React, TypeScript, and modern styling. From interactive spatial mapping in Route Rescue LK to enterprise administrative dashboards.',
    pills: ['React & Next.js', 'TypeScript', 'Tailwind CSS', 'Leaflet Maps', 'State Management'],
    highlight: true,
  },
  {
    id: 'service-db',
    title: 'Database & Backend Design',
    subtitle: 'Relational Schemas & Robust APIs',
    icon: 'Database',
    description:
      'Architecting normalized relational database models with MySQL and PostgreSQL, writing optimized queries, and constructing secure RESTful APIs with Node.js and PHP.',
    pills: ['MySQL & PostgreSQL', 'Node.js', 'PHP Backends', 'Relational Schemas', 'API Security'],
    highlight: false,
  },
  {
    id: 'service-systems',
    title: 'Systems Integration & Mobile',
    subtitle: 'Cross-Platform Software Solutions',
    icon: 'Layers',
    description:
      'Building a PHP learning management system, Java desktop software, and native Android apps. Bridging desktop database software with client-facing mobile apps.',
    pills: ['Android SDK (Java)', 'Desktop Java & JDBC', 'Institutional LMS', 'Role-Based Access'],
    highlight: true,
  },
];

export const toolsList = [
  'Docker (learning)', 'React', 'TypeScript', 'Node.js', 'MySQL', 'Linux (basics)', 'Vercel', 'PHP', 'Git'
];

export interface JourneySeason {
  season: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  status: string;
  description: string;
  episodes: string[];
}

export const journeySeasons: JourneySeason[] = [
  {
    season: 'MILESTONE 01',
    period: '2025 – 2026',
    title: 'NVQ Level 4 in Software Development',
    organization: 'Vocational Training Authority (VTA)',
    location: 'Padukka, Sri Lanka',
    status: 'Completed Certification',
    description:
      'Completed rigorous national vocational grounding in core programming fundamentals, object-oriented principles with Java, relational database modeling with MySQL, and desktop application development.',
    episodes: [
      'Object-Oriented Programming & Principles in Java',
      'Relational Database Modeling with MySQL & JDBC',
      'Capstone Desktop Booking & Billing System'
    ]
  },
  {
    season: 'MILESTONE 02',
    period: '2024 – Present',
    title: 'BSc (Hons) in Cloud Computing',
    organization: 'SLTC Research University',
    location: 'Padukka, Sri Lanka',
    status: 'In Progress (Degree Track)',
    description:
      'Studying distributed systems, virtual networks, cloud infrastructure, and containers, alongside IEEE student membership.',
    episodes: [
      'Distributed Cloud Infrastructure & Virtual Networks',
      'Cloud Services, Containers & Deployment',
      'IEEE Technical Leadership & Collaborative Projects'
    ]
  },
  {
    season: 'MILESTONE 03',
    period: '2026 – Present',
    title: 'On-The-Job Training & Maritime LMS',
    organization: 'Mahapola Port & Maritime Academy',
    location: 'Colombo, Sri Lanka',
    status: 'Active Field Experience',
    description:
      'Designing and developing a learning management system for Mahapola Port & Maritime Academy during my on-the-job training. The system is still in development.',
    episodes: [
      'Maritime LMS Architecture & Database Schema Design',
      'Course Materials & Student Access',
      'Institutional Security & Role-Based Access Control (RBAC)'
    ]
  }
];

export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: { name: string; mono: string; note?: string }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Cloud & Deployment',
    subtitle: 'Hosting, version control and containers',
    skills: [
      { name: 'Docker (learning)', mono: 'DKR' },
      { name: 'Linux (basics)', mono: 'LNX' },
      { name: 'Vercel CI/CD', mono: 'VCL' },
      { name: 'Git & GitHub', mono: 'GIT', note: 'Primary' }
    ]
  },
  {
    title: 'Full-Stack & Languages',
    subtitle: 'Modern web architectures and UI libraries',
    skills: [
      { name: 'React', mono: 'RCT', note: 'Primary' },
      { name: 'TypeScript', mono: 'TS' },
      { name: 'Node.js', mono: 'ND' },
      { name: 'PHP', mono: 'PHP' },
      { name: 'Tailwind CSS', mono: 'CSS' },
      { name: 'Leaflet Maps', mono: 'MAP' }
    ]
  },
  {
    title: 'Databases & Mobile',
    subtitle: 'Relational data stores & native Android',
    skills: [
      { name: 'MySQL', mono: 'SQL', note: 'Primary' },
      { name: 'PostgreSQL', mono: 'PG' },
      { name: 'Java Desktop', mono: 'JV' },
      { name: 'Android SDK', mono: 'AND' },
      { name: 'JDBC', mono: 'DBC' }
    ]
  }
];

export const skillEvidence: Record<string, string> = {
  'Docker (learning)': 'Learning Docker containers as part of my Cloud Computing degree',
  'Linux (basics)': 'Basic server setup, shell usage, and system management',
  'Vercel CI/CD': 'Deployments for Route Rescue LK and Hotel The Blue Moon',
  'Git & GitHub': 'Version control and project repositories across web and mobile apps',
  'React': 'Core front-end framework for Route Rescue LK and web applications',
  'TypeScript': 'Strict type-safe platform architecture for Route Rescue LK',
  'Node.js': 'Next.js API routes in Route Rescue LK',
  'PostgreSQL': 'Supabase databases for Route Rescue LK and Hotel The Blue Moon',
  'PHP': 'Core backend logic and controllers for Mahapola Maritime LMS',
  'MySQL': 'Database modeling for Mahapola LMS and Java Hotel Desktop System',
  'Leaflet Maps': 'Spatial road hazard mapping and emergency driver geolocation',
  'Android SDK': 'Hotel Companion mobile application with Material Design',
  'Java Desktop': 'Hotel Booking and billing system built with Swing & JDBC'
};

export const introSlides = [
  {
    kicker: 'OVERVIEW 01 • INTRODUCTION',
    title: 'MOHOMED SHAKIR',
    sub: 'Full-Stack Developer | Cloud Computing Student',
    stat: 'SLTC • VTA NVQ 4',
    body: 'Reading BSc (Hons) in Cloud Computing at SLTC Research University. Bridging modern front-end experiences with reliable back-end systems.',
  },
  {
    kicker: 'PROJECT 02 • LIVE DEMO',
    title: 'ROUTE RESCUE LK',
    sub: 'Emergency Road Hazard & Motorist Assistance',
    stat: 'Live Demo',
    body: 'Group project where I built the complete system, both front end and back end — connecting motorists across Sri Lanka with hazard alerts and emergency roadside support.',
  },
  {
    kicker: 'PROJECT 03 • ACADEMIC OJT',
    title: 'MAHAPOLA LMS',
    sub: 'Maritime Academy Learning Management System',
    stat: 'Institutional Field OJT',
    body: 'Learning management system in development during on-the-job training at Mahapola Port & Maritime Academy for course materials and student records.',
  },
  {
    kicker: 'CONNECT 04 • COLLABORATION',
    title: 'LET’S BUILD',
    sub: 'Available for Opportunities',
    stat: 'Open for Internships',
    body: 'Seeking software engineering and cloud infrastructure internships, collaborative freelance projects, and technical roles. Let’s create something extraordinary.',
  },
];

export const faqsData = [
  {
    q: 'How do we get started?',
    a: 'We start with a quick discussion where you share your idea, project goals, and what you need. From there, I suggest the right full-stack approach and next steps.'
  },
  {
    q: 'What is your primary area of technical specialization?',
    a: 'My core focus is Full-Stack Web Development alongside my Cloud Computing studies. I work with Linux (basics) and Docker (learning) while building web applications in React, TypeScript, Node.js, and PHP.'
  },
  {
    q: 'Can you work across both frontend and backend systems?',
    a: 'Yes! My experience spans modern front-end engineering with React and TypeScript, backend development with Next.js API routes, Supabase and PHP, relational database modeling in MySQL, and automated CI/CD deployments on Vercel.'
  },
  {
    q: 'How long does a typical project take to complete?',
    a: 'Timelines vary by scope. Small to medium web applications or cloud setups typically take 1 to 3 weeks, while comprehensive enterprise architectures take 4 to 8 weeks with milestone reviews.'
  },
  {
    q: 'What kind of roles and contract work are you currently seeking?',
    a: 'I am open to software engineering internships, cloud infrastructure / DevOps contracts, and independent full-stack consulting projects where I can build reliable, scalable software.'
  },
  {
    q: 'Do you provide ongoing maintenance and deployment support?',
    a: 'Yes. Every project includes architectural documentation, CI/CD pipeline automation, and handover support to ensure your cloud environments run reliably in production.'
  }
];
