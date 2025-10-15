import { databases, APPWRITE_CONFIG } from '@/lib/appwrite'
import { Follower, FollowerWithUser } from '@/types'
import { ID, Query } from 'node-appwrite'

export class FollowerService {
  // Follow a user
  async followUser(followerId: string, followingId: string) {
    try {
      // Check if already following
      const existing = await this.isFollowing(followerId, followingId)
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

  // Unfollow a user
  async unfollowUser(followerId: string, followingId: string) {
    try {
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

  // Check if user is following another user
  async isFollowing(followerId: string, followingId: string): Promise<boolean> {
    try {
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

  // Get user's followers
  async getUserFollowers(
    userId: string,
    limit = 20,
    offset = 0
  ): Promise<{ followers: FollowerWithUser[], total: number }> {
    try {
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
      
      // TODO: Add user data to followers
      const followers = result.documents as FollowerWithUser[]
      
      return {
        followers,
        total: result.total,
      }
    } catch (error) {
      throw error
    }
  }

  // Get users that a user is following
  async getUserFollowing(
    userId: string,
    limit = 20,
    offset = 0
  ): Promise<{ following: FollowerWithUser[], total: number }> {
    try {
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
      
      // TODO: Add user data to following
      const following = result.documents as FollowerWithUser[]
      
      return {
        following,
        total: result.total,
      }
    } catch (error) {
      throw error
    }
  }

  // Get follower counts for a user
  async getFollowerCounts(userId: string): Promise<{ followers: number, following: number }> {
    try {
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

  // Get mutual followers
  async getMutualFollowers(
    userId1: string,
    userId2: string
  ): Promise<string[]> {
    try {
      const [user1Following, user2Following] = await Promise.all([
        this.getUserFollowing(userId1, 1000),
        this.getUserFollowing(userId2, 1000),
      ])
      
      const user1FollowingIds = user1Following.following.map(f => f.followingId)
      const user2FollowingIds = user2Following.following.map(f => f.followingId)
      
      return user1FollowingIds.filter(id => user2FollowingIds.includes(id))
    } catch (error) {
      return []
    }
  }
}

export const followerService = new FollowerService()
