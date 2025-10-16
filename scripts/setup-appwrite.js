const { Client, Databases, Storage, Users, ID, Permission, Role } = require('node-appwrite')
const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '../.env') })

// Initialize Appwrite client
const client = new Client()
  .setEndpoint(process.env.NEXT_APPWRITE_ENDPOINT)
  .setProject(process.env.NEXT_APPWRITE_PROJECT_ID)
  .setKey(process.env.APPWRITE_API_KEY) // Server API key with full permissions

const databases = new Databases(client)
const storage = new Storage(client)
const users = new Users(client)

// Configuration
const DATABASE_ID = process.env.NEXT_APPWRITE_DATABASE_ID || 'crafted-db'
const STORAGE_BUCKET_ID = process.env.NEXT_APPWRITE_STORAGE_BUCKET_ID || 'crafted-storage'

const COLLECTIONS = {
  USERS: process.env.NEXT_APPWRITE_USERS_COLLECTION_ID || 'users',
  PROJECTS: process.env.NEXT_APPWRITE_PROJECTS_COLLECTION_ID || 'projects',
  LIKES: process.env.NEXT_APPWRITE_LIKES_COLLECTION_ID || 'likes',
  BOOKMARKS: process.env.NEXT_APPWRITE_BOOKMARKS_COLLECTION_ID || 'bookmarks',
  TEMPLATES: process.env.NEXT_APPWRITE_TEMPLATES_COLLECTION_ID || 'templates',
  CATEGORIES: process.env.NEXT_APPWRITE_CATEGORIES_COLLECTION_ID || 'categories',
  REVIEWS: process.env.NEXT_APPWRITE_REVIEWS_COLLECTION_ID || 'reviews',
  DOWNLOADS: process.env.NEXT_APPWRITE_DOWNLOADS_COLLECTION_ID || 'downloads',
  SUPPORT_TICKETS: process.env.NEXT_APPWRITE_SUPPORT_TICKETS_COLLECTION_ID || 'support_tickets',
  FOLLOWERS: process.env.NEXT_APPWRITE_FOLLOWERS_COLLECTION_ID || 'followers',
  NOTIFICATIONS: process.env.NEXT_APPWRITE_NOTIFICATIONS_COLLECTION_ID || 'notifications',
  COMMENTS: process.env.NEXT_APPWRITE_COMMENTS_COLLECTION_ID || 'comments',
}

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

function logStep(step, total, message) {
  log(`[${step}/${total}] ${message}`, 'cyan')
}

function logSuccess(message) {
  log(`✅ ${message}`, 'green')
}

function logError(message) {
  log(`❌ ${message}`, 'red')
}

function logWarning(message) {
  log(`⚠️  ${message}`, 'yellow')
}

// Helper function to handle errors
function handleError(error, resource) {
  if (error.code === 409) {
    logWarning(`${resource} already exists, skipping...`)
    return null
  }
  throw error
}

// Create database
async function createDatabase() {
  try {
    const database = await databases.create(DATABASE_ID, 'Crafted Database')
    logSuccess(`Database created: ${database.name}`)
    return database
  } catch (error) {
    return handleError(error, 'Database')
  }
}

// Create storage bucket
async function createStorageBucket() {
  try {
    const bucket = await storage.createBucket(
      STORAGE_BUCKET_ID,
      'Crafted Storage',
      [
        Permission.read(Role.any()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ],
      false, // fileSecurity
      true,  // enabled
      undefined, // maximumFileSize (default 30MB)
      ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'pdf'], // allowedFileExtensions
      'none', // compression
      false,  // encryption
      false   // antivirus
    )
    logSuccess(`Storage bucket created: ${bucket.name}`)
    return bucket
  } catch (error) {
    return handleError(error, 'Storage bucket')
  }
}

// Create Users collection
async function createUsersCollection() {
  try {
    const collection = await databases.createCollection(
      DATABASE_ID,
      COLLECTIONS.USERS,
      'Users',
      [
        Permission.read(Role.any()),
        Permission.update(Role.any()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ]
    )

    // Create attributes
    const attributes = [
      { key: 'userId', type: 'string', size: 255, required: true },
      { key: 'email', type: 'email', required: true },
      { key: 'name', type: 'string', size: 255, required: true },
      { key: 'handle', type: 'string', size: 50, required: true },
      { key: 'bio', type: 'string', size: 1000, required: false },
      { key: 'avatar', type: 'string', size: 255, required: false },
      { key: 'location', type: 'string', size: 255, required: false },
      { key: 'website', type: 'url', required: false },
      { key: 'github', type: 'string', size: 255, required: false },
      { key: 'twitter', type: 'string', size: 255, required: false },
      { key: 'linkedin', type: 'string', size: 255, required: false },
      { key: 'skills', type: 'string', size: 65535, required: false, array: true },
      { key: 'isVerified', type: 'boolean', required: false, default: false },
      { key: 'isPublic', type: 'boolean', required: false, default: true },
      { key: "role", type: "enum", elements: ["client", "admin", "moderator"], required: false, default: "user" },
    ]

    for (const attr of attributes) {
      try {
        if (attr.type === 'string') {
          await databases.createStringAttribute(
            DATABASE_ID,
            COLLECTIONS.USERS,
            attr.key,
            attr.size,
            attr.required,
            attr.default,
            attr.array || false
          )
        } else if (attr.type === 'email') {
          await databases.createEmailAttribute(
            DATABASE_ID,
            COLLECTIONS.USERS,
            attr.key,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'url') {
          await databases.createUrlAttribute(
            DATABASE_ID,
            COLLECTIONS.USERS,
            attr.key,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'boolean') {
          await databases.createBooleanAttribute(
            DATABASE_ID,
            COLLECTIONS.USERS,
            attr.key,
            attr.required,
            attr.default
          )
        }
        log(`  ✓ Created attribute: ${attr.key}`, 'green')
      } catch (error) {
        handleError(error, `Attribute ${attr.key}`)
      }
    }

    // Create indexes
    const indexes = [
      { key: 'userId', type: 'unique', attributes: ['userId'] },
      { key: 'email', type: 'unique', attributes: ['email'] },
      { key: 'handle', type: 'unique', attributes: ['handle'] },
      { key: 'isPublic', type: 'key', attributes: ['isPublic'] },
      { key: 'isVerified', type: 'key', attributes: ['isVerified'] },
    ]

    for (const index of indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          COLLECTIONS.USERS,
          index.key,
          index.type,
          index.attributes
        )
        log(`  ✓ Created index: ${index.key}`, 'green')
      } catch (error) {
        handleError(error, `Index ${index.key}`)
      }
    }

    logSuccess(`Users collection created with attributes and indexes`)
    return collection
  } catch (error) {
    return handleError(error, 'Users collection')
  }
}

// Create Projects collection
async function createProjectsCollection() {
  try {
    const collection = await databases.createCollection(
      DATABASE_ID,
      COLLECTIONS.PROJECTS,
      'Projects',
      [
        Permission.read(Role.any()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ]
    )

    // Create attributes
    const attributes = [
      { key: 'userId', type: 'string', size: 255, required: true },
      { key: 'title', type: 'string', size: 255, required: true },
      { key: 'description', type: 'string', size: 2000, required: true },
      { key: 'content', type: 'string', size: 65535, required: false },
      { key: 'images', type: 'string', size: 255, required: false, array: true },
      { key: 'techStack', type: 'string', size: 100, required: false, array: true },
      { key: 'tags', type: 'string', size: 100, required: false, array: true },
      { key: 'githubUrl', type: 'url', required: false },
      { key: 'liveUrl', type: 'url', required: false },
      { key: 'status', type: 'enum', elements: ['draft', 'published'], required: false, default: 'draft' },
      { key: 'featured', type: 'boolean', required: false, default: false },
      { key: 'likesCount', type: 'integer', required: false, default: 0 },
      { key: 'viewsCount', type: 'integer', required: false, default: 0 },
    ]

    for (const attr of attributes) {
      try {
        if (attr.type === 'string') {
          await databases.createStringAttribute(
            DATABASE_ID,
            COLLECTIONS.PROJECTS,
            attr.key,
            attr.size,
            attr.required,
            attr.default,
            attr.array || false
          )
        } else if (attr.type === 'url') {
          await databases.createUrlAttribute(
            DATABASE_ID,
            COLLECTIONS.PROJECTS,
            attr.key,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'boolean') {
          await databases.createBooleanAttribute(
            DATABASE_ID,
            COLLECTIONS.PROJECTS,
            attr.key,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'integer') {
          await databases.createIntegerAttribute(
            DATABASE_ID,
            COLLECTIONS.PROJECTS,
            attr.key,
            attr.required,
            undefined, // min
            undefined, // max
            attr.default
          )
        } else if (attr.type === 'enum') {
          await databases.createEnumAttribute(
            DATABASE_ID,
            COLLECTIONS.PROJECTS,
            attr.key,
            attr.elements,
            attr.required,
            attr.default
          )
        }
        log(`  ✓ Created attribute: ${attr.key}`, 'green')
      } catch (error) {
        handleError(error, `Attribute ${attr.key}`)
      }
    }

    // Create indexes
    const indexes = [
      { key: 'userId', type: 'key', attributes: ['userId'] },
      { key: 'status', type: 'key', attributes: ['status'] },
      { key: 'featured', type: 'key', attributes: ['featured'] },
      { key: 'likesCount', type: 'key', attributes: ['likesCount'] },
      { key: 'viewsCount', type: 'key', attributes: ['viewsCount'] },
      { key: 'createdAt', type: 'key', attributes: ['$createdAt'] },
      { key: 'search', type: 'fulltext', attributes: ['title', 'description'] },
    ]

    for (const index of indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          COLLECTIONS.PROJECTS,
          index.key,
          index.type,
          index.attributes
        )
        log(`  ✓ Created index: ${index.key}`, 'green')
      } catch (error) {
        handleError(error, `Index ${index.key}`)
      }
    }

    logSuccess(`Projects collection created with attributes and indexes`)
    return collection
  } catch (error) {
    return handleError(error, 'Projects collection')
  }
}

// Create Likes collection
async function createLikesCollection() {
  try {
    const collection = await databases.createCollection(
      DATABASE_ID,
      COLLECTIONS.LIKES,
      'Likes',
      [
        Permission.read(Role.users()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ]
    )

    // Create attributes
    const attributes = [
      { key: 'userId', type: 'string', size: 255, required: true },
      { key: 'projectId', type: 'string', size: 255, required: true },
    ]

    for (const attr of attributes) {
      try {
        await databases.createStringAttribute(
          DATABASE_ID,
          COLLECTIONS.LIKES,
          attr.key,
          attr.size,
          attr.required
        )
        log(`  ✓ Created attribute: ${attr.key}`, 'green')
      } catch (error) {
        handleError(error, `Attribute ${attr.key}`)
      }
    }

    // Create indexes
    const indexes = [
      { key: 'userId', type: 'key', attributes: ['userId'] },
      { key: 'projectId', type: 'key', attributes: ['projectId'] },
      { key: 'userProject', type: 'unique', attributes: ['userId', 'projectId'] },
    ]

    for (const index of indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          COLLECTIONS.LIKES,
          index.key,
          index.type,
          index.attributes
        )
        log(`  ✓ Created index: ${index.key}`, 'green')
      } catch (error) {
        handleError(error, `Index ${index.key}`)
      }
    }

    logSuccess(`Likes collection created with attributes and indexes`)
    return collection
  } catch (error) {
    return handleError(error, 'Likes collection')
  }
}

// Create Bookmarks collection
async function createBookmarksCollection() {
  try {
    const collection = await databases.createCollection(
      DATABASE_ID,
      COLLECTIONS.BOOKMARKS,
      'Bookmarks',
      [
        Permission.read(Role.users()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ]
    )

    // Create attributes
    const attributes = [
      { key: 'userId', type: 'string', size: 255, required: true },
      { key: 'projectId', type: 'string', size: 255, required: true },
    ]

    for (const attr of attributes) {
      try {
        await databases.createStringAttribute(
          DATABASE_ID,
          COLLECTIONS.BOOKMARKS,
          attr.key,
          attr.size,
          attr.required
        )
        log(`  ✓ Created attribute: ${attr.key}`, 'green')
      } catch (error) {
        handleError(error, `Attribute ${attr.key}`)
      }
    }

    // Create indexes
    const indexes = [
      { key: 'userId', type: 'key', attributes: ['userId'] },
      { key: 'projectId', type: 'key', attributes: ['projectId'] },
      { key: 'userProject', type: 'unique', attributes: ['userId', 'projectId'] },
    ]

    for (const index of indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          COLLECTIONS.BOOKMARKS,
          index.key,
          index.type,
          index.attributes
        )
        log(`  ✓ Created index: ${index.key}`, 'green')
      } catch (error) {
        handleError(error, `Index ${index.key}`)
      }
    }

    logSuccess(`Bookmarks collection created with attributes and indexes`)
    return collection
  } catch (error) {
    return handleError(error, 'Bookmarks collection')
  }
}

// Create Templates collection
async function createTemplatesCollection() {
  try {
    const collection = await databases.createCollection(
      DATABASE_ID,
      COLLECTIONS.TEMPLATES,
      'Templates',
      [
        Permission.read(Role.any()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ]
    )

    // Create attributes
    const attributes = [
      { key: 'name', type: 'string', size: 255, required: true },
      { key: 'description', type: 'string', size: 2000, required: true },
      { key: 'longDescription', type: 'string', size: 65535, required: false },
      { key: 'image', type: 'string', size: 255, required: true },
      { key: 'images', type: 'string', size: 255, required: false, array: true },
      { key: 'price', type: 'float', required: false, default: 0 },
      { key: 'originalPrice', type: 'float', required: false },
      { key: 'currency', type: 'string', size: 10, required: false, default: 'USD' },
      { key: 'categoryId', type: 'string', size: 255, required: true },
      { key: 'authorId', type: 'string', size: 255, required: true },
      { key: 'tags', type: 'string', size: 100, required: false, array: true },
      { key: 'techStack', type: 'string', size: 100, required: false, array: true },
      { key: 'demoUrl', type: 'url', required: false },
      { key: 'downloadUrl', type: 'string', size: 500, required: false },
      { key: 'githubUrl', type: 'url', required: false },
      { key: 'rating', type: 'float', required: false, default: 0 },
      { key: 'reviewsCount', type: 'integer', required: false, default: 0 },
      { key: 'downloadsCount', type: 'integer', required: false, default: 0 },
      { key: 'featured', type: 'boolean', required: false, default: false },
      { key: 'status', type: 'enum', elements: ['draft', 'published', 'suspended'], required: false, default: 'draft' },
      { key: 'type', type: 'enum', elements: ['free', 'premium'], required: false, default: 'free' },
      { key: 'license', type: 'string', size: 100, required: false, default: 'MIT' },
      { key: 'version', type: 'string', size: 20, required: false, default: '1.0.0' },
    ]

    for (const attr of attributes) {
      try {
        if (attr.type === 'string') {
          await databases.createStringAttribute(
            DATABASE_ID,
            COLLECTIONS.TEMPLATES,
            attr.key,
            attr.size,
            attr.required,
            attr.default,
            attr.array || false
          )
        } else if (attr.type === 'url') {
          await databases.createUrlAttribute(
            DATABASE_ID,
            COLLECTIONS.TEMPLATES,
            attr.key,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'boolean') {
          await databases.createBooleanAttribute(
            DATABASE_ID,
            COLLECTIONS.TEMPLATES,
            attr.key,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'integer') {
          await databases.createIntegerAttribute(
            DATABASE_ID,
            COLLECTIONS.TEMPLATES,
            attr.key,
            attr.required,
            undefined, // min
            undefined, // max
            attr.default
          )
        } else if (attr.type === 'float') {
          await databases.createFloatAttribute(
            DATABASE_ID,
            COLLECTIONS.TEMPLATES,
            attr.key,
            attr.required,
            undefined, // min
            undefined, // max
            attr.default
          )
        } else if (attr.type === 'enum') {
          await databases.createEnumAttribute(
            DATABASE_ID,
            COLLECTIONS.TEMPLATES,
            attr.key,
            attr.elements,
            attr.required,
            attr.default
          )
        }
        log(`  ✓ Created attribute: ${attr.key}`, 'green')
      } catch (error) {
        handleError(error, `Attribute ${attr.key}`)
      }
    }

    // Create indexes
    const indexes = [
      { key: 'authorId', type: 'key', attributes: ['authorId'] },
      { key: 'categoryId', type: 'key', attributes: ['categoryId'] },
      { key: 'status', type: 'key', attributes: ['status'] },
      { key: 'type', type: 'key', attributes: ['type'] },
      { key: 'featured', type: 'key', attributes: ['featured'] },
      { key: 'rating', type: 'key', attributes: ['rating'] },
      { key: 'downloadsCount', type: 'key', attributes: ['downloadsCount'] },
      { key: 'price', type: 'key', attributes: ['price'] },
      { key: 'createdAt', type: 'key', attributes: ['$createdAt'] },
      { key: 'search', type: 'fulltext', attributes: ['name', 'description'] },
    ]

    for (const index of indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          COLLECTIONS.TEMPLATES,
          index.key,
          index.type,
          index.attributes
        )
        log(`  ✓ Created index: ${index.key}`, 'green')
      } catch (error) {
        handleError(error, `Index ${index.key}`)
      }
    }

    logSuccess(`Templates collection created with attributes and indexes`)
    return collection
  } catch (error) {
    return handleError(error, 'Templates collection')
  }
}

// Create Categories collection
async function createCategoriesCollection() {
  try {
    const collection = await databases.createCollection(
      DATABASE_ID,
      COLLECTIONS.CATEGORIES,
      'Categories',
      [
        Permission.read(Role.any()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ]
    )

    // Create attributes
    const attributes = [
      { key: 'name', type: 'string', size: 100, required: true },
      { key: 'slug', type: 'string', size: 100, required: true },
      { key: 'description', type: 'string', size: 500, required: false },
      { key: 'icon', type: 'string', size: 50, required: false },
      { key: 'color', type: 'string', size: 20, required: false },
      { key: 'parentId', type: 'string', size: 255, required: false },
      { key: 'order', type: 'integer', required: false, default: 0 },
      { key: 'isActive', type: 'boolean', required: false, default: true },
    ]

    for (const attr of attributes) {
      try {
        if (attr.type === 'string') {
          await databases.createStringAttribute(
            DATABASE_ID,
            COLLECTIONS.CATEGORIES,
            attr.key,
            attr.size,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'boolean') {
          await databases.createBooleanAttribute(
            DATABASE_ID,
            COLLECTIONS.CATEGORIES,
            attr.key,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'integer') {
          await databases.createIntegerAttribute(
            DATABASE_ID,
            COLLECTIONS.CATEGORIES,
            attr.key,
            attr.required,
            undefined, // min
            undefined, // max
            attr.default
          )
        }
        log(`  ✓ Created attribute: ${attr.key}`, 'green')
      } catch (error) {
        handleError(error, `Attribute ${attr.key}`)
      }
    }

    // Create indexes
    const indexes = [
      { key: 'slug', type: 'unique', attributes: ['slug'] },
      { key: 'parentId', type: 'key', attributes: ['parentId'] },
      { key: 'order', type: 'key', attributes: ['order'] },
      { key: 'isActive', type: 'key', attributes: ['isActive'] },
    ]

    for (const index of indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          COLLECTIONS.CATEGORIES,
          index.key,
          index.type,
          index.attributes
        )
        log(`  ✓ Created index: ${index.key}`, 'green')
      } catch (error) {
        handleError(error, `Index ${index.key}`)
      }
    }

    logSuccess(`Categories collection created with attributes and indexes`)
    return collection
  } catch (error) {
    return handleError(error, 'Categories collection')
  }
}

// Create Reviews collection
async function createReviewsCollection() {
  try {
    const collection = await databases.createCollection(
      DATABASE_ID,
      COLLECTIONS.REVIEWS,
      'Reviews',
      [
        Permission.read(Role.any()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ]
    )

    // Create attributes
    const attributes = [
      { key: 'userId', type: 'string', size: 255, required: true },
      { key: 'templateId', type: 'string', size: 255, required: true },
      { key: 'rating', type: 'integer', required: true },
      { key: 'title', type: 'string', size: 255, required: false },
      { key: 'comment', type: 'string', size: 2000, required: false },
      { key: 'helpful', type: 'integer', required: false, default: 0 },
      { key: 'verified', type: 'boolean', required: false, default: false },
    ]

    for (const attr of attributes) {
      try {
        if (attr.type === 'string') {
          await databases.createStringAttribute(
            DATABASE_ID,
            COLLECTIONS.REVIEWS,
            attr.key,
            attr.size,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'boolean') {
          await databases.createBooleanAttribute(
            DATABASE_ID,
            COLLECTIONS.REVIEWS,
            attr.key,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'integer') {
          await databases.createIntegerAttribute(
            DATABASE_ID,
            COLLECTIONS.REVIEWS,
            attr.key,
            attr.required,
            0, // min
            5, // max (for rating)
            attr.default
          )
        }
        log(`  ✓ Created attribute: ${attr.key}`, 'green')
      } catch (error) {
        handleError(error, `Attribute ${attr.key}`)
      }
    }

    // Create indexes
    const indexes = [
      { key: 'userId', type: 'key', attributes: ['userId'] },
      { key: 'templateId', type: 'key', attributes: ['templateId'] },
      { key: 'rating', type: 'key', attributes: ['rating'] },
      { key: 'verified', type: 'key', attributes: ['verified'] },
      { key: 'userTemplate', type: 'unique', attributes: ['userId', 'templateId'] },
      { key: 'createdAt', type: 'key', attributes: ['$createdAt'] },
    ]

    for (const index of indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          COLLECTIONS.REVIEWS,
          index.key,
          index.type,
          index.attributes
        )
        log(`  ✓ Created index: ${index.key}`, 'green')
      } catch (error) {
        handleError(error, `Index ${index.key}`)
      }
    }

    logSuccess(`Reviews collection created with attributes and indexes`)
    return collection
  } catch (error) {
    return handleError(error, 'Reviews collection')
  }
}

// Create Downloads collection
async function createDownloadsCollection() {
  try {
    const collection = await databases.createCollection(
      DATABASE_ID,
      COLLECTIONS.DOWNLOADS,
      'Downloads',
      [
        Permission.read(Role.users()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ]
    )

    // Create attributes
    const attributes = [
      { key: 'userId', type: 'string', size: 255, required: true },
      { key: 'templateId', type: 'string', size: 255, required: true },
      { key: 'ipAddress', type: 'string', size: 45, required: false },
      { key: 'userAgent', type: 'string', size: 500, required: false },
    ]

    for (const attr of attributes) {
      try {
        await databases.createStringAttribute(
          DATABASE_ID,
          COLLECTIONS.DOWNLOADS,
          attr.key,
          attr.size,
          attr.required
        )
        log(`  ✓ Created attribute: ${attr.key}`, 'green')
      } catch (error) {
        handleError(error, `Attribute ${attr.key}`)
      }
    }

    // Create indexes
    const indexes = [
      { key: 'userId', type: 'key', attributes: ['userId'] },
      { key: 'templateId', type: 'key', attributes: ['templateId'] },
      { key: 'createdAt', type: 'key', attributes: ['$createdAt'] },
    ]

    for (const index of indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          COLLECTIONS.DOWNLOADS,
          index.key,
          index.type,
          index.attributes
        )
        log(`  ✓ Created index: ${index.key}`, 'green')
      } catch (error) {
        handleError(error, `Index ${index.key}`)
      }
    }

    logSuccess(`Downloads collection created with attributes and indexes`)
    return collection
  } catch (error) {
    return handleError(error, 'Downloads collection')
  }
}

// Create Support Tickets collection
async function createSupportTicketsCollection() {
  try {
    const collection = await databases.createCollection(
      DATABASE_ID,
      COLLECTIONS.SUPPORT_TICKETS,
      'Support Tickets',
      [
        Permission.read(Role.users()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ]
    )

    // Create attributes
    const attributes = [
      { key: 'userId', type: 'string', size: 255, required: true },
      { key: 'email', type: 'email', required: true },
      { key: 'name', type: 'string', size: 255, required: true },
      { key: 'subject', type: 'string', size: 255, required: true },
      { key: 'message', type: 'string', size: 5000, required: true },
      { key: 'category', type: 'enum', elements: ['general', 'technical', 'billing', 'feature_request', 'bug_report'], required: false, default: 'general' },
      { key: 'priority', type: 'enum', elements: ['low', 'medium', 'high', 'urgent'], required: false, default: 'medium' },
      { key: 'status', type: 'enum', elements: ['open', 'in_progress', 'resolved', 'closed'], required: false, default: 'open' },
      { key: 'assignedTo', type: 'string', size: 255, required: false },
      { key: 'response', type: 'string', size: 5000, required: false },
      { key: 'responseAt', type: 'datetime', required: false },
      { key: 'resolvedAt', type: 'datetime', required: false },
    ]

    for (const attr of attributes) {
      try {
        if (attr.type === 'string') {
          await databases.createStringAttribute(
            DATABASE_ID,
            COLLECTIONS.SUPPORT_TICKETS,
            attr.key,
            attr.size,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'email') {
          await databases.createEmailAttribute(
            DATABASE_ID,
            COLLECTIONS.SUPPORT_TICKETS,
            attr.key,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'enum') {
          await databases.createEnumAttribute(
            DATABASE_ID,
            COLLECTIONS.SUPPORT_TICKETS,
            attr.key,
            attr.elements,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'datetime') {
          await databases.createDatetimeAttribute(
            DATABASE_ID,
            COLLECTIONS.SUPPORT_TICKETS,
            attr.key,
            attr.required,
            attr.default
          )
        }
        log(`  ✓ Created attribute: ${attr.key}`, 'green')
      } catch (error) {
        handleError(error, `Attribute ${attr.key}`)
      }
    }

    // Create indexes
    const indexes = [
      { key: 'userId', type: 'key', attributes: ['userId'] },
      { key: 'status', type: 'key', attributes: ['status'] },
      { key: 'priority', type: 'key', attributes: ['priority'] },
      { key: 'category', type: 'key', attributes: ['category'] },
      { key: 'assignedTo', type: 'key', attributes: ['assignedTo'] },
      { key: 'createdAt', type: 'key', attributes: ['$createdAt'] },
    ]

    for (const index of indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          COLLECTIONS.SUPPORT_TICKETS,
          index.key,
          index.type,
          index.attributes
        )
        log(`  ✓ Created index: ${index.key}`, 'green')
      } catch (error) {
        handleError(error, `Index ${index.key}`)
      }
    }

    logSuccess(`Support Tickets collection created with attributes and indexes`)
    return collection
  } catch (error) {
    return handleError(error, 'Support Tickets collection')
  }
}

// Create Followers collection
async function createFollowersCollection() {
  try {
    const collection = await databases.createCollection(
      DATABASE_ID,
      COLLECTIONS.FOLLOWERS,
      'Followers',
      [
        Permission.read(Role.users()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ]
    )

    // Create attributes
    const attributes = [
      { key: 'followerId', type: 'string', size: 255, required: true },
      { key: 'followingId', type: 'string', size: 255, required: true },
    ]

    for (const attr of attributes) {
      try {
        await databases.createStringAttribute(
          DATABASE_ID,
          COLLECTIONS.FOLLOWERS,
          attr.key,
          attr.size,
          attr.required
        )
        log(`  ✓ Created attribute: ${attr.key}`, 'green')
      } catch (error) {
        handleError(error, `Attribute ${attr.key}`)
      }
    }

    // Create indexes
    const indexes = [
      { key: 'followerId', type: 'key', attributes: ['followerId'] },
      { key: 'followingId', type: 'key', attributes: ['followingId'] },
      { key: 'followerFollowing', type: 'unique', attributes: ['followerId', 'followingId'] },
      { key: 'createdAt', type: 'key', attributes: ['$createdAt'] },
    ]

    for (const index of indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          COLLECTIONS.FOLLOWERS,
          index.key,
          index.type,
          index.attributes
        )
        log(`  ✓ Created index: ${index.key}`, 'green')
      } catch (error) {
        handleError(error, `Index ${index.key}`)
      }
    }

    logSuccess(`Followers collection created with attributes and indexes`)
    return collection
  } catch (error) {
    return handleError(error, 'Followers collection')
  }
}

// Create Notifications collection
async function createNotificationsCollection() {
  try {
    const collection = await databases.createCollection(
      DATABASE_ID,
      COLLECTIONS.NOTIFICATIONS,
      'Notifications',
      [
        Permission.read(Role.users()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ]
    )

    // Create attributes
    const attributes = [
      { key: 'userId', type: 'string', size: 255, required: true },
      { key: 'type', type: 'enum', elements: ['like', 'comment', 'follow', 'project_featured', 'template_approved', 'template_rejected'], required: true },
      { key: 'title', type: 'string', size: 255, required: true },
      { key: 'message', type: 'string', size: 500, required: true },
      { key: 'actionUrl', type: 'string', size: 500, required: false },
      { key: 'isRead', type: 'boolean', required: false, default: false },
      { key: 'relatedId', type: 'string', size: 255, required: false },
      { key: 'fromUserId', type: 'string', size: 255, required: false },
    ]

    for (const attr of attributes) {
      try {
        if (attr.type === 'string') {
          await databases.createStringAttribute(
            DATABASE_ID,
            COLLECTIONS.NOTIFICATIONS,
            attr.key,
            attr.size,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'boolean') {
          await databases.createBooleanAttribute(
            DATABASE_ID,
            COLLECTIONS.NOTIFICATIONS,
            attr.key,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'enum') {
          await databases.createEnumAttribute(
            DATABASE_ID,
            COLLECTIONS.NOTIFICATIONS,
            attr.key,
            attr.elements,
            attr.required,
            attr.default
          )
        }
        log(`  ✓ Created attribute: ${attr.key}`, 'green')
      } catch (error) {
        handleError(error, `Attribute ${attr.key}`)
      }
    }

    // Create indexes
    const indexes = [
      { key: 'userId', type: 'key', attributes: ['userId'] },
      { key: 'type', type: 'key', attributes: ['type'] },
      { key: 'isRead', type: 'key', attributes: ['isRead'] },
      { key: 'relatedId', type: 'key', attributes: ['relatedId'] },
      { key: 'fromUserId', type: 'key', attributes: ['fromUserId'] },
      { key: 'createdAt', type: 'key', attributes: ['$createdAt'] },
    ]

    for (const index of indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          COLLECTIONS.NOTIFICATIONS,
          index.key,
          index.type,
          index.attributes
        )
        log(`  ✓ Created index: ${index.key}`, 'green')
      } catch (error) {
        handleError(error, `Index ${index.key}`)
      }
    }

    logSuccess(`Notifications collection created with attributes and indexes`)
    return collection
  } catch (error) {
    return handleError(error, 'Notifications collection')
  }
}

// Create Comments collection
async function createCommentsCollection() {
  try {
    const collection = await databases.createCollection(
      DATABASE_ID,
      COLLECTIONS.COMMENTS,
      'Comments',
      [
        Permission.read(Role.any()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ]
    )

    // Create attributes
    const attributes = [
      { key: 'userId', type: 'string', size: 255, required: true },
      { key: 'projectId', type: 'string', size: 255, required: true },
      { key: 'content', type: 'string', size: 2000, required: true },
      { key: 'parentId', type: 'string', size: 255, required: false },
      { key: 'isEdited', type: 'boolean', required: false, default: false },
      { key: 'likesCount', type: 'integer', required: false, default: 0 },
    ]

    for (const attr of attributes) {
      try {
        if (attr.type === 'string') {
          await databases.createStringAttribute(
            DATABASE_ID,
            COLLECTIONS.COMMENTS,
            attr.key,
            attr.size,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'boolean') {
          await databases.createBooleanAttribute(
            DATABASE_ID,
            COLLECTIONS.COMMENTS,
            attr.key,
            attr.required,
            attr.default
          )
        } else if (attr.type === 'integer') {
          await databases.createIntegerAttribute(
            DATABASE_ID,
            COLLECTIONS.COMMENTS,
            attr.key,
            attr.required,
            undefined, // min
            undefined, // max
            attr.default
          )
        }
        log(`  ✓ Created attribute: ${attr.key}`, 'green')
      } catch (error) {
        handleError(error, `Attribute ${attr.key}`)
      }
    }

    // Create indexes
    const indexes = [
      { key: 'userId', type: 'key', attributes: ['userId'] },
      { key: 'projectId', type: 'key', attributes: ['projectId'] },
      { key: 'parentId', type: 'key', attributes: ['parentId'] },
      { key: 'createdAt', type: 'key', attributes: ['$createdAt'] },
    ]

    for (const index of indexes) {
      try {
        await databases.createIndex(
          DATABASE_ID,
          COLLECTIONS.COMMENTS,
          index.key,
          index.type,
          index.attributes
        )
        log(`  ✓ Created index: ${index.key}`, 'green')
      } catch (error) {
        handleError(error, `Index ${index.key}`)
      }
    }

    logSuccess(`Comments collection created with attributes and indexes`)
    return collection
  } catch (error) {
    return handleError(error, 'Comments collection')
  }
}

// Main setup function
async function setupAppwrite() {
  const totalSteps = 14
  let currentStep = 0

  try {
    log('🚀 Starting Appwrite setup for Crafted...', 'blue')
    log('', 'reset')

    // Validate environment variables (server-only)
    const requiredEnvVars = [
      'NEXT_APPWRITE_ENDPOINT',
      'NEXT_APPWRITE_PROJECT_ID',
      'APPWRITE_API_KEY'
    ]

    for (const envVar of requiredEnvVars) {
      if (!process.env[envVar]) {
        logError(`Missing required environment variable: ${envVar}`)
        process.exit(1)
      }
    }

    logStep(++currentStep, totalSteps, 'Creating database...')
    await createDatabase()

    logStep(++currentStep, totalSteps, 'Creating storage bucket...')
    await createStorageBucket()

    logStep(++currentStep, totalSteps, 'Creating Users collection...')
    await createUsersCollection()

    logStep(++currentStep, totalSteps, 'Creating Projects collection...')
    await createProjectsCollection()

    logStep(++currentStep, totalSteps, 'Creating Likes collection...')
    await createLikesCollection()

    logStep(++currentStep, totalSteps, 'Creating Bookmarks collection...')
    await createBookmarksCollection()

    logStep(++currentStep, totalSteps, 'Creating Templates collection...')
    await createTemplatesCollection()

    logStep(++currentStep, totalSteps, 'Creating Categories collection...')
    await createCategoriesCollection()

    logStep(++currentStep, totalSteps, 'Creating Reviews collection...')
    await createReviewsCollection()

    logStep(++currentStep, totalSteps, 'Creating Downloads collection...')
    await createDownloadsCollection()

    logStep(++currentStep, totalSteps, 'Creating Support Tickets collection...')
    await createSupportTicketsCollection()

    logStep(++currentStep, totalSteps, 'Creating Followers collection...')
    await createFollowersCollection()

    logStep(++currentStep, totalSteps, 'Creating Notifications collection...')
    await createNotificationsCollection()

    logStep(++currentStep, totalSteps, 'Creating Comments collection...')
    await createCommentsCollection()

    log('', 'reset')
    logSuccess('🎉 Appwrite setup completed successfully!')
    log('', 'reset')
    log('📋 Summary:', 'cyan')
    log(`   Database ID: ${DATABASE_ID}`)
    log(`   Storage Bucket ID: ${STORAGE_BUCKET_ID}`)
    log(`   Collections:`, 'reset')
    log(`     - Users: ${COLLECTIONS.USERS}`)
    log(`     - Projects: ${COLLECTIONS.PROJECTS}`)
    log(`     - Likes: ${COLLECTIONS.LIKES}`)
    log(`     - Bookmarks: ${COLLECTIONS.BOOKMARKS}`)
    log(`     - Templates: ${COLLECTIONS.TEMPLATES}`)
    log(`     - Categories: ${COLLECTIONS.CATEGORIES}`)
    log(`     - Reviews: ${COLLECTIONS.REVIEWS}`)
    log(`     - Downloads: ${COLLECTIONS.DOWNLOADS}`)
    log(`     - Support Tickets: ${COLLECTIONS.SUPPORT_TICKETS}`)
    log(`     - Followers: ${COLLECTIONS.FOLLOWERS}`)
    log(`     - Notifications: ${COLLECTIONS.NOTIFICATIONS}`)
    log(`     - Comments: ${COLLECTIONS.COMMENTS}`)
    log('', 'reset')
    log('✅ Your Crafted backend is ready!', 'green')

  } catch (error) {
    logError(`Setup failed: ${error.message}`)
    log('', 'reset')
    log('🔧 Troubleshooting tips:', 'yellow')
    log('   1. Ensure your API key has the correct permissions')
    log('   2. Check that your project ID is correct')
    log('   3. Verify your Appwrite endpoint URL')
    log('   4. Make sure your .env file is properly configured')
    process.exit(1)
  }
}

// Run setup if called directly
if (require.main === module) {
  setupAppwrite()
}

module.exports = { setupAppwrite }