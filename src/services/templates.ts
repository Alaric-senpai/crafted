"use server"

import { APPWRITE_CONFIG } from '@/lib/appwrite'
import { CreateAdminClient, CreateClientSession } from '@/lib/clients'
import { Template, TemplateWithAuthor, TemplateFilters, PaginationMeta } from '@/types'
import { ID, Query } from 'node-appwrite'
import { withRetry } from '@/lib/helpers'

export async function createTemplate(templateData: Omit<Template, '$id' | '$createdAt' | '$updatedAt' | 'rating' | 'reviewsCount' | 'downloadsCount'>) {
  try {
    const { databases, storage } = await CreateClientSession()
    return await withRetry(() => databases.createDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.templates,
      ID.unique(),
      {
        ...templateData,
        rating: 0,
        reviewsCount: 0,
        downloadsCount: 0,
      }
    ), 3, 1000, 'createTemplate')
  } catch (error) {
    throw error
  }
}

export async function updateTemplate(templateId: string, templateData: Partial<Template>) {
  try {
    const { databases, storage } = await CreateClientSession()

    return await withRetry(() => databases.updateDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.templates,
      templateId,
      templateData
    ), 3, 1000, 'updateTemplate')
  } catch (error) {
    throw error
  }
}

export async function deleteTemplate(templateId: string) {
  try {
    const { databases, storage } = await CreateClientSession()

    return await withRetry(() => databases.deleteDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.templates,
      templateId
    ), 3, 1000, 'deleteTemplate')
  } catch (error) {
    throw error
  }
}

export async function getTemplate(templateId: string): Promise<Template | null> {
  try {
    const { databases, storage } = await CreateAdminClient()

    const template = await withRetry(() => databases.getDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.templates,
      templateId
    ), 3, 1000, 'getTemplate')
    return template as Template
  } catch (error) {
    return null
  }
}

export async function getTemplateWithDetails(templateId: string): Promise<TemplateWithAuthor | null> {
  try {

    const template = await getTemplate(templateId)
    if (!template) return null

    return template as TemplateWithAuthor
  } catch (error) {
    return null
  }
}

export async function searchTemplates(filters: TemplateFilters, limit = 12, offset = 0): Promise<{ templates: TemplateWithAuthor[], meta: PaginationMeta }> {
  try {
    const { databases, storage } = await CreateAdminClient()

    const queries = [
      Query.equal('status', 'published'),
      Query.limit(limit),
      Query.offset(offset),
    ]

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

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.templates,
      queries
    ), 3, 1000, 'searchTemplates')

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

export async function getFeaturedTemplates(limit = 6) {
  try {
    const { databases, storage } = await CreateAdminClient()

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.templates,
      [
        Query.equal('status', 'published'),
        Query.equal('featured', true),
        Query.orderDesc('rating'),
        Query.limit(limit),
      ]
    ), 3, 1000, 'getFeaturedTemplates')

    return result.documents as Template[]
  } catch (error) {
    return []
  }
}

export async function getUserTemplates(userId: string, limit = 12, offset = 0) {
  try {
    const { databases, storage } = await CreateAdminClient()

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.templates,
      [
        Query.equal('authorId', userId),
        Query.orderDesc('$createdAt'),
        Query.limit(limit),
        Query.offset(offset),
      ]
    ), 3, 1000, 'getUserTemplates')

    return {
      templates: result.documents as Template[],
      total: result.total,
    }
  } catch (error) {
    throw error
  }
}

export async function uploadTemplateFile(file: File): Promise<string> {
  try {
    const { databases, storage } = await CreateClientSession()

    const response = await withRetry(() => storage.createFile(
      APPWRITE_CONFIG.storageId,
      ID.unique(),
      file
    ), 3, 1000, 'uploadTemplateFile')
    return response.$id
  } catch (error) {
    throw error
  }
}

export async function deleteTemplateFile(fileId: string) {
  try {
    const { databases, storage } = await CreateClientSession()

    return await withRetry(() => storage.deleteFile(APPWRITE_CONFIG.storageId, fileId), 3, 1000, 'deleteTemplateFile')
  } catch (error) {
    throw error
  }
}

export async function recordDownload(templateId: string, userId: string, ipAddress?: string, userAgent?: string) {
  try {
    const { databases, storage } = await CreateClientSession()

    await withRetry(() => databases.createDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.downloads,
      ID.unique(),
      {
        userId,
        templateId,
        ipAddress,
        userAgent,
      }
    ), 3, 1000, 'recordDownload')

    const template = await getTemplate(templateId)
    if (template) {
      await updateTemplate(templateId, {
        downloadsCount: template.downloadsCount + 1,
      })
    }
  } catch (error) {
    console.error('Failed to record download:', error)
  }
}

export async function getUserDownloads(userId: string, limit = 20, offset = 0) {
  try {
    const { databases, storage } = await CreateClientSession()

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.downloads,
      [
        Query.equal('userId', userId),
        Query.orderDesc('$createdAt'),
        Query.limit(limit),
        Query.offset(offset),
      ]
    ), 3, 1000, 'getUserDownloads')

    return {
      downloads: result.documents,
      total: result.total,
    }
  } catch (error) {
    throw error
  }
}

