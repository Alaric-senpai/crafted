"use server"

import { APPWRITE_CONFIG } from '@/lib/appwrite'
import { CreateAdminClient, CreateClientSession } from '@/lib/clients'
import { Project, ProjectWithUser, SearchFilters, PaginationMeta } from '@/types'
import { ID, Query } from 'node-appwrite'

export async function createProject(projectData: Omit<Project, '$id' | '$createdAt' | '$updatedAt' | 'likesCount' | 'viewsCount'>) {
  try {
    const { databases } = await CreateClientSession()

    return await databases.createDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.projects,
      ID.unique(),
      {
        ...projectData,
        likesCount: 0,
        viewsCount: 0,
      }
    )
  } catch (error) {
    throw error
  }
}

export async function updateProject(projectId: string, projectData: Partial<Project>) {
  try {
    const { databases } = await CreateClientSession()

    return await databases.updateDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.projects,
      projectId,
      projectData
    )
  } catch (error) {
    throw error
  }
}

export async function deleteProject(projectId: string) {
  try {
    const { databases } = await CreateClientSession()

    return await databases.deleteDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.projects,
      projectId
    )
  } catch (error) {
    throw error
  }
}

export async function getProject(projectId: string): Promise<Project | null> {
  try {
    const { databases } = await CreateAdminClient()

    const project = await databases.getDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.projects,
      projectId
    )
    return project as any as Project
  } catch (error) {
    return null
  }
}

export async function getUserProjects(userId: string, limit = 12, offset = 0) {
  try {
    const { databases } = await CreateAdminClient()

    const result = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.projects,
      [
        Query.equal('userId', userId),
        Query.orderDesc('$createdAt'),
        Query.limit(limit),
        Query.offset(offset),
      ]
    )

    return {
      projects: result.documents as any[] as Project[],
      total: result.total,
    }
  } catch (error) {
    throw error
  }
}

export async function searchProjects(
  filters: SearchFilters,
  limit = 12,
  offset = 0
): Promise<{ projects: ProjectWithUser[], meta: PaginationMeta }> {
  try {
    const queries = [
      Query.equal('status', 'published'),
      Query.limit(limit),
      Query.offset(offset),
    ]
    const { databases } = await CreateAdminClient()


    switch (filters.sortBy) {
      case 'newest':
        queries.push(Query.orderDesc('$createdAt'))
        break
      case 'oldest':
        queries.push(Query.orderAsc('$createdAt'))
        break
      case 'popular':
        queries.push(Query.orderDesc('likesCount'))
        break
      case 'trending':
        queries.push(Query.orderDesc('viewsCount'))
        break
      default:
        queries.push(Query.orderDesc('$createdAt'))
    }

    if (filters.tags && filters.tags.length > 0) {
      queries.push(Query.contains('tags', filters.tags))
    }

    if (filters.techStack && filters.techStack.length > 0) {
      queries.push(Query.contains('techStack', filters.techStack))
    }

    if (filters.query) {
      queries.push(Query.search('title', filters.query))
    }

    const result = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.projects,
      queries
    )

    const projects = result.documents as any[] as ProjectWithUser[]

    const meta: PaginationMeta = {
      page: Math.floor(offset / limit) + 1,
      limit,
      total: result.total,
      totalPages: Math.ceil(result.total / limit),
      hasNextPage: offset + limit < result.total,
      hasPrevPage: offset > 0,
    }

    return { projects, meta }
  } catch (error) {
    throw error
  }
}

export async function uploadImage(file: File): Promise<string> {
  try {
    const { storage } = await CreateClientSession()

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

export async function deleteImage(fileId: string) {
  const { storage } = await CreateClientSession()

  try {
    return await storage.deleteFile(APPWRITE_CONFIG.storageId, fileId)
  } catch (error) {
    throw error
  }
}

export async function incrementViews(projectId: string) {
  try {
    const project = await getProject(projectId)
    if (project) {
      return await updateProject(projectId, {
        viewsCount: project.viewsCount + 1,
      })
    }
  } catch (error) {
    console.error('Failed to increment views:', error)
  }
}

