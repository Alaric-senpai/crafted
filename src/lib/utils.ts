import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatDateRelative(date: Date | string) {
  const now = new Date()
  const target = new Date(date)
  const diffInSeconds = Math.floor((now.getTime() - target.getTime()) / 1000)

  if (diffInSeconds < 60) {
    return 'just now'
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60)
  if (diffInMinutes < 60) {
    return `${diffInMinutes}m ago`
  }

  const diffInHours = Math.floor(diffInMinutes / 60)
  if (diffInHours < 24) {
    return `${diffInHours}h ago`
  }

  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays < 30) {
    return `${diffInDays}d ago`
  }

  return formatDate(date)
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export function generateUniqueId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export function getImageUrl(bucketId: string, fileId: string): string {
  return `${process.env.NEXT_APPWRITE_ENDPOINT}/storage/buckets/${bucketId}/files/${fileId}/view?project=${process.env.NEXT_APPWRITE_PROJECT_ID}`
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function truncateText(text: string, length: number): string {
  if (text.length <= length) return text
  return text.slice(0, length) + '...'
}

export function validateHandle(handle: string): { isValid: boolean; error?: string } {
  if (!handle) {
    return { isValid: false, error: 'Handle is required' }
  }

  if (handle.length < 3) {
    return { isValid: false, error: 'Handle must be at least 3 characters' }
  }

  if (handle.length > 20) {
    return { isValid: false, error: 'Handle must be less than 20 characters' }
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(handle)) {
    return { isValid: false, error: 'Handle can only contain letters, numbers, hyphens, and underscores' }
  }

  const reservedHandles = ['admin', 'api', 'www', 'mail', 'ftp', 'localhost', 'dashboard', 'auth', 'login', 'signup', 'settings', 'profile', 'discover']
  if (reservedHandles.includes(handle.toLowerCase())) {
    return { isValid: false, error: 'This handle is reserved' }
  }

  return { isValid: true }
}
export function generateHandle(name: string): string {
  const baseHandle = name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 15)
  const randomSuffix = Math.random().toString(36).substring(2, 6)
  return `${baseHandle}${randomSuffix}`
}

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}