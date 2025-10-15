const fs = require('fs')
const path = require('path')

// Default environment configuration
const defaultEnv = `# Appwrite Configuration
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT_ID=your-project-id-here
APPWRITE_API_KEY=your-api-key-here

# Database Configuration
NEXT_PUBLIC_APPWRITE_DATABASE_ID=crafted-db
NEXT_PUBLIC_APPWRITE_STORAGE_BUCKET_ID=crafted-storage

# Collection IDs - Core
NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID=users
NEXT_PUBLIC_APPWRITE_PROJECTS_COLLECTION_ID=projects
NEXT_PUBLIC_APPWRITE_LIKES_COLLECTION_ID=likes
NEXT_PUBLIC_APPWRITE_BOOKMARKS_COLLECTION_ID=bookmarks

# Collection IDs - Marketplace & Features
NEXT_PUBLIC_APPWRITE_TEMPLATES_COLLECTION_ID=templates
NEXT_PUBLIC_APPWRITE_CATEGORIES_COLLECTION_ID=categories
NEXT_PUBLIC_APPWRITE_REVIEWS_COLLECTION_ID=reviews
NEXT_PUBLIC_APPWRITE_DOWNLOADS_COLLECTION_ID=downloads
NEXT_PUBLIC_APPWRITE_SUPPORT_TICKETS_COLLECTION_ID=support_tickets
NEXT_PUBLIC_APPWRITE_FOLLOWERS_COLLECTION_ID=followers
NEXT_PUBLIC_APPWRITE_NOTIFICATIONS_COLLECTION_ID=notifications
NEXT_PUBLIC_APPWRITE_COMMENTS_COLLECTION_ID=comments

# Application Settings
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Crafted
`

const envPath = path.join(__dirname, '../.env')

// Check if .env already exists
if (fs.existsSync(envPath)) {
  console.log('⚠️  .env already exists. Skipping creation.')
  console.log('   If you need to reset it, delete the existing file and run this script again.')
  process.exit(0)
}

// Create .env file
try {
  fs.writeFileSync(envPath, defaultEnv)
  console.log('✅ Created .env file with default configuration')
  console.log('')
  console.log('🔧 Next steps:')
  console.log('   1. Edit .env with your Appwrite credentials')
  console.log('   2. Update NEXT_PUBLIC_APPWRITE_PROJECT_ID with your project ID')
  console.log('   3. Update APPWRITE_API_KEY with your API key')
  console.log('   4. Run: npm run setup:appwrite')
  console.log('   5. Run: npm run seed:data')
  console.log('')
  console.log('📖 See README-APPWRITE-SETUP.md for detailed instructions')
} catch (error) {
  console.error('❌ Failed to create .env file:', error.message)
  process.exit(1)
}
