import { databases, storage, APPWRITE_CONFIG } from '@/lib/appwrite'
import { Template, TemplateWithAuthor, TemplateFilters, PaginationMeta } from '@/types'
import { ID, Query } from 'node-appwrite'

export class TemplateService {
  // Create new template
  async createTemplate(templateData: Omit<Template, '$id' | '$createdAt' | '$updatedAt' | 'rating' | 'reviewsCount' | 'downloadsCount'>) {
    try {
      return await databases.createDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.templates,
        ID.unique(),
        {
          ...templateData,
          rating: 0,
          reviewsCount: 0,
          downloadsCount: 0,
        }
      )
    } catch (error) {
      throw error
    }
  }

  // Update template
  async updateTemplate(templateId: string, templateData: Partial<Template>) {
    try {
      return await databases.updateDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.templates,
        templateId,
        templateData
      )
    } catch (error) {
      throw error
    }
  }

  // Delete template
  async deleteTemplate(templateId: string) {
    try {
      return await databases.deleteDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.templates,
        templateId
      )
    } catch (error) {
      throw error
    }
  }

  // Get template by ID
  async getTemplate(templateId: string): Promise<Template | null> {
    try {
      const template = await databases.getDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.templates,
        templateId
      )
      return template as Template
    } catch (error) {
      return null
    }
  }

  // Get template with author and category
  async getTemplateWithDetails(templateId: string): Promise<TemplateWithAuthor | null> {
    try {
      const template = await this.getTemplate(templateId)
      if (!template) return null

      // TODO: Fetch author and category details
      // For now, return template with placeholders
      return template as TemplateWithAuthor
    } catch (error) {
      return null
    }
  }

  // Search templates with filters
  async searchTemplates(
    filters: TemplateFilters,
    limit = 12,
    offset = 0
  ): Promise<{ templates: TemplateWithAuthor[], meta: PaginationMeta }> {
    try {
      const queries = [
        Query.equal('status', 'published'),
        Query.limit(limit),
        Query.offset(offset),
      ]

      // Add sorting
      switch (filters.sortBy) {
        case 'newest':
          queries.push(Query.orderDesc('$createdAt'))
          break
        case 'oldest':
          queries.push(Query.orderAsc('$createdAt'))
          break
        case 'popular':
          queries.push(Query.orderDesc('downloadsCount'))
          break
        case 'rating':
          queries.push(Query.orderDesc('rating'))
          break
        case 'downloads':
          queries.push(Query.orderDesc('downloadsCount'))
          break
        case 'price-low':
          queries.push(Query.orderAsc('price'))
          break
        case 'price-high':
          queries.push(Query.orderDesc('price'))
          break
        default:
          queries.push(Query.orderDesc('featured'), Query.orderDesc('$createdAt'))
      }

      // Add filters
      if (filters.category) {
        queries.push(Query.equal('categoryId', filters.category))
      }

      if (filters.type && filters.type !== 'all') {
        queries.push(Query.equal('type', filters.type))
      }

      if (filters.tags && filters.tags.length > 0) {
        queries.push(Query.contains('tags', filters.tags))
      }

      if (filters.techStack && filters.techStack.length > 0) {
        queries.push(Query.contains('techStack', filters.techStack))
      }

      if (filters.priceMin !== undefined) {
        queries.push(Query.greaterThanEqual('price', filters.priceMin))
      }

      if (filters.priceMax !== undefined) {
        queries.push(Query.lessThanEqual('price', filters.priceMax))
      }

      if (filters.rating) {
        queries.push(Query.greaterThanEqual('rating', filters.rating))
      }

      if (filters.query) {
        queries.push(Query.search('name', filters.query))
      }

      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.templates,
        queries
      )

      // TODO: Add author and category data to templates
      const templates = result.documents as TemplateWithAuthor[]

      const meta: PaginationMeta = {
        page: Math.floor(offset / limit) + 1,
        limit,
        total: result.total,
        totalPages: Math.ceil(result.total / limit),
        hasNextPage: offset + limit < result.total,
        hasPrevPage: offset > 0,
      }

      return { templates, meta }
    } catch (error) {
      throw error
    }
  }

  // Get featured templates
  async getFeaturedTemplates(limit = 6) {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.templates,
        [
          Query.equal('status', 'published'),
          Query.equal('featured', true),
          Query.orderDesc('rating'),
          Query.limit(limit),
        ]
      )
      
      return result.documents as Template[]
    } catch (error) {
      return []
    }
  }

  // Get user templates
  async getUserTemplates(userId: string, limit = 12, offset = 0) {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.templates,
        [
          Query.equal('authorId', userId),
          Query.orderDesc('$createdAt'),
          Query.limit(limit),
          Query.offset(offset),
        ]
      )
      
      return {
        templates: result.documents as Template[],
        total: result.total,
      }
    } catch (error) {
      throw error
    }
  }

  // Upload template files
  async uploadTemplateFile(file: File): Promise<string> {
    try {
      const response = await storage.createFile(
        APPWRITE_CONFIG.storageId,
        ID.unique(),
        file
      )
      return response.$id
    } catch (error) {
      throw error
    }
  }

  // Delete template file
  async deleteTemplateFile(fileId: string) {
    try {
      return await storage.deleteFile(APPWRITE_CONFIG.storageId, fileId)
    } catch (error) {
      throw error
    }
  }

  // Record template download
  async recordDownload(templateId: string, userId: string, ipAddress?: string, userAgent?: string) {
    try {
      // Create download record
      await databases.createDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.downloads,
        ID.unique(),
        {
          userId,
          templateId,
          ipAddress,
          userAgent,
        }
      )

      // Increment download count
      const template = await this.getTemplate(templateId)
      if (template) {
        await this.updateTemplate(templateId, {
          downloadsCount: template.downloadsCount + 1,
        })
      }
    } catch (error) {
      console.error('Failed to record download:', error)
    }
  }

  // Get user downloads
  async getUserDownloads(userId: string, limit = 20, offset = 0) {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.downloads,
        [
          Query.equal('userId', userId),
          Query.orderDesc('$createdAt'),
          Query.limit(limit),
          Query.offset(offset),
        ]
      )
      
      return {
        downloads: result.documents,
        total: result.total,
      }
    } catch (error) {
      throw error
    }
  }
}

export const templateService = new TemplateService()
