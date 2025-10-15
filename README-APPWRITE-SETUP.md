# Crafted - Appwrite Backend Setup Guide

This guide will help you set up the complete Appwrite backend for the Crafted application, including all the new marketplace and social features.

## 🚀 Features

The updated Appwrite setup includes:

### Core Collections
- **Users** - User profiles with social links, skills, and verification
- **Projects** - User projects with rich metadata, images, and stats
- **Likes** - Project likes/favorites system
- **Bookmarks** - Project bookmarking system

### New Marketplace Collections
- **Templates** - Premium and free templates/themes marketplace
- **Categories** - Hierarchical categorization system
- **Reviews** - Template reviews and ratings
- **Downloads** - Download tracking and analytics

### Social & Communication
- **Followers** - User following/follower relationships
- **Notifications** - Real-time notification system
- **Comments** - Project comments and discussions
- **Support Tickets** - Customer support system

## 📋 Prerequisites

1. **Node.js** (v18 or higher)
2. **Appwrite Cloud Account** or **Self-hosted Appwrite** (v1.4+)
3. **API Key** with full database permissions

## 🛠️ Setup Instructions

### Step 1: Environment Configuration

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Update the `.env.local` file with your Appwrite credentials:
   ```env
   # Appwrite Configuration
   NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
   NEXT_PUBLIC_APPWRITE_PROJECT_ID=your-project-id
   APPWRITE_API_KEY=your-api-key
   
   # Database Configuration
   NEXT_PUBLIC_APPWRITE_DATABASE_ID=crafted-db
   NEXT_PUBLIC_APPWRITE_STORAGE_BUCKET_ID=crafted-storage
   ```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Run Appwrite Setup

Run the comprehensive setup script that creates all databases, collections, and relationships:

```bash
npm run setup:appwrite
```

This script will create:
- Database and storage bucket
- All 12 collections with proper attributes
- Indexes for optimal performance
- Proper permissions and relationships

### Step 4: Seed Sample Data

Populate your database with sample data for testing:

```bash
npm run seed:data
```

This will create:
- Sample categories (Portfolio, Dashboard, E-commerce, etc.)
- Demo user profiles
- Example projects
- Sample marketplace templates

### Step 5: Verify Setup

Verify everything is working correctly:

```bash
npm run verify:appwrite
```

## 🎯 Complete Setup (One Command)

To run setup and seeding in one command:

```bash
npm run appwrite:setup-and-seed
```

## 📊 Database Schema

### Core Collections

#### Users Collection
```typescript
interface User {
  $id: string
  $createdAt: string
  $updatedAt: string
  userId: string      // Appwrite auth user ID
  email: string
  name: string
  handle: string      // Unique username (e.g., @johndev)
  bio?: string
  avatar?: string
  location?: string
  website?: string
  github?: string
  twitter?: string
  linkedin?: string
  skills: string[]    // Array of skills/technologies
  isVerified: boolean // Verified developer badge
  isPublic: boolean   // Profile visibility
}
```

#### Projects Collection
```typescript
interface Project {
  $id: string
  $createdAt: string
  $updatedAt: string
  userId: string          // Reference to Users collection
  title: string
  description: string
  content?: string        // Rich content/markdown
  images: string[]        // Array of image URLs/IDs
  techStack: string[]     // Technologies used
  tags: string[]          // Project tags
  githubUrl?: string
  liveUrl?: string
  status: 'draft' | 'published'
  featured: boolean       // Featured project
  likesCount: number
  viewsCount: number
}
```

### Marketplace Collections

#### Templates Collection
```typescript
interface Template {
  $id: string
  $createdAt: string
  $updatedAt: string
  name: string
  description: string
  longDescription?: string
  image: string
  images: string[]
  price: number
  originalPrice?: number
  currency: string
  categoryId: string      // Reference to Categories
  authorId: string        // Reference to Users
  tags: string[]
  techStack: string[]
  demoUrl?: string
  downloadUrl?: string
  githubUrl?: string
  rating: number          // Average rating (0-5)
  reviewsCount: number
  downloadsCount: number
  featured: boolean
  status: 'draft' | 'published' | 'suspended'
  type: 'free' | 'premium'
  license: string
  version: string
}
```

#### Categories Collection
```typescript
interface Category {
  $id: string
  $createdAt: string
  $updatedAt: string
  name: string
  slug: string           // URL-friendly name
  description?: string
  icon?: string          // Icon name (Lucide icons)
  color?: string         // Hex color code
  parentId?: string      // For subcategories
  order: number          // Display order
  isActive: boolean
}
```

### Social Collections

#### Reviews Collection
```typescript
interface Review {
  $id: string
  $createdAt: string
  $updatedAt: string
  userId: string         // Reference to Users
  templateId: string     // Reference to Templates
  rating: number         // 1-5 stars
  title?: string
  comment?: string
  helpful: number        // Helpful votes count
  verified: boolean      // Verified purchase
}
```

#### Followers Collection
```typescript
interface Follower {
  $id: string
  $createdAt: string
  followerId: string     // User who follows
  followingId: string    // User being followed
}
```

## 🔧 API Services

The setup includes comprehensive service classes for all functionality:

### Template Service
```typescript
// Search templates with filters
const { templates, meta } = await templateService.searchTemplates({
  category: 'portfolio',
  type: 'premium',
  sortBy: 'rating'
})

// Record download
await templateService.recordDownload(templateId, userId)
```

### User Service
```typescript
// Get user by handle
const user = await userService.getUserByHandle('johndev')

// Get user stats
const stats = await userService.getUserStats(userId)
```

### Review Service
```typescript
// Create review
await reviewService.createReview({
  userId,
  templateId,
  rating: 5,
  title: 'Excellent template!',
  comment: 'Very well coded and documented.'
})
```

## 🎨 React Hooks

Pre-built React hooks for easy data fetching:

```typescript
// Templates
const { templates, loading, meta } = useTemplates(filters)
const { template, loading } = useTemplate(templateId)

// Users
const { user, loading } = useUser(handle)
const { stats, loading } = useUserStats(userId)

// Categories
const { categories, loading } = useCategories()

// Notifications
const { notifications, unreadCount } = useNotifications(userId)
```

## 🚀 Pages Updated

The following pages have been updated to use real database data:

- **Marketplace** (`/marketplace`) - Browse and download templates
- **Discover** (`/discover`) - Explore community projects
- **User Profiles** (`/@handle`) - Dynamic user profile pages

## 🔍 Testing

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Visit the updated pages:**
   - [http://localhost:3000/marketplace](http://localhost:3000/marketplace)
   - [http://localhost:3000/discover](http://localhost:3000/discover)
   - [http://localhost:3000/@sarahchen](http://localhost:3000/@sarahchen) (sample user)

3. **Test functionality:**
   - Search and filter templates
   - Browse projects by category
   - View user profiles
   - Check responsive design

## 🛠️ Development Workflow

### Adding New Templates
```typescript
const template = await templateService.createTemplate({
  name: 'Modern Portfolio',
  description: 'Clean portfolio template',
  price: 29,
  categoryId: 'portfolio-category-id',
  authorId: 'user-id',
  // ... other fields
})
```

### Managing Categories
```typescript
const category = await categoryService.createCategory({
  name: 'Portfolio',
  slug: 'portfolio',
  description: 'Portfolio templates',
  icon: 'User',
  color: '#3B82F6',
  order: 1
})
```

## 🔐 Security & Permissions

All collections are configured with proper Appwrite permissions:

- **Read permissions**: Public for published content
- **Write permissions**: Authenticated users only
- **Update/Delete**: Owner or admin only
- **Sensitive data**: Proper access controls

## 🐛 Troubleshooting

### Common Issues

1. **"Collection not found" errors**
   - Run `npm run setup:appwrite` again
   - Check your API key permissions

2. **"Attribute not found" errors**
   - Ensure all attributes were created properly
   - Check the setup script output for errors

3. **Empty data on pages**
   - Run `npm run seed:data` to populate sample data
   - Check your environment variables

### Reset Database
```bash
# Delete and recreate everything
npm run setup:appwrite
npm run seed:data
```

## 📈 Performance Tips

1. **Indexes**: All collections include optimized indexes
2. **Pagination**: Use the provided pagination in hooks
3. **Caching**: Implement client-side caching for better UX
4. **Images**: Use Appwrite storage for optimal performance

## 🤝 Contributing

When adding new features:

1. Update the Appwrite schema in `scripts/setup-appwrite.js`
2. Add corresponding TypeScript interfaces in `src/types/index.ts`
3. Create service classes in `src/services/`
4. Build React hooks in `src/lib/hooks/`
5. Update components to use the new data

## 📝 Next Steps

- Implement user authentication flows
- Add payment processing for premium templates
- Build admin dashboard for content management
- Add real-time features with Appwrite Realtime
- Implement advanced search with full-text search
- Add email notifications for user actions

---

🎉 **Congratulations!** Your Crafted application now has a fully functional backend with marketplace, social features, and real database integration.
