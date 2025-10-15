import { databases, storage, APPWRITE_CONFIG } from '@/lib/appwrite'
import { Project, ProjectWithUser, SearchFilters, PaginationMeta } from '@/types'
import { ID, Query } from 'node-appwrite'

export class ProjectService {
  // Create new project
  async createProject(projectData: Omit<Project, '$id' | '$createdAt' | '$updatedAt' | 'likesCount' | 'viewsCount'>) {
    try {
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

  // Update project
  async updateProject(projectId: string, projectData: Partial<Project>) {
    try {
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

  // Delete project
  async deleteProject(projectId: string) {
    try {
      return await databases.deleteDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.projects,
        projectId
      )
    } catch (error) {
      throw error
    }
  }

  // Get project by ID
  async getProject(projectId: string): Promise<Project | null> {
    try {
      const project = await databases.getDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.projects,
        projectId
      )
      return project as Project
    } catch (error) {
      return null
    }
  }

  // Get user projects
  async getUserProjects(userId: string, limit = 12, offset = 0) {
    try {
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
        projects: result.documents as Project[],
        total: result.total,
      }
    } catch (error) {
      throw error
    }
  }

  // Search projects with filters
  async searchProjects(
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

      // Add sorting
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

      // Add filters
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

      // TODO: Add user data to projects
      const projects = result.documents as ProjectWithUser[]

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

  // Upload project image
  async uploadImage(file: File): Promise<string> {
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

  // Delete image
  async deleteImage(fileId: string) {
    try {
      return await storage.deleteFile(APPWRITE_CONFIG.storageId, fileId)
    } catch (error) {
      throw error
    }
  }

  // Increment project views
  async incrementViews(projectId: string) {
    try {
      const project = await this.getProject(projectId)
      if (project) {
        return await this.updateProject(projectId, {
          viewsCount: project.viewsCount + 1,
        })
      }
    } catch (error) {
      // Fail silently for view tracking
      console.error('Failed to increment views:', error)
    }
  }
}

export const projectService = new ProjectService()