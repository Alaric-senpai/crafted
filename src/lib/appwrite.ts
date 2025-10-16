// Server-only configuration constants (do NOT expose these to client bundles)
export const APPWRITE_CONFIG = {
  projectId: process.env.NEXT_APPWRITE_PROJECT_ID!,
  databaseId: process.env.NEXT_APPWRITE_DATABASE_ID!,
  storageId: process.env.NEXT_APPWRITE_STORAGE_BUCKET_ID!,
  collections: {
    users: process.env.NEXT_APPWRITE_USERS_COLLECTION_ID!,
    projects: process.env.NEXT_APPWRITE_PROJECTS_COLLECTION_ID!,
    likes: process.env.NEXT_APPWRITE_LIKES_COLLECTION_ID!,
    bookmarks: process.env.NEXT_APPWRITE_BOOKMARKS_COLLECTION_ID!,
    templates: process.env.NEXT_APPWRITE_TEMPLATES_COLLECTION_ID!,
    categories: process.env.NEXT_APPWRITE_CATEGORIES_COLLECTION_ID!,
    reviews: process.env.NEXT_APPWRITE_REVIEWS_COLLECTION_ID!,
    downloads: process.env.NEXT_APPWRITE_DOWNLOADS_COLLECTION_ID!,
    supportTickets: process.env.NEXT_APPWRITE_SUPPORT_TICKETS_COLLECTION_ID!,
    followers: process.env.NEXT_APPWRITE_FOLLOWERS_COLLECTION_ID!,
    notifications: process.env.NEXT_APPWRITE_NOTIFICATIONS_COLLECTION_ID!,
    comments: process.env.NEXT_APPWRITE_COMMENTS_COLLECTION_ID!,
  },
  endpoint: process.env.NEXT_APPWRITE_ENDPOINT!,
  apikey: process.env.NEXT_APPWRITE_API_KEY!,
} as const