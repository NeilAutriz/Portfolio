/**
 * All portfolio content lives here. Edit this file to update the site (and the chat assistant).
 * Source of truth: Mark Neil Autriz's résumé (AI Product Builder & Full-Stack Engineer).
 */

export const profile = {
  name: 'Mark Neil Autriz',
  role: 'AI Product Builder & Full-Stack Engineer',
  location: 'Manila, Philippines',
  timezone: 'Asia/Manila',
  email: 'mngautriz@gmail.com',
  github: 'https://github.com/NeilAutriz',
  website: 'https://mnautriz.vercel.app',
  resume: '/Mark_Neil_Autriz_Resume.pdf',
  summary:
    'AI product builder and full-stack engineer who turns rough business requirements into working internal tools, fast, using Claude and other AI tools daily. Built AI Brain, an assistant that gives a real estate team cited business insights, advice, and projections from their own records, and AI agents that flag construction-site problems. Owns tools from idea to launch, working independently with remote teams.',
};

/** Shown in the hero badge. */
export const latestRole = { label: 'Latest', role: 'IT Manager Lead', company: 'Procter & Gamble' };

export type Stat = { value: number; prefix?: string; suffix?: string; decimals?: number; label: string };

export const heroStats: Stat[] = [
  { value: 6, suffix: '+', label: 'Years shipping software' },
  { value: 26, label: 'Developers led at P&G' },
  { value: 35, suffix: '+', label: 'Countries covered at P&G' },
  { value: 9852, label: 'Volunteers on KalingaLink' },
];

export const heroRotatingWords = ['AI agents', 'RAG assistants', 'internal tools', 'automations', 'full-stack apps'];

export const heroRoles = ['AI Engineer', 'IT Manager', 'Software Engineer', 'Full-Stack Developer'];

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  logo?: string;
  monogram: string;
  accent: string; // tailwind gradient classes for the monogram tile
  highlight?: { value: string; label: string };
  bullets: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    company: 'Procter & Gamble',
    role: 'IT Manager Lead / Software Engineer Lead',
    location: 'Taguig, Philippines',
    period: 'August 2024 – November 2026',
    logo: '/images/companyLogo/pg_logo.webp',
    monogram: 'PG',
    accent: 'from-sky-400 to-blue-600',
    highlight: { value: '~110', label: 'plants in 35+ countries' },
    bullets: [
      'Led design and development of plant policies, rules, and paycodes within Workforce Management across P&G’s global operations, spanning ~110 manufacturing plants in 35+ countries and 200+ distribution centers, translating business rules into reliable time and pay processing for thousands of employees.',
      'Directed a team of 26 developers building a loyalty microservice for P&G’s SK-II brand in Node.js and Express.js, cutting reward processing time by 45% and increasing repeat consumer engagement by 30%.',
    ],
    tags: ['Workforce Management', 'Node.js', 'Express.js', 'Microservices', 'Team Lead'],
  },
  {
    company: 'Homebuyers Bundle',
    role: 'AI Engineer Lead',
    location: 'Maryland, USA',
    period: 'August 2022 – July 2024',
    monogram: 'HB',
    accent: 'from-emerald-400 to-teal-600',
    highlight: { value: 'MD + DC', label: 'real estate markets' },
    bullets: [
      'Led AI engineering for a Maryland and Washington, DC real estate company, building AI agents that automate identifying problems at construction sites and generate business insights, projections, and recommendations to improve buying, lending, and rehab decisions.',
    ],
    tags: ['AI Agents', 'LLMs', 'Business Insights', 'Real Estate'],
  },
  {
    company: 'Ethos Bytes Pty Ltd',
    role: 'Software Engineer',
    location: 'Sydney, Australia',
    period: 'May 2021 – July 2022',
    logo: '/images/companyLogo/ethos_bytes_logo.png',
    monogram: 'EB',
    accent: 'from-amber-400 to-orange-600',
    highlight: { value: '~67%', label: 'throughput gain' },
    bullets: [
      'Directed a team of 16 building AI-driven applications, developing pattern-matching algorithms and an automated task scheduling and prioritization pipeline in Django that improved workflow throughput by approximately 67%.',
    ],
    tags: ['Django', 'AI Applications', 'Pattern Matching', 'Team Lead'],
  },
  {
    company: 'SentinelOne',
    role: 'Software Developer',
    location: 'Newtown, Australia',
    period: 'February 2020 – April 2021',
    monogram: 'S1',
    accent: 'from-violet-400 to-fuchsia-600',
    highlight: { value: '10,000+', label: 'credentials processed' },
    bullets: [
      'Spearheaded full-stack development of a tamper-proof document issuance and credential management system with secure authentication, digital wallet integration, and blockchain-based verification, processing 10,000+ credentials and reducing manual verification time by roughly 70%.',
    ],
    tags: ['Full-Stack', 'Authentication', 'Digital Wallets', 'Blockchain'],
  },
];

export const impactStats: (Stat & { detail: string; source: string })[] = [
  { prefix: '~', value: 110, label: 'Manufacturing plants', detail: 'Workforce Management rules', source: 'P&G' },
  { value: 45, suffix: '%', label: 'Faster reward processing', detail: 'SK-II loyalty microservice', source: 'P&G' },
  { value: 1168, label: 'Deals reconciled', detail: 'Automated profit reconciliation', source: 'AI Brain' },
  { prefix: '15–', value: 25, suffix: '%', label: 'Team labor efficiency', detail: 'Zapier + n8n AI workflows', source: 'AI Brain' },
  { value: 72, suffix: '%', label: 'Budgeting efficiency', detail: 'AI cost optimisation', source: 'Punch List' },
  { prefix: '39–', value: 43, suffix: '%', label: 'Lower project costs', detail: 'Construction & operations', source: 'Punch List' },
  { value: 74.2, decimals: 1, suffix: '%', label: 'Faster volunteer response', detail: 'Gemini coordinator chatbot', source: 'KalingaLink' },
  { prefix: '~', value: 67, suffix: '%', label: 'Workflow throughput', detail: 'Django scheduling pipeline', source: 'Ethos Bytes' },
];

export type Project = {
  id: 'ai-brain' | 'punch-list' | 'kalinga-link' | 'iskolarship';
  name: string;
  tagline: string;
  url: string;
  domain: string;
  category: string;
  description: string;
  highlights: { title: string; text: string }[];
  stack: string[];
  stats: Stat[];
};

export const projects: Project[] = [
  {
    id: 'ai-brain',
    name: 'DBC AI Brain',
    tagline: 'Cited business insights from a real estate team’s own records',
    url: 'https://aidbchomebuyers.space',
    domain: 'aidbchomebuyers.space',
    category: 'Internal AI assistant · Real estate',
    description:
      'An internal AI assistant that delivers business insights, advice and projections over the team’s properties, rehab budgets, lender and MLS records and foreclosure auctions, citing the source document behind every figure.',
    highlights: [
      { title: 'Cited answers', text: 'Every figure links back to the source document it came from.' },
      { title: 'Hybrid retrieval + routing', text: 'Vector and full-text search, with multi-LLM routing across Gemini, Claude and Ollama.' },
      { title: 'Secure by design', text: 'Role-based row-level security and automated profit reconciliation across 1,168 deals.' },
      { title: 'Workflow automation', text: 'Connected to Zapier and n8n: summarizes meetings, generates recurring deal and budget reports, routes daily requests. 15–25% more labor efficiency.' },
    ],
    stack: ['Claude', 'Gemini', 'Ollama', 'Vector search', 'Zapier', 'n8n', 'Row-level security'],
    stats: [
      { value: 255, label: 'properties' },
      { value: 3374, label: 'rehab budget lines' },
      { value: 6900, suffix: '+', label: 'foreclosure auctions' },
      { value: 1168, label: 'deals reconciled' },
    ],
  },
  {
    id: 'punch-list',
    name: 'AI Punch List',
    tagline: 'Computer vision that walks the site for you',
    url: 'https://dbc-punch-list.vercel.app',
    domain: 'dbc-punch-list.vercel.app',
    category: 'Computer vision · Construction',
    description:
      'An AI system that extracts frames from 1,985 walkthrough videos and runs custom computer vision models to flag house defects, site hazards and low-quality materials, then uses AI to optimize material costs and budgeting.',
    highlights: [
      { title: 'House defects', text: 'Wall cracks, water damage and more, flagged frame by frame.' },
      { title: 'Site hazards', text: 'Missing PPE and exposed wiring caught before they become incidents.' },
      { title: 'Material quality', text: 'Warped lumber and corroded fixtures identified automatically.' },
      { title: 'Cost optimisation', text: '72% better budgeting efficiency and 39–43% lower total project costs.' },
    ],
    stack: ['Computer vision', 'Video frame extraction', 'Custom CV models', 'AI cost optimisation'],
    stats: [
      { value: 1985, label: 'walkthrough videos' },
      { value: 72, suffix: '%', label: 'budgeting efficiency' },
      { prefix: '39–', value: 43, suffix: '%', label: 'lower project costs' },
    ],
  },
  {
    id: 'kalinga-link',
    name: 'KalingaLink',
    tagline: '“Tunay na Malasakit”: true compassion, delivered efficiently',
    url: 'https://kalinga-link.vercel.app',
    domain: 'kalinga-link.vercel.app',
    category: 'Community platform · AI chatbot',
    description:
      'A volunteer and resource platform for Sitio Villegas, an upland community in Los Baños. It unifies scattered logistics for monthly feeding, health monitoring and education programs into one system for 9,852 volunteers.',
    highlights: [
      { title: '24/7 digital coordinator', text: 'A Gemini API chatbot onboards volunteers on trek routes, weather and cultural protocols.' },
      { title: 'Donor-ready reports', text: 'Auto-summarizes visit notes into impact reports for donors.' },
      { title: 'Real-time translation', text: 'Translates on the fly, speeding up processing and volunteer response times by 74.2%.' },
      { title: 'Role-based access', text: 'Secured end to end with role-based access control.' },
    ],
    stack: ['Gemini API', 'AI chatbot', 'RBAC', 'Real-time translation'],
    stats: [
      { value: 9852, label: 'volunteers' },
      { value: 74.2, decimals: 1, suffix: '%', label: 'faster response times' },
    ],
  },
  {
    id: 'iskolarship',
    name: 'ISKOlarship',
    tagline: 'Predictive scholarship matching for UPLB',
    url: 'https://iskolarship.space',
    domain: 'iskolarship.space',
    category: 'ML platform · Education',
    description:
      'A scholarship management system for the University of the Philippines Los Baños. Rule-based filters handle basic eligibility; a Logistic Regression engine then predicts each student’s probability of matching a grant.',
    highlights: [
      { title: 'Predictive matching', text: 'A binary classifier ranks students by their likelihood of meeting each scholarship’s nuanced criteria.' },
      { title: 'Sigmoid scoring', text: 'Academic trends and socioeconomic factors become a clear match probability between 0 and 1.' },
      { title: 'Administrative efficiency', text: 'High-probability candidates surface instantly, cutting manual screening for the Office of Scholarships and Grants.' },
      { title: 'Data-driven equity', text: 'Aid is prioritised for the most qualified, deserving students based on historical success patterns.' },
    ],
    stack: ['Python', 'scikit-learn', 'Logistic Regression', 'React', 'Node.js'],
    stats: [
      { value: 94, suffix: '%', label: 'accuracy' },
      { value: 92, suffix: '%', label: 'precision' },
      { value: 91, suffix: '%', label: 'recall' },
    ],
  },
];

export const iskolarshipModels = ['Logistic Regression', 'Random Forest', 'SVM', 'Multilayer Perceptron'];

export const skills = {
  ai: {
    title: 'AI & Automation',
    daily: ['Claude', 'Gemini', 'OpenAI', 'Ollama'],
    items: ['AI agents', 'Prompt engineering', 'LLM integration', 'RAG', 'Vector search', 'Chatbots', 'NLP', 'Computer vision'],
    automation: ['n8n', 'Zapier', 'Make'],
  },
  building: {
    title: 'Full-Stack, Data & Cloud',
    groups: [
      { label: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java', 'HTML/CSS'] },
      { label: 'Frameworks', items: ['React', 'Next.js', 'Node.js', 'Express.js', 'Django', 'Flutter', 'REST APIs'] },
      { label: 'Data', items: ['PostgreSQL', 'Supabase', 'MongoDB', 'MariaDB', 'Data analytics'] },
      { label: 'Cloud & DevOps', items: ['AWS', 'Vercel', 'Docker', 'Git', 'CI/CD', 'Automated testing'] },
    ],
  },
  leadership: {
    title: 'Enterprise & Leadership',
    items: ['Workforce Management', 'Team leadership', 'Agile/Scrum', 'Stakeholder communication', 'Remote collaboration'],
  },
};

export const certifications = [
  { issuer: 'Meta', title: 'Introduction to Software Engineering', logo: '/images/education/meta_logo.png' },
  { issuer: 'Meta', title: 'Introduction to Front-end and Back-end Development', logo: '/images/education/meta_logo.png' },
  { issuer: 'IBM', title: 'Full Stack Software Developer', logo: '/images/education/ibm_logo.png' },
  { issuer: 'IBM', title: 'Introduction to Artificial Intelligence', logo: '/images/education/ibm_logo.png' },
];

export const education = {
  school: 'University of the Philippines',
  degree: 'Bachelor of Science in Computer Science',
  honors: 'Summa Cum Laude',
  period: '2022 – 2026',
};

export const workedWith = [
  'Procter & Gamble',
  'SK-II',
  'Homebuyers Bundle',
  'Ethos Bytes',
  'SentinelOne',
  'University of the Philippines',
];

export const timezones = [
  { city: 'Maryland', zone: 'America/New_York', flag: '🇺🇸' },
  { city: 'Sydney', zone: 'Australia/Sydney', flag: '🇦🇺' },
  { city: 'Manila', zone: 'Asia/Manila', flag: '🇵🇭' },
];

// Kept from the previous version of the site (not part of the résumé).
export const testimonials = [
  {
    name: 'Katherine Johnson',
    position: 'Senior Frontend Developer',
    company: 'The Big Retreat Festival',
    image: '/images/clients/avatar1.jpeg',
    quote:
      'Mark delivered an exceptional scheduling tool for our festival. The interface was smooth, filters worked flawlessly, and the printable view was a game changer for attendees.',
  },
  {
    name: 'Benjamin Smith',
    position: 'Tech Lead',
    company: 'Manna Bitcoin Wallet',
    image: '/images/clients/avatar2.jpg',
    quote:
      'Mark provided excellent work. He was very fast and knowledgeable. He responded very quickly and was always available. I would definitely hire him again.',
  },
  {
    name: 'Nicole D.',
    position: 'Project Manager',
    company: 'Apex Forge',
    image: '/images/clients/avatar3.jpeg',
    quote:
      'Not only listened well, but followed instructions incredibly well, implementing changes rapidly and overcoming any obstacle in his way.',
  },
  {
    name: 'Elena Morgan',
    position: 'Product Owner',
    company: 'Jennera Beauty Clinic',
    image: '/images/clients/avatar4.jpg',
    quote:
      'Mark transformed our outdated website into a stunning, modern platform that truly reflects our brand. The clean design and fast loading exceeded our expectations.',
  },
  {
    name: 'Muhammad Mobeen',
    position: 'Senior Developer',
    company: 'The Muscle MOB',
    image: '/images/clients/avatar5.jpg',
    quote:
      'He brought my vision to life with a powerful, professional website that perfectly captures our mission. Everything runs smoothly and looks amazing.',
  },
  {
    name: 'Stuart Thompson',
    position: 'UI/UX Designer',
    company: 'SOK Academy',
    image: '/images/clients/avatar6.avif',
    quote:
      'He turned our vision into a powerful, high-performance training platform. From flawless animations to the dashboards, every detail was executed with precision.',
  },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
