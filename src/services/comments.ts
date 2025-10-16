"use server"

import { APPWRITE_CONFIG } from '@/lib/appwrite'
import { Comment, CommentWithUser } from '@/types'
import { ID, Query } from 'node-appwrite'
import * as notificationService  from './notifications'
import { CreateAdminClient, CreateClientSession } from '@/lib/clients'

export async function createComment(commentData: Omit<Comment, '$id' | '$createdAt' | '$updatedAt' | 'likesCount' | 'isEdited'>) {
  try {
    const { databases } = await CreateClientSession()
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

    return comment
  } catch (error) {
    throw error
  }
}

export async function updateComment(commentId: string, commentData: Partial<Comment>) {
  try {
    const { databases } = await CreateClientSession()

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

export async function deleteComment(commentId: string) {
  try {
    const { databases } = await CreateClientSession()
    return await databases.deleteDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.comments,
      commentId
    )
  } catch (error) {
    throw error
  }
}

export async function getComment(commentId: string): Promise<Comment | null> {
  try {
    const { databases } = await CreateClientSession();
    const comment = await databases.getDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.comments,
      commentId
    )
    return comment as any as Comment
  } catch (error) {
    return null
  }
}

export async function getProjectComments(projectId: string, limit = 20, offset = 0): Promise<{ comments: CommentWithUser[], total: number }> {
  try {
    const { databases } = await CreateAdminClient()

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

    const comments = result.documents as any[] as CommentWithUser[]

    for (const comment of comments) {
      // attach replies
      // @ts-ignore
      comment.replies = await getCommentReplies(comment.$id)
    }

    return {
      comments,
      total: result.total,
    }
  } catch (error) {
    throw error
  }
}

export async function getCommentReplies(parentId: string): Promise<CommentWithUser[]> {
  try {
    const { databases } = await CreateAdminClient()
    const result = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.comments,
      [
        Query.equal('parentId', parentId),
        Query.orderAsc('$createdAt'),
      ]
    )

    return result.documents as any[] as CommentWithUser[]
  } catch (error) {
    return []
  }
}

export async function getUserComments(userId: string, limit = 20, offset = 0): Promise<{ comments: Comment[], total: number }> {
  try {
    const { databases } = await CreateClientSession()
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
      comments: result.documents as any[] as Comment[],
      total: result.total,
    }
  } catch (error) {
    throw error
  }
}

export async function likeComment(commentId: string) {
  try {
    const comment = await getComment(commentId)
    if (comment) {
      await updateComment(commentId, {
        likesCount: comment.likesCount + 1,
      })
    }
  } catch (error) {
    throw error
  }
}

export async function unlikeComment(commentId: string) {
  try {
    const comment = await getComment(commentId)
    if (comment && comment.likesCount > 0) {
      await updateComment(commentId, {
        likesCount: comment.likesCount - 1,
      })
    }
  } catch (error) {
    throw error
  }
}

export async function getProjectCommentCount(projectId: string): Promise<number> {
  try {
    const { databases } = await CreateClientSession()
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

export async function notifyProjectOwner(projectId: string, commenterId: string) {
  try {
    // TODO: Get project details and owner info
  } catch (error) {
    console.error('Failed to notify project owner:', error)
  }
}

