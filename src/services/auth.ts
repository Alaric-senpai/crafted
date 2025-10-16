
"use server"
import { CreateAdminClient, CreateClientSession } from '@/lib/clients'
import { User } from '@/types'
import { ID, Query } from 'node-appwrite'
import { APPWRITE_CONFIG } from '@/lib/appwrite'
import { generateHandle } from '@/lib/utils'

export async function createAccount(email: string, password: string, name: string) {
  const { accounts: account } = await CreateAdminClient()
  try {
    const newAccount = await account.create(
      ID.unique(),
      email,
      password,
      name
    )

    if (newAccount) {
      await createUserProfile({
        userId: newAccount.$id,
        email: newAccount.email,
        name: newAccount.name,
        handle: generateHandle(name),
      })

      return login(email, password)
    }
  } catch (error) {
    throw error
  }
}

export async function login(email: string, password: string) {
  const { accounts: account } = await CreateAdminClient()
  try {
    return await account.createEmailPasswordSession(email, password)
  } catch (error) {
    throw error
  }
}

export async function getCurrentUser() {
  try {
    let cli = await CreateClientSession()

    if (cli === null) {
      cli = await CreateAdminClient()
    }

    const currentAccount = await (cli as any).accounts.get()

    if (currentAccount) {
      const userProfile = await (cli as any).databases.listDocuments(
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

export async function logout() {
  const { accounts: account } = await CreateAdminClient()
  try {
    return await account.deleteSession('current')
  } catch (error) {
    throw error
  }
}

export async function createUserProfile(userData: { userId: string; email: string; name: string; handle: string }) {
  try {
    const { databases } = await CreateAdminClient()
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
        role: 'client',
      }
    )
  } catch (error) {
    throw error
  }
}



export async function isHandleAvailable(handle: string): Promise<boolean> {
  try {
    const { databases } = await CreateAdminClient()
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

// Note: we intentionally do NOT export a single object from a "use server" module.
// Export each async function directly (above). Client-side code should import
// client-safe helpers from `src/services/auth-client.ts`.