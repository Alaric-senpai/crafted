export const TECH_STACK_OPTIONS = [
  // Frontend
  'React',
  'Next.js',
  'Vue.js',
  'Angular',
  'Svelte',
  'TypeScript',
  'JavaScript',
  'HTML',
  'CSS',
  'Tailwind CSS',
  'Sass',
  'Material-UI',
  'Chakra UI',
  'Ant Design',
  'Bootstrap',
  
  // Backend
  'Node.js',
  'Express.js',
  'Nest.js',
  'Python',
  'Django',
  'Flask',
  'FastAPI',
  'Java',
  'Spring Boot',
  'C#',
  '.NET',
  'Go',
  'Rust',
  'PHP',
  'Laravel',
  'Ruby',
  'Ruby on Rails',
  
  // Databases
  'PostgreSQL',
  'MySQL',
  'MongoDB',
  'Redis',
  'SQLite',
  'Supabase',
  'Firebase',
  'Appwrite',
  'PlanetScale',
  
  // Cloud & DevOps
  'AWS',
  'Google Cloud',
  'Azure',
  'Vercel',
  'Netlify',
  'Heroku',
  'Docker',
  'Kubernetes',
  'GitHub Actions',
  'GitLab CI',
  
  // Mobile
  'React Native',
  'Flutter',
  'Swift',
  'Kotlin',
  'Expo',
  
  // Tools
  'Git',
  'Figma',
  'Adobe XD',
  'Photoshop',
  'Illustrator',
  'Blender',
  'Unity',
  'Unreal Engine',
] as const

export const PROJECT_TAGS = [
  'Web App',
  'Mobile App',
  'Desktop App',
  'API',
  'Library',
  'Tool',
  'Game',
  'AI/ML',
  'Blockchain',
  'E-commerce',
  'SaaS',
  'Portfolio',
  'Blog',
  'Dashboard',
  'Landing Page',
  'Full Stack',
  'Frontend',
  'Backend',
  'UI/UX',
  'Design',
  'Open Source',
  'Personal',
  'Commercial',
  'MVP',
  'Prototype',
] as const

export const SKILL_CATEGORIES = {
  'Frontend': ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Angular', 'Svelte'],
  'Backend': ['Node.js', 'Python', 'Java', 'C#', 'Go', 'Rust', 'PHP', 'Ruby'],
  'Database': ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite'],
  'Cloud': ['AWS', 'Google Cloud', 'Azure', 'Vercel', 'Netlify'],
  'Mobile': ['React Native', 'Flutter', 'Swift', 'Kotlin'],
  'Design': ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator'],
  'DevOps': ['Docker', 'Kubernetes', 'GitHub Actions', 'GitLab CI'],
} as const

export const ROUTES = {
  HOME: '/',
  DISCOVER: '/discover',
  MARKETPLACE: '/marketplace',
  AUTH: {
    LOGIN: '/auth/sign-in',
    REGISTER: '/auth/register'
  },
  DASHBOARD: '/dashboard',
  PROFILE: (handle: string) => `/@${handle}`,
  PROJECT: (handle: string, projectId: string) => `/@${handle}/${projectId}`,
  SETTINGS: '/settings',
  PRICING: '/pricing',
  DOCS: '/docs',
} as const

export const LIMITS = {
  MAX_PROJECTS: 50,
  MAX_IMAGES_PER_PROJECT: 5,
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_BIO_LENGTH: 300,
  MAX_PROJECT_DESCRIPTION_LENGTH: 1000,
  MAX_PROJECT_CONTENT_LENGTH: 10000,
  MAX_TAGS_PER_PROJECT: 5,
  MAX_TECH_STACK_PER_PROJECT: 10,
} as const

export const FILE_TYPES = {
  IMAGES: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  DOCUMENTS: ['application/pdf'],
} as const