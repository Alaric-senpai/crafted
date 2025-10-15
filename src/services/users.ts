import { databases, storage, APPWRITE_CONFIG } from '@/lib/appwrite'
import { User, UserStats } from '@/types'
import { ID, Query } from 'node-appwrite'

export class UserService {
  // Get user by handle
  async getUserByHandle(handle: string): Promise<User | null> {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.users,
        [Query.equal('handle', handle)]
      )
      
      if (result.documents.length > 0) {
        return result.documents[0] as User
      }
      return null
    } catch (error) {
      return null
    }
  }

  // Get user by ID
  async getUserById(userId: string): Promise<User | null> {
    try {
      const user = await databases.getDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.users,
        userId
      )
      return user as User
    } catch (error) {
      return null
    }
  }

  // Update user profile
  async updateProfile(userId: string, userData: Partial<User>) {
    try {
      return await databases.updateDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.users,
        userId,
        userData
      )
    } catch (error) {
      throw error
    }
  }

  // Upload avatar
  async uploadAvatar(file: File): Promise<string> {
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

  // Get user stats
  async getUserStats(userId: string): Promise<UserStats> {
    try {
      // Get projects count
      const projectsResult = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.projects,
        [
          Query.equal('userId', userId),
          Query.equal('status', 'published'),
        ]
      )

      // Calculate total likes and views
      const projects = projectsResult.documents
      const likesCount = projects.reduce((sum, project) => sum + (project.likesCount || 0), 0)
      const viewsCount = projects.reduce((sum, project) => sum + (project.viewsCount || 0), 0)

      return {
        projectsCount: projects.length,
        likesCount,
        viewsCount,
        followersCount: 0, // TODO: Implement followers feature
      }
    } catch (error) {
      return {
        projectsCount: 0,
        likesCount: 0,
        viewsCount: 0,
        followersCount: 0,
      }
    }
  }

  // Search users
  async searchUsers(query: string, limit = 10) {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.users,
        [
          Query.search('name', query),
          Query.equal('isPublic', true),
          Query.limit(limit),
        ]
      )
      
      return result.documents as User[]
    } catch (error) {
      return []
    }
  }

  // Get featured users
  async getFeaturedUsers(limit = 6) {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.users,
        [
          Query.equal('isPublic', true),
          Query.equal('isVerified', true),
          Query.limit(limit),
          Query.orderDesc('$createdAt'),
        ]
      )
      
      return result.documents as User[]
    } catch (error) {
      return []
    }
  }
}

export const userService = new UserService()