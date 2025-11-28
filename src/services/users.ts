"use server"

import { APPWRITE_CONFIG } from '@/lib/appwrite'
import { CreateAdminClient, CreateClientSession } from '@/lib/clients'
import { User, UserStats } from '@/types'
import { ID, Models, Query } from 'node-appwrite'
import chalk from 'chalk'
import { getSession } from '@/lib/cookies/cookies'
import { withRetry } from '@/lib/helpers'
export async function getUserByHandle(handle: string): Promise<User | null> {
  try {
    const { databases } = await CreateAdminClient()

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.users,
      [Query.equal('handle', handle)]
    ), 3, 1000, 'getUserByHandle')

    if (result.documents.length > 0) {
      return result.documents[0] as User
    }
    return null
  } catch (error) {
    return null
  }
}

export async function getUserById(userId: string): Promise<User | null> {
  try {
    const { databases } = await CreateAdminClient()

    const user = await withRetry(() => databases.getDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.users,
      userId
    ), 3, 1000, 'getUserById')
    return user as User
  } catch (error) {
    return null
  }
}

export async function updateProfile(userId: string, userData: Partial<User>) {
  try {
    const { databases } = await CreateClientSession()

    return await withRetry(() => databases.updateDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.users,
      userId,
      userData
    ), 3, 1000, 'updateProfile')
  } catch (error) {
    throw error
  }
}

export async function uploadAvatar(file: File): Promise<string> {
  try {
    const { storage } = await CreateAdminClient()

    const response = await withRetry(() => storage.createFile(
      APPWRITE_CONFIG.storageId,
      ID.unique(),
      file
    ), 3, 1000, 'uploadAvatar')
    return response.$id
  } catch (error) {
    throw error
  }
}

export async function getUserStats(userId: string): Promise<UserStats> {
  try {
    const { databases } = await CreateClientSession()

    const projectsResult = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.projects,
      [
        Query.equal('userId', userId),
        Query.equal('status', 'published'),
      ]
    ), 3, 1000, 'getUserStats')

    const projects = projectsResult.documents
    const likesCount = projects.reduce((sum, project) => sum + (project.likesCount || 0), 0)
    const viewsCount = projects.reduce((sum, project) => sum + (project.viewsCount || 0), 0)

    return {
      projectsCount: projects.length,
      likesCount,
      viewsCount,
      followersCount: 0,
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

export async function searchUsers(query: string, limit = 10) {
  try {
    const { databases } = await CreateAdminClient()

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.users,
      [
        Query.search('name', query),
        Query.equal('isPublic', true),
        Query.limit(limit),
      ]
    ), 3, 1000, 'searchUsers')

    return result.documents as User[]
  } catch (error) {
    return []
  }
}

export async function getFeaturedUsers(limit = 6) {
  try {
    const { databases } = await CreateAdminClient()
    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.users,
      [
        Query.equal('isPublic', true),
        Query.equal('isVerified', true),
        Query.limit(limit),
        Query.orderDesc('$createdAt'),
      ]
    ), 3, 1000, 'getFeaturedUsers')

    return result.documents as User[]
  } catch (error) {
    return []
  }
}


export async function getCurrentUser(): Promise<User | null> {
  try {
    const { accounts, databases } = await CreateClientSession()

    const session = await withRetry(() => accounts.get(), 3, 1000, 'getCurrentUser:getSession')

    if (session) {
      // Query user profile by userId field, not document ID
      const userProfile = await withRetry(() => databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.users,
        [Query.equal('userId', session.$id)]
      ), 3, 1000, 'getCurrentUser:getProfile')

      if (userProfile.documents.length > 0) {
        return userProfile.documents[0] as User
      }
    }
    return null
  } catch (error) {
    console.error('Error fetching current user:', error)
    return null
  }
}

export async function getCurrentSession(): Promise<Models.Session | null> {
  try {

    const { accounts } = await CreateClientSession()

    let sessionId: string;

    const letr = await getSession()

    if (letr) {
      sessionId = letr
    } else {
      sessionId = 'current'
    }

    const session = await withRetry(() => accounts.getSession(sessionId), 3, 1000, 'getCurrentSession')

    console.dir(chalk.green("Session active", session))

    if (session.$id) {
      return session
    }
    return null


  } catch (error) {
    return null
  }
}