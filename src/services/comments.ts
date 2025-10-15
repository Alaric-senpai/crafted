import { databases, APPWRITE_CONFIG } from '@/lib/appwrite'
import { Comment, CommentWithUser } from '@/types'
import { ID, Query } from 'node-appwrite'
import { notificationService } from './notifications'

export class CommentService {
  // Create new comment
  async createComment(commentData: Omit<Comment, '$id' | '$createdAt' | '$updatedAt' | 'likesCount' | 'isEdited'>) {
    try {
      const comment = await databases.createDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.comments,
        ID.unique(),
        {
          ...commentData,
          likesCount: 0,
          isEdited: false,
        }
      )

      // TODO: Notify project owner about new comment
      // await this.notifyProjectOwner(commentData.projectId, commentData.userId)
      
      return comment
    } catch (error) {
      throw error
    }
  }

  // Update comment
  async updateComment(commentId: string, commentData: Partial<Comment>) {
    try {
      // Mark as edited if content is being updated
      if (commentData.content) {
        commentData.isEdited = true
      }
      
      return await databases.updateDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.comments,
        commentId,
        commentData
      )
    } catch (error) {
      throw error
    }
  }

  // Delete comment
  async deleteComment(commentId: string) {
    try {
      // TODO: Also delete all replies to this comment
      return await databases.deleteDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.comments,
        commentId
      )
    } catch (error) {
      throw error
    }
  }

  // Get comment by ID
  async getComment(commentId: string): Promise<Comment | null> {
    try {
      const comment = await databases.getDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.comments,
        commentId
      )
      return comment as Comment
    } catch (error) {
      return null
    }
  }

  // Get project comments
  async getProjectComments(
    projectId: string,
    limit = 20,
    offset = 0
  ): Promise<{ comments: CommentWithUser[], total: number }> {
    try {
      // Get top-level comments (no parent)
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.comments,
        [
          Query.equal('projectId', projectId),
          Query.isNull('parentId'),
          Query.orderDesc('$createdAt'),
          Query.limit(limit),
          Query.offset(offset),
        ]
      )
      
      // TODO: Add user data and replies to comments
      const comments = result.documents as CommentWithUser[]
      
      // Get replies for each comment
      for (const comment of comments) {
        comment.replies = await this.getCommentReplies(comment.$id)
      }
      
      return {
        comments,
        total: result.total,
      }
    } catch (error) {
      throw error
    }
  }

  // Get comment replies
  async getCommentReplies(parentId: string): Promise<CommentWithUser[]> {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.comments,
        [
          Query.equal('parentId', parentId),
          Query.orderAsc('$createdAt'),
        ]
      )
      
      // TODO: Add user data to replies
      return result.documents as CommentWithUser[]
    } catch (error) {
      return []
    }
  }

  // Get user comments
  async getUserComments(
    userId: string,
    limit = 20,
    offset = 0
  ): Promise<{ comments: Comment[], total: number }> {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.comments,
        [
          Query.equal('userId', userId),
          Query.orderDesc('$createdAt'),
          Query.limit(limit),
          Query.offset(offset),
        ]
      )
      
      return {
        comments: result.documents as Comment[],
        total: result.total,
      }
    } catch (error) {
      throw error
    }
  }

  // Like a comment
  async likeComment(commentId: string) {
    try {
      const comment = await this.getComment(commentId)
      if (comment) {
        await this.updateComment(commentId, {
          likesCount: comment.likesCount + 1,
        })
      }
    } catch (error) {
      throw error
    }
  }

  // Unlike a comment
  async unlikeComment(commentId: string) {
    try {
      const comment = await this.getComment(commentId)
      if (comment && comment.likesCount > 0) {
        await this.updateComment(commentId, {
          likesCount: comment.likesCount - 1,
        })
      }
    } catch (error) {
      throw error
    }
  }

  // Get comment count for project
  async getProjectCommentCount(projectId: string): Promise<number> {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.comments,
        [Query.equal('projectId', projectId)]
      )
      
      return result.total
    } catch (error) {
      return 0
    }
  }

  // Private helper to notify project owner
  private async notifyProjectOwner(projectId: string, commenterId: string) {
    try {
      // TODO: Get project details and owner info
      // await notificationService.notifyComment(projectOwnerId, commenterId, projectId, projectTitle)
    } catch (error) {
      console.error('Failed to notify project owner:', error)
    }
  }
}

export const commentService = new CommentService()
