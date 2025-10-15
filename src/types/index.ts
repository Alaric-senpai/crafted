export interface User {
  $id: string
  $createdAt: string
  $updatedAt: string
  name: string
  email: string
  handle: string
  bio?: string
  avatar?: string
  location?: string
  website?: string
  github?: string
  twitter?: string
  linkedin?: string
  skills: string[]
  isVerified: boolean
  isPublic: boolean
}

export interface Project {
  $id: string
  $createdAt: string
  $updatedAt: string
  userId: string
  title: string
  description: string
  content?: string
  images: string[]
  techStack: string[]
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  status: 'draft' | 'published'
  featured: boolean
  likesCount: number
  viewsCount: number
}

export interface Like {
  $id: string
  $createdAt: string
  userId: string
  projectId: string
}

export interface Bookmark {
  $id: string
  $createdAt: string
  userId: string
  projectId: string
}

export interface ProjectWithUser extends Project {
  user: User
  isLiked?: boolean
  isBookmarked?: boolean
}

export interface UserStats {
  projectsCount: number
  likesCount: number
  viewsCount: number
  followersCount: number
}

export interface SearchFilters {
  tags?: string[]
  techStack?: string[]
  query?: string
  sortBy?: 'newest' | 'oldest' | 'popular' | 'trending'
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

export interface ApiResponse<T> {
  data: T
  meta?: PaginationMeta
  success: boolean
  message?: string
}

export interface UploadedFile {
  $id: string
  name: string
  size: number
  mimeType: string
  url: string
}

// New interfaces for marketplace and additional functionality

export interface Template {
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
  categoryId: string
  authorId: string
  tags: string[]
  techStack: string[]
  demoUrl?: string
  downloadUrl?: string
  githubUrl?: string
  rating: number
  reviewsCount: number
  downloadsCount: number
  featured: boolean
  status: 'draft' | 'published' | 'suspended'
  type: 'free' | 'premium'
  license: string
  version: string
}

export interface TemplateWithAuthor extends Template {
  author: User
  category: Category
  isDownloaded?: boolean
  userReview?: Review
}

export interface Category {
  $id: string
  $createdAt: string
  $updatedAt: string
  name: string
  slug: string
  description?: string
  icon?: string
  color?: string
  parentId?: string
  order: number
  isActive: boolean
}

export interface CategoryWithCount extends Category {
  templateCount: number
  subcategories?: CategoryWithCount[]
}

export interface Review {
  $id: string
  $createdAt: string
  $updatedAt: string
  userId: string
  templateId: string
  rating: number
  title?: string
  comment?: string
  helpful: number
  verified: boolean
}

export interface ReviewWithUser extends Review {
  user: User
}

export interface Download {
  $id: string
  $createdAt: string
  userId: string
  templateId: string
  ipAddress?: string
  userAgent?: string
}

export interface SupportTicket {
  $id: string
  $createdAt: string
  $updatedAt: string
  userId: string
  email: string
  name: string
  subject: string
  message: string
  category: 'general' | 'technical' | 'billing' | 'feature_request' | 'bug_report'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  assignedTo?: string
  response?: string
  responseAt?: string
  resolvedAt?: string
}

export interface Follower {
  $id: string
  $createdAt: string
  followerId: string
  followingId: string
}

export interface FollowerWithUser extends Follower {
  follower: User
  following: User
}

export interface Notification {
  $id: string
  $createdAt: string
  userId: string
  type: 'like' | 'comment' | 'follow' | 'project_featured' | 'template_approved' | 'template_rejected'
  title: string
  message: string
  actionUrl?: string
  isRead: boolean
  relatedId?: string
  fromUserId?: string
}

export interface NotificationWithUser extends Notification {
  fromUser?: User
}

export interface Comment {
  $id: string
  $createdAt: string
  $updatedAt: string
  userId: string
  projectId: string
  content: string
  parentId?: string
  isEdited: boolean
  likesCount: number
}

export interface CommentWithUser extends Comment {
  user: User
  replies?: CommentWithUser[]
}

// Extended user stats
export interface ExtendedUserStats extends UserStats {
  templatesCount: number
  downloadsCount: number
  reviewsCount: number
  averageRating: number
  followersCount: number
  followingCount: number
}

// Search filters for templates
export interface TemplateFilters {
  category?: string
  tags?: string[]
  techStack?: string[]
  type?: 'free' | 'premium' | 'all'
  priceMin?: number
  priceMax?: number
  rating?: number
  query?: string
  sortBy?: 'newest' | 'oldest' | 'popular' | 'rating' | 'downloads' | 'price-low' | 'price-high'
}

// Marketplace stats
export interface MarketplaceStats {
  totalTemplates: number
  freeTemplates: number
  premiumTemplates: number
  totalDownloads: number
  totalReviews: number
  averageRating: number
  categories: CategoryWithCount[]
}