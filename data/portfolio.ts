export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  highlights: string[]
  stack: string[]
  image: string
  imageWidth: number
  imageHeight: number
  imageAlt: string
  imageSurface: 'dark' | 'light'
  imageFit?: 'cover' | 'contain'
  displayUrl?: string
  demoUrl?: string
  repoUrl?: string
  featured?: boolean
}

export interface StackCategory {
  label: string
  items: string[]
}

export const SITE = {
  name: 'Thesigan Yogarasa',
  shortName: 'Theju',
  wordmark: 'THEJU.',
  url: 'https://www.theju.dev',
  role: 'Full-Stack Developer',
  eyebrow: 'THESIGAN YOGARASA · FULL-STACK DEVELOPER',
  location: 'Sri Lanka (UTC+5:30)',
  availability: 'Open to job opportunities',
  email: 'thesigany@gmail.com',
  github: 'https://github.com/theju-bot',
  linkedin: 'https://www.linkedin.com/in/thesigan-yogarasa-75aba9378/',
  description:
    'Full-stack developer building modern web applications, scalable backend systems, and AI-powered products with Next.js, React, TypeScript, Node.js, and MongoDB.',
} as const

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
] as const

export const HERO_META = [
  { label: 'Based in', value: 'Sri Lanka (UTC+5:30)' },
  { label: 'Focus', value: 'Full-Stack Web & AI Integration' },
  { label: 'Availability', value: 'Open to job opportunities' },
] as const

export const PROJECTS: Project[] = [
  {
    id: 'metro-food-city',
    title: 'Metro Food City',
    subtitle: 'Supermarket Catalogue & Admin Platform',
    description:
      'A full-stack supermarket catalogue platform for browsing groceries, household essentials, and offers, paired with an administrative dashboard and automated POS synchronization architecture.',
    highlights: [
      'Admin dashboard covering products, categories, brands, offers, and store settings',
      'POS synchronization architecture bridging Firebase to MongoDB Atlas',
      'Authenticated management workflows with Cloudinary media handling',
    ],
    stack: [
      'Next.js App Router',
      'TypeScript',
      'MongoDB Atlas',
      'Cloudinary',
      'Firebase Sync',
      'Authentication',
    ],
    image: '/projects/metro-food-city.webp',
    imageWidth: 1897,
    imageHeight: 1091,
    imageAlt:
      'Metro Food City storefront homepage showing search bar, category navigation, announcement banner, and product listings',
    imageSurface: 'dark',
    imageFit: 'cover',
    displayUrl: 'metrofoodcity.theju.dev',
    demoUrl: 'https://metrofoodcity.theju.dev/',
    featured: true,
  },
  {
    id: 'ai-job-tracker',
    title: 'AI Job Tracker',
    subtitle: 'Kanban Application Manager with AI Workflows',
    description:
      'Drag-and-drop Kanban board for managing job applications with Google OAuth, JWT cookies, and six integrated AI tools including cover letters, job fit analysis, cold emails, follow-ups, interview prep, and rejection analysis.',
    highlights: [
      'Bring-your-own-key (BYOK) architecture with encrypted API key storage',
      'Google OAuth authentication with HTTP-only JWT session cookies',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'dnd-kit', 'OAuth / JWT', 'LLM APIs'],
    image: '/projects/ai-job-tracker.webp',
    imageWidth: 480,
    imageHeight: 258,
    imageAlt:
      'AI Job Tracker Kanban board displaying Saved, Applying, Applied, Interview, and Offer columns',
    imageSurface: 'dark',
    imageFit: 'cover',
    displayUrl: 'ai-job-tracker-lemon.vercel.app',
    demoUrl: 'https://ai-job-tracker-lemon.vercel.app',
    repoUrl: 'https://github.com/theju-bot/Projects/tree/main/ai-job-tracker',
  },
  {
    id: 'noteflow',
    title: 'Noteflow',
    subtitle: 'Real-Time Collaborative Notes',
    description:
      'Collaborative note-taking application where multiple users edit the same document simultaneously with live cursors, instant synchronization, and shared document management.',
    highlights: [
      'Conflict-free collaborative editing powered by Yjs CRDT synchronization',
      'Real-time presence and live cursors over Socket.io',
    ],
    stack: ['React', 'Node.js', 'Socket.io', 'Yjs', 'Authentication'],
    image: '/projects/noteflow.webp',
    imageWidth: 1238,
    imageHeight: 695,
    imageAlt:
      'Noteflow documents dashboard listing All, Owned, and Shared note tabs with a New Document action',
    imageSurface: 'dark',
    imageFit: 'cover',
    displayUrl: 'noteflow.theju.dev',
    demoUrl: 'https://noteflow.theju.dev',
    repoUrl:
      'https://github.com/theju-bot/Projects/tree/main/real-time-collaborative-notes',
  },
  {
    id: 'website-analytics',
    title: 'Website Analytics Tool',
    subtitle: 'Self-Hosted Web Analytics Platform',
    description:
      'Lightweight analytics platform driven by an embeddable tracking script and a reporting dashboard covering page views, sessions, bounce rate, top referrers, browser, and country breakdowns.',
    highlights: [
      'MongoDB aggregation pipelines power all dashboard metrics and breakdowns',
      'Multi-site management with one-click tracking script generation',
    ],
    stack: ['Next.js', 'Node.js', 'MongoDB Pipelines', 'Tracking Script'],
    image: '/projects/website-tracker.webp',
    imageWidth: 593,
    imageHeight: 239,
    imageAlt:
      'Website Analytics Tool dashboard listing tracked sites with Get Script and Delete actions',
    imageSurface: 'light',
    imageFit: 'contain',
    displayUrl: 'web-anlytcs-tool.vercel.app',
    demoUrl: 'https://web-anlytcs-tool.vercel.app',
    repoUrl:
      'https://github.com/theju-bot/Projects/tree/main/website-analytics-tool',
  },
  {
    id: 'roadmap-projects',
    title: 'Roadmap.sh Projects',
    subtitle: '33+ Frontend & Backend Engineering Exercises',
    description:
      'An ongoing repository of 33+ hands-on exercises progressing from semantic HTML and CSS layouts to full-stack React and Node.js applications, backed by over 100 commits.',
    highlights: [
      'Covers responsive layouts, DOM tooling, REST APIs, and full-stack apps',
      'Consistent commit history documenting practical engineering fundamentals',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'EJS'],
    image: '/projects/roadmap.webp',
    imageWidth: 1920,
    imageHeight: 1080,
    imageAlt:
      'GitHub repository page for theju-bot/roadmap.sh-projects showing frontend and backend folders and README',
    imageSurface: 'dark',
    imageFit: 'cover',
    displayUrl: 'github.com/theju-bot',
    repoUrl: 'https://github.com/theju-bot',
  },
]

export const STACK_CATEGORIES: StackCategory[] = [
  {
    label: 'Frontend',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Redux Toolkit',
      'TanStack Query',
      'shadcn/ui',
      'React Hook Form',
      'Zod',
      'Recharts',
      'dnd-kit',
    ],
  },
  {
    label: 'Backend & Real-Time',
    items: [
      'Node.js',
      'Express.js',
      'Flask',
      'REST APIs',
      'MongoDB',
      'MongoDB Atlas',
      'Authentication',
      'JWT',
      'Better Auth',
      'Socket.io',
      'Yjs',
    ],
  },
  {
    label: 'AI & Machine Learning',
    items: [
      'Python',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'scikit-learn',
      'PyTorch',
      'LangChain',
      'LLM APIs',
      'BYOK Encryption',
    ],
  },
  {
    label: 'Tools & Infrastructure',
    items: [
      'Git',
      'GitHub',
      'Vercel',
      'DigitalOcean',
      'Nginx',
      'PM2',
      'Cloudinary',
      'Firebase Sync',
      'Arch Linux',
      'Postman',
      'VS Code',
    ],
  },
]
