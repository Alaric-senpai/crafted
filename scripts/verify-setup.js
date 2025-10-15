const { Client, Databases, Storage } = require('node-appwrite')
const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '../.env') })

// Initialize Appwrite client
const client = new Client()
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID)
  .setKey(process.env.APPWRITE_API_KEY)

const databases = new Databases(client)
const storage = new Storage(client)

// Configuration
const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || 'crafted-db'
const STORAGE_BUCKET_ID = process.env.NEXT_PUBLIC_APPWRITE_STORAGE_BUCKET_ID || 'crafted-storage'

const COLLECTIONS = {
  USERS: process.env.NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID || 'users',
  PROJECTS: process.env.NEXT_PUBLIC_APPWRITE_PROJECTS_COLLECTION_ID || 'projects',
  LIKES: process.env.NEXT_PUBLIC_APPWRITE_LIKES_COLLECTION_ID || 'likes',
  BOOKMARKS: process.env.NEXT_PUBLIC_APPWRITE_BOOKMARKS_COLLECTION_ID || 'bookmarks',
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

function logSuccess(message) {
  log(`✅ ${message}`, 'green')
}

function logError(message) {
  log(`❌ ${message}`, 'red')
}

function logInfo(message) {
  log(`ℹ️  ${message}`, 'cyan')
}

// Verify database exists
async function verifyDatabase() {
  try {
    const database = await databases.get(DATABASE_ID)
    logSuccess(`Database found: ${database.name}`)
    return true
  } catch (error) {
    logError(`Database not found: ${error.message}`)
    return false
  }
}

// Verify storage bucket exists
async function verifyStorageBucket() {
  try {
    const bucket = await storage.getBucket(STORAGE_BUCKET_ID)
    logSuccess(`Storage bucket found: ${bucket.name}`)
    return true
  } catch (error) {
    logError(`Storage bucket not found: ${error.message}`)
    return false
  }
}

// Verify collection exists and has proper structure
async function verifyCollection(collectionId, expectedAttributes) {
  try {
    const collection = await databases.getCollection(DATABASE_ID, collectionId)
    logSuccess(`Collection found: ${collection.name}`)
    
    // Check attributes
    const attributes = collection.attributes
    const attributeKeys = attributes.map(attr => attr.key)
    
    logInfo(`  Found ${attributes.length} attributes: ${attributeKeys.join(', ')}`)
    
    // Check for required attributes
    const missingAttributes = expectedAttributes.filter(attr => !attributeKeys.includes(attr))
    if (missingAttributes.length > 0) {
      logError(`  Missing attributes: ${missingAttributes.join(', ')}`)
      return false
    }
    
    // Check indexes
    const indexes = collection.indexes
    logInfo(`  Found ${indexes.length} indexes`)
    
    return true
  } catch (error) {
    logError(`Collection '${collectionId}' not found: ${error.message}`)
    return false
  }
}

// Test database operations
async function testDatabaseOperations() {
  try {
    logInfo('Testing database operations...')
    
    // Test listing collections
    const collections = await databases.listCollections(DATABASE_ID)
    logSuccess(`Can list collections (found ${collections.total})`)
    
    // Test listing documents from each collection
    for (const [name, id] of Object.entries(COLLECTIONS)) {
      try {
        const documents = await databases.listDocuments(DATABASE_ID, id, [], 1)
        logSuccess(`Can query ${name} collection (${documents.total} documents)`)
      } catch (error) {
        logError(`Cannot query ${name} collection: ${error.message}`)
      }
    }
    
    return true
  } catch (error) {
    logError(`Database operations failed: ${error.message}`)
    return false
  }
}

// Test storage operations
async function testStorageOperations() {
  try {
    logInfo('Testing storage operations...')
    
    // Test listing files
    const files = await storage.listFiles(STORAGE_BUCKET_ID, [], 1)
    logSuccess(`Can list files (found ${files.total})`)
    
    return true
  } catch (error) {
    logError(`Storage operations failed: ${error.message}`)
    return false
  }
}

// Show setup summary
function showSummary(results) {
  log('\n📋 Setup Verification Summary:', 'blue')
  log('─'.repeat(50), 'cyan')
  
  const total = Object.keys(results).length
  const passed = Object.values(results).filter(Boolean).length
  const failed = total - passed
  
  for (const [test, result] of Object.entries(results)) {
    const status = result ? '✅ PASS' : '❌ FAIL'
    log(`${status} ${test}`)
  }
  
  log('─'.repeat(50), 'cyan')
  log(`Total: ${total} | Passed: ${passed} | Failed: ${failed}`, failed > 0 ? 'red' : 'green')
  
  if (failed === 0) {
    log('\n🎉 All checks passed! Your Crafted backend is ready.', 'green')
    log('\nNext steps:', 'cyan')
    log('1. Start your development server: npm run dev')
    log('2. Create your first user account')
    log('3. Begin building your portfolio')
  } else {
    log('\n⚠️  Some checks failed. Please review the errors above.', 'yellow')
    log('\nTroubleshooting:', 'cyan')
    log('1. Re-run the setup script: npm run setup:appwrite')
    log('2. Check your API key permissions')
    log('3. Verify your environment variables')
  }
}

// Main verification function
async function verifySetup() {
  log('🔍 Verifying Appwrite setup for Crafted...', 'blue')
  log('')
  
  const results = {}
  
  // Verify environment variables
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
  
  // Run verification tests
  try {
    results['Database Connection'] = await verifyDatabase()
    results['Storage Bucket'] = await verifyStorageBucket()
    
    // Verify collections with expected attributes
    results['Users Collection'] = await verifyCollection(COLLECTIONS.USERS, [
      'userId', 'email', 'name', 'handle', 'isVerified', 'isPublic'
    ])
    
    results['Projects Collection'] = await verifyCollection(COLLECTIONS.PROJECTS, [
      'userId', 'title', 'description', 'status', 'featured', 'likesCount', 'viewsCount'
    ])
    
    results['Likes Collection'] = await verifyCollection(COLLECTIONS.LIKES, [
      'userId', 'projectId'
    ])
    
    results['Bookmarks Collection'] = await verifyCollection(COLLECTIONS.BOOKMARKS, [
      'userId', 'projectId'
    ])
    
    results['Database Operations'] = await testDatabaseOperations()
    results['Storage Operations'] = await testStorageOperations()
    
  } catch (error) {
    logError(`Verification failed: ${error.message}`)
    process.exit(1)
  }
  
  log('')
  showSummary(results)
}

// Run verification if called directly
if (require.main === module) {
  verifySetup()
}

module.exports = { verifySetup }