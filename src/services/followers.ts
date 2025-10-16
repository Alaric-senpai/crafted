"use server"

import { APPWRITE_CONFIG } from '@/lib/appwrite'
import { CreateAdminClient, CreateClientSession } from '@/lib/clients'
import { Follower, FollowerWithUser } from '@/types'
import { ID, Query } from 'node-appwrite'

export async function followUser(followerId: string, followingId: string) {
  try {
    const { databases } = await CreateClientSession()
    const existing = await isFollowing(followerId, followingId)
    if (existing) {
      throw new Error('Already following this user')
    }

    return await databases.createDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.followers,
      ID.unique(),
      {
        followerId,
        followingId,
      }
    )
  } catch (error) {
    throw error
  }
}

export async function unfollowUser(followerId: string, followingId: string) {
  try {
    const { databases } = await CreateClientSession()
    const result = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.followers,
      [
        Query.equal('followerId', followerId),
        Query.equal('followingId', followingId),
      ]
    )

    if (result.documents.length > 0) {
      return await databases.deleteDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.followers,
        result.documents[0].$id
      )
    }

    throw new Error('Not following this user')
  } catch (error) {
    throw error
  }
}

export async function isFollowing(followerId: string, followingId: string): Promise<boolean> {
  try {
    const { databases } = await CreateClientSession()
    const result = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.followers,
      [
        Query.equal('followerId', followerId),
        Query.equal('followingId', followingId),
      ]
    )

    return result.documents.length > 0
  } catch (error) {
    return false
  }
}

export async function getUserFollowers(userId: string, limit = 20, offset = 0): Promise<{ followers: FollowerWithUser[], total: number }> {
  try {
    const { databases } = await CreateAdminClient()
    const result = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.followers,
      [
        Query.equal('followingId', userId),
        Query.orderDesc('$createdAt'),
        Query.limit(limit),
        Query.offset(offset),
      ]
    )

    const followers = result.documents as any[] as FollowerWithUser[]

    return {
      followers,
      total: result.total,
    }
  } catch (error) {
    throw error
  }
}

export async function getUserFollowing(userId: string, limit = 20, offset = 0): Promise<{ following: FollowerWithUser[], total: number }> {
  try {
    const { databases } = await CreateClientSession()
    const result = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.followers,
      [
        Query.equal('followerId', userId),
        Query.orderDesc('$createdAt'),
        Query.limit(limit),
        Query.offset(offset),
      ]
    )

    const following = result.documents as any[] as FollowerWithUser[]

    return {
      following,
      total: result.total,
    }
  } catch (error) {
    throw error
  }
}

export async function getFollowerCounts(userId: string): Promise<{ followers: number, following: number }> {
  try {
    const { databases } = await CreateAdminClient()
    const [followersResult, followingResult] = await Promise.all([
      databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.followers,
        [Query.equal('followingId', userId)]
      ),
      databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.followers,
        [Query.equal('followerId', userId)]
      ),
    ])

    return {
      followers: followersResult.total,
      following: followingResult.total,
    }
  } catch (error) {
    return {
      followers: 0,
      following: 0,
    }
  }
}

export async function getMutualFollowers(userId1: string, userId2: string): Promise<string[]> {
  try {
    const [user1Following, user2Following] = await Promise.all([
      getUserFollowing(userId1, 1000),
      getUserFollowing(userId2, 1000),
    ])

    const user1FollowingIds = user1Following.following.map(f => f.followingId)
    const user2FollowingIds = user2Following.following.map(f => f.followingId)

    return user1FollowingIds.filter(id => user2FollowingIds.includes(id))
  } catch (error) {
    return []
  }
}


