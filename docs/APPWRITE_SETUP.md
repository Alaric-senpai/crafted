# Appwrite Setup Guide

This guide will help you set up the complete Appwrite backend for Crafted using our automated setup script.

## 🚀 Quick Setup

### 1. Prerequisites

- Node.js 18+ installed
- Appwrite Cloud account or self-hosted Appwrite instance
- Project created in Appwrite console

### 2. Get Your API Keys

1. **Go to your Appwrite Console**
   - Visit [cloud.appwrite.io](https://cloud.appwrite.io) or your self-hosted instance
   - Select your project

2. **Create a Server API Key**
   - Navigate to **Settings** → **API Keys**
   - Click **Create API Key**
   - Name: `Crafted Setup Key`
   - Expiration: Set to your preference
   - **Scopes**: Select ALL scopes (this key is for initial setup only)
   - Copy the generated API key

3. **Get your Project ID**
   - Go to **Settings** → **General**
   - Copy your Project ID

### 3. Configure Environment

1. **Copy the environment template**
   ```bash
   cp .env.example .env
   ```

2. **Fill in your Appwrite credentials**
   ```env
   # Required for setup
   NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
   NEXT_PUBLIC_APPWRITE_PROJECT_ID=your_project_id_here
   APPWRITE_API_KEY=your_server_api_key_here
   
   # Optional: Customize database/storage names
   NEXT_PUBLIC_APPWRITE_DATABASE_ID=crafted-db
   NEXT_PUBLIC_APPWRITE_STORAGE_BUCKET_ID=crafted-storage
   ```

### 4. Run the Setup Script

```bash
npm run setup:appwrite
```

The script will automatically create:
- ✅ Database (`crafted-db`)
- ✅ Storage bucket (`crafted-storage`)
- ✅ All collections with proper schemas
- ✅ Indexes for optimal performance
- ✅ Proper permissions and security rules

## 📊 Database Schema

### Collections Created

#### 🧑‍💻 Users Collection
- **Purpose**: Store user profiles and settings
- **Attributes**:
  - `userId` (string, required) - Appwrite user ID
  - `email` (email, required) - User email
  - `name` (string, required) - Display name
  - `handle` (string, required) - Unique username handle
  - `bio` (string, optional) - User biography
  - `avatar` (string, optional) - Avatar file ID
  - `location` (string, optional) - User location
  - `website` (url, optional) - Personal website
  - `github` (string, optional) - GitHub username
  - `twitter` (string, optional) - Twitter handle
  - `linkedin` (string, optional) - LinkedIn profile
  - `skills` (array, optional) - Array of skills
  - `isVerified` (boolean) - Verification status
  - `isPublic` (boolean) - Profile visibility

#### 🚀 Projects Collection
- **Purpose**: Store project data and metadata
- **Attributes**:
  - `userId` (string, required) - Owner user ID
  - `title` (string, required) - Project title
  - `description` (string, required) - Project description
  - `content` (string, optional) - Rich project content
  - `images` (array, optional) - Array of image file IDs
  - `techStack` (array, optional) - Technologies used
  - `tags` (array, optional) - Project tags
  - `githubUrl` (url, optional) - GitHub repository
  - `liveUrl` (url, optional) - Live demo URL
  - `status` (enum) - `draft` or `published`
  - `featured` (boolean) - Featured status
  - `likesCount` (integer) - Number of likes
  - `viewsCount` (integer) - View count

#### ❤️ Likes Collection
- **Purpose**: Track project likes
- **Attributes**:
  - `userId` (string, required) - User who liked
  - `projectId` (string, required) - Liked project

#### 🔖 Bookmarks Collection
- **Purpose**: Track saved projects
- **Attributes**:
  - `userId` (string, required) - User who bookmarked
  - `projectId` (string, required) - Bookmarked project

### Storage Bucket

#### 📁 Crafted Storage
- **Purpose**: Store images, avatars, and project media
- **Permissions**: 
  - Read: Anyone
  - Create/Update/Delete: Authenticated users only
- **File Types**: jpg, jpeg, png, gif, webp, svg, pdf
- **Max Size**: 30MB per file

## 🔒 Security & Permissions

The setup script configures proper security rules:

- **Public Read**: Project data, user profiles (if public)
- **Authenticated Write**: Users can only modify their own data
- **File Security**: Authenticated users can upload/manage files
- **Indexes**: Optimized for search and performance

## 🛠 Troubleshooting

### Common Issues

1. **Permission Denied**
   - Ensure your API key has all scopes enabled
   - Check that you're using a Server API key, not Client

2. **Resource Already Exists**
   - The script handles existing resources gracefully
   - You can re-run the script safely

3. **Network Errors**
   - Check your internet connection
   - Verify the Appwrite endpoint URL
   - Ensure your Appwrite instance is running

### Manual Verification

After setup, verify in your Appwrite Console:

1. **Database** → Should see `crafted-db` with 4 collections
2. **Storage** → Should see `crafted-storage` bucket
3. **Collections** → Each should have proper attributes and indexes

## 🔄 Re-running Setup

The setup script is idempotent - you can run it multiple times safely:

```bash
npm run setup:appwrite
```

It will skip existing resources and only create missing ones.

## 🧹 Cleanup (Optional)

To remove all created resources:

1. Go to Appwrite Console
2. Delete collections manually from Database section
3. Delete storage bucket from Storage section
4. Delete database if no longer needed

## 🔐 Security Best Practices

After setup:

1. **Rotate API Keys**: Create new keys with minimal required scopes
2. **Environment Security**: Never commit `.env.local` to version control
3. **Production Keys**: Use different keys for production environment
4. **Key Management**: Store production keys securely (Vercel, etc.)

## 📞 Support

If you encounter issues:
- Check the console output for detailed error messages
- Verify all environment variables are set correctly
- Ensure API key has proper permissions
- Review Appwrite console for any error logs
