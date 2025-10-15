const { Client, Databases, ID } = require('node-appwrite')
const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '../.env') })

// Initialize Appwrite client
const client = new Client()
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID)
  .setKey(process.env.APPWRITE_API_KEY)

const databases = new Databases(client)

// Configuration
const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || 'crafted-db'

const COLLECTIONS = {
  USERS: process.env.NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID || 'users',
  PROJECTS: process.env.NEXT_PUBLIC_APPWRITE_PROJECTS_COLLECTION_ID || 'projects',
  TEMPLATES: process.env.NEXT_PUBLIC_APPWRITE_TEMPLATES_COLLECTION_ID || 'templates',
  CATEGORIES: process.env.NEXT_PUBLIC_APPWRITE_CATEGORIES_COLLECTION_ID || 'categories',
  REVIEWS: process.env.NEXT_PUBLIC_APPWRITE_REVIEWS_COLLECTION_ID || 'reviews',
}

// Sample data
const categories = [
  {
    name: 'Portfolio',
    slug: 'portfolio',
    description: 'Professional portfolio templates',
    icon: 'User',
    color: '#3B82F6',
    order: 1,
    isActive: true
  },
  {
    name: 'Dashboard',
    slug: 'dashboard',
    description: 'Admin and analytics dashboards',
    icon: 'BarChart3',
    color: '#8B5CF6',
    order: 2,
    isActive: true
  },
  {
    name: 'E-commerce',
    slug: 'ecommerce',
    description: 'Online store templates',
    icon: 'ShoppingCart',
    color: '#10B981',
    order: 3,
    isActive: true
  },
  {
    name: 'Landing Page',
    slug: 'landing-page',
    description: 'Marketing and product landing pages',
    icon: 'Zap',
    color: '#F59E0B',
    order: 4,
    isActive: true
  },
  {
    name: 'Blog',
    slug: 'blog',
    description: 'Blog and content website templates',
    icon: 'FileText',
    color: '#EF4444',
    order: 5,
    isActive: true
  },
  {
    name: 'SaaS',
    slug: 'saas',
    description: 'Software as a Service applications',
    icon: 'Layers',
    color: '#06B6D4',
    order: 6,
    isActive: true
  }
]

const sampleUsers = [
  {
    userId: 'user_1',
    email: 'sarah@example.com',
    name: 'Sarah Chen',
    handle: 'sarahchen',
    bio: 'Full-stack developer passionate about building beautiful, functional web applications. Love working with React, TypeScript, and modern web technologies.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face',
    location: 'San Francisco, CA',
    website: 'https://sarahchen.dev',
    github: 'sarahchen',
    twitter: 'sarahchen_dev',
    linkedin: 'sarahchen',
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker', 'GraphQL'],
    isVerified: true,
    isPublic: true
  },
  {
    userId: 'user_2',
    email: 'alex@example.com',
    name: 'Alex Rodriguez',
    handle: 'alexr',
    bio: 'Creative developer and UI/UX enthusiast. Building innovative solutions with modern web technologies.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    location: 'New York, NY',
    github: 'alexr',
    twitter: 'alex_codes',
    skills: ['JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Figma', 'Design Systems'],
    isVerified: false,
    isPublic: true
  }
]

const sampleProjects = [
  {
    userId: 'user_1',
    title: 'AI-Powered E-commerce Dashboard',
    description: 'A comprehensive admin dashboard with real-time analytics, AI-driven insights, and beautiful data visualizations for modern e-commerce platforms.',
    content: 'This project showcases a modern approach to e-commerce analytics...',
    images: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Chart.js', 'Node.js'],
    tags: ['dashboard', 'analytics', 'ecommerce', 'ai'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    status: 'published',
    featured: true,
    likesCount: 324,
    viewsCount: 5840
  },
  {
    userId: 'user_2',
    title: 'Real-time Chat Application with AI',
    description: 'Modern chat application featuring AI integration, real-time messaging, voice notes, and smart message suggestions.',
    content: 'Built with the latest web technologies...',
    images: ['https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=600&h=400&fit=crop'],
    techStack: ['Next.js', 'OpenAI', 'Socket.io', 'Prisma', 'PostgreSQL'],
    tags: ['chat', 'ai', 'realtime', 'messaging'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    status: 'published',
    featured: false,
    likesCount: 289,
    viewsCount: 4420
  }
]

// Color codes for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
}

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`)
}

function logSuccess(message) {
  log(`✅ ${message}`, 'green')
}

function logError(message) {
  log(`❌ ${message}`, 'red')
}

function logInfo(message) {
  log(`ℹ️  ${message}`, 'blue')
}

// Seed categories
async function seedCategories() {
  try {
    logInfo('Seeding categories...')
    
    for (const category of categories) {
      try {
        await databases.createDocument(
          DATABASE_ID,
          COLLECTIONS.CATEGORIES,
          ID.unique(),
          category
        )
        log(`  ✓ Created category: ${category.name}`, 'green')
      } catch (error) {
        if (error.code === 409) {
          log(`  ⚠️  Category ${category.name} already exists`, 'yellow')
        } else {
          throw error
        }
      }
    }
    
    logSuccess('Categories seeded successfully')
  } catch (error) {
    logError(`Failed to seed categories: ${error.message}`)
  }
}

// Seed sample users
async function seedUsers() {
  try {
    logInfo('Seeding sample users...')
    
    for (const user of sampleUsers) {
      try {
        await databases.createDocument(
          DATABASE_ID,
          COLLECTIONS.USERS,
          ID.unique(),
          user
        )
        log(`  ✓ Created user: ${user.name}`, 'green')
      } catch (error) {
        if (error.code === 409) {
          log(`  ⚠️  User ${user.name} already exists`, 'yellow')
        } else {
          throw error
        }
      }
    }
    
    logSuccess('Sample users seeded successfully')
  } catch (error) {
    logError(`Failed to seed users: ${error.message}`)
  }
}

// Seed sample projects
async function seedProjects() {
  try {
    logInfo('Seeding sample projects...')
    
    for (const project of sampleProjects) {
      try {
        await databases.createDocument(
          DATABASE_ID,
          COLLECTIONS.PROJECTS,
          ID.unique(),
          project
        )
        log(`  ✓ Created project: ${project.title}`, 'green')
      } catch (error) {
        if (error.code === 409) {
          log(`  ⚠️  Project ${project.title} already exists`, 'yellow')
        } else {
          throw error
        }
      }
    }
    
    logSuccess('Sample projects seeded successfully')
  } catch (error) {
    logError(`Failed to seed projects: ${error.message}`)
  }
}

// Seed sample templates
async function seedTemplates() {
  try {
    logInfo('Seeding sample templates...')
    
    // Get categories to link templates
    const categoriesResult = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.CATEGORIES
    )
    
    if (categoriesResult.documents.length === 0) {
      log('  ⚠️  No categories found. Seeding categories first...', 'yellow')
      await seedCategories()
      return seedTemplates() // Retry
    }
    
    const portfolioCategory = categoriesResult.documents.find(cat => cat.slug === 'portfolio')
    const dashboardCategory = categoriesResult.documents.find(cat => cat.slug === 'dashboard')
    
    const sampleTemplates = [
      {
        name: 'Modern Developer Portfolio',
        description: 'Clean and professional portfolio template with dark mode, animations, and responsive design.',
        longDescription: 'A comprehensive portfolio template built with Next.js and Tailwind CSS. Features include dark mode toggle, smooth animations, responsive design, SEO optimization, and contact form integration.',
        image: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=600&h=400&fit=crop',
        images: [
          'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=600&h=400&fit=crop',
          'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=400&fit=crop'
        ],
        price: 29,
        originalPrice: 49,
        currency: 'USD',
        categoryId: portfolioCategory?.$id || 'portfolio',
        authorId: 'user_1',
        tags: ['portfolio', 'developer', 'dark-mode', 'responsive'],
        techStack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
        demoUrl: 'https://example.com/demo',
        githubUrl: 'https://github.com/example/portfolio',
        rating: 4.9,
        reviewsCount: 124,
        downloadsCount: 2340,
        featured: true,
        status: 'published',
        type: 'premium',
        license: 'MIT',
        version: '1.0.0'
      },
      {
        name: 'Analytics Dashboard Template',
        description: 'Professional dashboard template with charts, tables, and beautiful components.',
        longDescription: 'A modern dashboard template perfect for analytics applications. Includes various chart types, data tables, responsive layout, and customizable components.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
        images: [
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'
        ],
        price: 0,
        currency: 'USD',
        categoryId: dashboardCategory?.$id || 'dashboard',
        authorId: 'user_2',
        tags: ['dashboard', 'analytics', 'charts', 'admin'],
        techStack: ['Vue.js', 'Chart.js', 'Vuetify', 'JavaScript'],
        demoUrl: 'https://example.com/dashboard-demo',
        githubUrl: 'https://github.com/example/dashboard',
        rating: 4.7,
        reviewsCount: 89,
        downloadsCount: 1560,
        featured: false,
        status: 'published',
        type: 'free',
        license: 'MIT',
        version: '2.1.0'
      }
    ]
    
    for (const template of sampleTemplates) {
      try {
        await databases.createDocument(
          DATABASE_ID,
          COLLECTIONS.TEMPLATES,
          ID.unique(),
          template
        )
        log(`  ✓ Created template: ${template.name}`, 'green')
      } catch (error) {
        if (error.code === 409) {
          log(`  ⚠️  Template ${template.name} already exists`, 'yellow')
        } else {
          throw error
        }
      }
    }
    
    logSuccess('Sample templates seeded successfully')
  } catch (error) {
    logError(`Failed to seed templates: ${error.message}`)
  }
}

// Main seeding function
async function seedDatabase() {
  try {
    log('🌱 Starting database seeding...', 'blue')
    log('', 'reset')
    
    // Validate environment variables
    const requiredEnvVars = [
      'NEXT_PUBLIC_APPWRITE_ENDPOINT',
      'NEXT_PUBLIC_APPWRITE_PROJECT_ID',
      'APPWRITE_API_KEY'
    ]
    
    for (const envVar of requiredEnvVars) {
      if (!process.env[envVar]) {
        logError(`Missing required environment variable: ${envVar}`)
        process.exit(1)
      }
    }
    
    // Seed data in order
    await seedCategories()
    await seedUsers()
    await seedProjects()
    await seedTemplates()
    
    log('', 'reset')
    logSuccess('🎉 Database seeding completed successfully!')
    log('', 'reset')
    log('📋 Summary:', 'cyan')
    log(`   Categories: ${categories.length} items`)
    log(`   Users: ${sampleUsers.length} items`)
    log(`   Projects: ${sampleProjects.length} items`)
    log(`   Templates: 2 items`)
    log('', 'reset')
    log('✅ Your database is now populated with sample data!', 'green')
    
  } catch (error) {
    logError(`Seeding failed: ${error.message}`)
    log('', 'reset')
    log('🔧 Troubleshooting tips:', 'yellow')
    log('   1. Ensure your API key has the correct permissions')
    log('   2. Make sure the database and collections exist')
    log('   3. Run the setup script first: npm run setup:appwrite')
    log('   4. Check your .env file configuration')
    process.exit(1)
  }
}

// Run seeding if called directly
if (require.main === module) {
  seedDatabase()
}

module.exports = { seedDatabase }
