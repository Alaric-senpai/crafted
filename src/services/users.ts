"use server"

import { APPWRITE_CONFIG } from '@/lib/appwrite'
import { CreateAdminClient, CreateClientSession } from '@/lib/clients'
import { User, UserStats } from '@/types'
import { ID, Models, Query } from 'node-appwrite'
import chalk from 'chalk'
import { getSession } from '@/lib/cookies/cookies'
export async function getUserByHandle(handle: string): Promise<User | null> {
  try {
    const { databases } = await CreateAdminClient()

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

export async function getUserById(userId: string): Promise<User | null> {
  try {
    const { databases } = await CreateAdminClient()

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

export async function updateProfile(userId: string, userData: Partial<User>) {
  try {
    const { databases } = await CreateClientSession()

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

export async function uploadAvatar(file: File): Promise<string> {
  try {
    const { storage } = await CreateAdminClient()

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

export async function getUserStats(userId: string): Promise<UserStats> {
  try {
    const { databases } = await CreateClientSession()

    const projectsResult = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.projects,
      [
        Query.equal('userId', userId),
        Query.equal('status', 'published'),
      ]
    )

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

export async function getFeaturedUsers(limit = 6) {
  try {
    const { databases } = await CreateAdminClient()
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


export async function getCurrentUser(): Promise<User | null> {
  try {
    const { accounts, databases } = await CreateClientSession()

    const session = await accounts.get()

    if (session) {
      const user = await databases.getDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.users,
        session.$id
      )
      return user as User
    }
    return null
  } catch (error) {
    return null
  }
}

export async function getCurrentSession():Promise<Models.Session | null> {
  try {
    
    const { accounts } = await CreateClientSession()

    let sessionId:string;

    const letr = await getSession()

    if(letr){
      sessionId = letr
    }else{
      sessionId = 'current'
    }

    const session = await accounts.getSession(sessionId)

    console.dir(chalk.green("Session active", session))
    
    if(session.$id){
      return session
    }
    return null


  } catch (error) {
    return null
  }
}