"use server"

import { APPWRITE_CONFIG } from '@/lib/appwrite'
import { Review, ReviewWithUser } from '@/types'
import { ID, Query } from 'node-appwrite'
import { CreateAdminClient, CreateClientSession } from '@/lib/clients'
import { updateTemplate } from './templates'
import { withRetry } from '@/lib/helpers'

export async function createReview(reviewData: Omit<Review, '$id' | '$createdAt' | '$updatedAt' | 'helpful'>) {
  try {
    const { databases } = await CreateClientSession()
    const review = await withRetry(() => databases.createDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.reviews,
      ID.unique(),
      {
        ...reviewData,
        helpful: 0,
      }
    ), 3, 1000, 'createReview')

    await updateTemplateRating(reviewData.templateId)

    return review
  } catch (error) {
    throw error
  }
}

export async function updateReview(reviewId: string, reviewData: Partial<Review>) {
  try {
    const { databases } = await CreateClientSession()

    const review = await withRetry(() => databases.updateDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.reviews,
      reviewId,
      reviewData
    ), 3, 1000, 'updateReview')

    if (reviewData.rating !== undefined) {
      const originalReview = await getReview(reviewId)
      if (originalReview) {
        await updateTemplateRating(originalReview.templateId)
      }
    }

    return review
  } catch (error) {
    throw error
  }
}

export async function deleteReview(reviewId: string) {
  try {
    const { databases } = await CreateClientSession()

    const review = await getReview(reviewId)

    const result = await withRetry(() => databases.deleteDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.reviews,
      reviewId
    ), 3, 1000, 'deleteReview')

    if (review) {
      await updateTemplateRating(review.templateId)
    }

    return result
  } catch (error) {
    throw error
  }
}

export async function getReview(reviewId: string): Promise<Review | null> {
  try {
    const { databases } = await CreateAdminClient()

    const review = await withRetry(() => databases.getDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.reviews,
      reviewId
    ), 3, 1000, 'getReview')
    return review as any as Review
  } catch (error) {
    return null
  }
}

export async function getTemplateReviews(templateId: string, limit = 10, offset = 0): Promise<{ reviews: ReviewWithUser[], total: number }> {
  try {
    const { databases } = await CreateAdminClient()

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.reviews,
      [
        Query.equal('templateId', templateId),
        Query.orderDesc('$createdAt'),
        Query.limit(limit),
        Query.offset(offset),
      ]
    ), 3, 1000, 'getTemplateReviews')

    const reviews = result.documents as any as ReviewWithUser[]

    return {
      reviews,
      total: result.total,
    }
  } catch (error) {
    throw error
  }
}

export async function getUserReviews(userId: string, limit = 10, offset = 0): Promise<{ reviews: Review[], total: number }> {
  try {
    const { databases } = await CreateAdminClient()

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.reviews,
      [
        Query.equal('userId', userId),
        Query.orderDesc('$createdAt'),
        Query.limit(limit),
        Query.offset(offset),
      ]
    ), 3, 1000, 'getUserReviews')

    return {
      reviews: result.documents as any as Review[],
      total: result.total,
    }
  } catch (error) {
    throw error
  }
}

export async function getUserTemplateReview(userId: string, templateId: string): Promise<Review | null> {
  try {
    const { databases } = await CreateClientSession()

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.reviews,
      [
        Query.equal('userId', userId),
        Query.equal('templateId', templateId),
      ]
    ), 3, 1000, 'getUserTemplateReview')

    if (result.documents.length > 0) {
      return result.documents[0] as any as Review
    }
    return null
  } catch (error) {
    return null
  }
}

async function updateTemplateRating(templateId: string) {
  try {
    const { databases } = await CreateClientSession()

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.reviews,
      [
        Query.equal('templateId', templateId),
      ]
    ), 3, 1000, 'updateTemplateRating')

    const reviews = result.documents as any as Review[]
    const reviewsCount = reviews.length

    if (reviewsCount === 0) {
      await updateTemplate(templateId, {
        rating: 0,
        reviewsCount: 0,
      })
      return
    }

    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0)
    const averageRating = totalRating / reviewsCount

    await updateTemplate(templateId, {
      rating: Math.round(averageRating * 10) / 10,
      reviewsCount,
    })
  } catch (error) {
    console.error('Failed to update template rating:', error)
  }
}

export async function markReviewHelpful(reviewId: string) {
  try {
    const review = await getReview(reviewId)
    if (review) {
      await updateReview(reviewId, {
        helpful: review.helpful + 1,
      })
    }
  } catch (error) {
    throw error
  }
}

