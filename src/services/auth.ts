import { account, databases, APPWRITE_CONFIG } from '@/lib/appwrite'
import { User } from '@/types'
import { ID, Query } from 'node-appwrite'

export class AuthService {
  // Create user account
  async createAccount(email: string, password: string, name: string) {
    try {
      const newAccount = await account.create(ID.unique(), email, password, name)
      
      if (newAccount) {
        // Create user profile in database
        const userProfile = await this.createUserProfile({
          userId: newAccount.$id,
          email: newAccount.email,
          name: newAccount.name,
          handle: this.generateHandle(name),
        })
        
        return this.login(email, password)
      }
    } catch (error) {
      throw error
    }
  }

  // Login user
  async login(email: string, password: string) {
    try {
      return await account.createEmailPasswordSession(email, password)
    } catch (error) {
      throw error
    }
  }

  // Get current user
  async getCurrentUser() {
    try {
      const currentAccount = await account.get()
      
      if (currentAccount) {
        const userProfile = await databases.listDocuments(
          APPWRITE_CONFIG.databaseId,
          APPWRITE_CONFIG.collections.users,
          [Query.equal('userId', currentAccount.$id)]
        )
        
        if (userProfile.documents.length > 0) {
          return userProfile.documents[0] as any as User
        }
      }
      
      return null
    } catch (error) {
      return null
    }
  }

  // Logout user
  async logout() {
    try {
      return await account.deleteSession('current')
    } catch (error) {
      throw error
    }
  }

  // Create user profile in database
  async createUserProfile(userData: {
    userId: string
    email: string
    name: string
    handle: string
  }) {
    try {
      return await databases.createDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.users,
        ID.unique(),
        {
          userId: userData.userId,
          email: userData.email,
          name: userData.name,
          handle: userData.handle,
          bio: '',
          skills: [],
          isVerified: false,
          isPublic: true,
        }
      )
    } catch (error) {
      throw error
    }
  }

  // Generate unique handle from name
  generateHandle(name: string): string {
    const baseHandle = name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 15)
    
    const randomSuffix = Math.random().toString(36).substring(2, 6)
    return `${baseHandle}${randomSuffix}`
  }

  // Check if handle is available
  async isHandleAvailable(handle: string): Promise<boolean> {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.users,
        [Query.equal('handle', handle)]
      )
      
      return result.documents.length === 0
    } catch (error) {
      return false
    }
  }
}

export const authService = new AuthService()