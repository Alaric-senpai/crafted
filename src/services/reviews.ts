import { databases, APPWRITE_CONFIG } from '@/lib/appwrite'
import { Review, ReviewWithUser } from '@/types'
import { ID, Query } from 'node-appwrite'
import { templateService } from './templates'

export class ReviewService {
  // Create new review
  async createReview(reviewData: Omit<Review, '$id' | '$createdAt' | '$updatedAt' | 'helpful'>) {
    try {
      const review = await databases.createDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.reviews,
        ID.unique(),
        {
          ...reviewData,
          helpful: 0,
        }
      )

      // Update template rating
      await this.updateTemplateRating(reviewData.templateId)
      
      return review
    } catch (error) {
      throw error
    }
  }

  // Update review
  async updateReview(reviewId: string, reviewData: Partial<Review>) {
    try {
      const review = await databases.updateDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.reviews,
        reviewId,
        reviewData
      )

      // If rating was updated, recalculate template rating
      if (reviewData.rating !== undefined) {
        const originalReview = await this.getReview(reviewId)
        if (originalReview) {
          await this.updateTemplateRating(originalReview.templateId)
        }
      }
      
      return review
    } catch (error) {
      throw error
    }
  }

  // Delete review
  async deleteReview(reviewId: string) {
    try {
      const review = await this.getReview(reviewId)
      
      const result = await databases.deleteDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.reviews,
        reviewId
      )

      // Update template rating after deletion
      if (review) {
        await this.updateTemplateRating(review.templateId)
      }
      
      return result
    } catch (error) {
      throw error
    }
  }

  // Get review by ID
  async getReview(reviewId: string): Promise<Review | null> {
    try {
      const review = await databases.getDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.reviews,
        reviewId
      )
      return review as Review
    } catch (error) {
      return null
    }
  }

  // Get template reviews
  async getTemplateReviews(
    templateId: string,
    limit = 10,
    offset = 0
  ): Promise<{ reviews: ReviewWithUser[], total: number }> {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.reviews,
        [
          Query.equal('templateId', templateId),
          Query.orderDesc('$createdAt'),
          Query.limit(limit),
          Query.offset(offset),
        ]
      )
      
      // TODO: Add user data to reviews
      const reviews = result.documents as ReviewWithUser[]
      
      return {
        reviews,
        total: result.total,
      }
    } catch (error) {
      throw error
    }
  }

  // Get user reviews
  async getUserReviews(
    userId: string,
    limit = 10,
    offset = 0
  ): Promise<{ reviews: Review[], total: number }> {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.reviews,
        [
          Query.equal('userId', userId),
          Query.orderDesc('$createdAt'),
          Query.limit(limit),
          Query.offset(offset),
        ]
      )
      
      return {
        reviews: result.documents as Review[],
        total: result.total,
      }
    } catch (error) {
      throw error
    }
  }

  // Get user review for specific template
  async getUserTemplateReview(userId: string, templateId: string): Promise<Review | null> {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.reviews,
        [
          Query.equal('userId', userId),
          Query.equal('templateId', templateId),
        ]
      )
      
      if (result.documents.length > 0) {
        return result.documents[0] as Review
      }
      return null
    } catch (error) {
      return null
    }
  }

  // Update template rating based on reviews
  private async updateTemplateRating(templateId: string) {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.reviews,
        [
          Query.equal('templateId', templateId),
        ]
      )
      
      const reviews = result.documents as Review[]
      const reviewsCount = reviews.length
      
      if (reviewsCount === 0) {
        await templateService.updateTemplate(templateId, {
          rating: 0,
          reviewsCount: 0,
        })
        return
      }
      
      const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0)
      const averageRating = totalRating / reviewsCount
      
      await templateService.updateTemplate(templateId, {
        rating: Math.round(averageRating * 10) / 10, // Round to 1 decimal place
        reviewsCount,
      })
    } catch (error) {
      console.error('Failed to update template rating:', error)
    }
  }

  // Mark review as helpful
  async markReviewHelpful(reviewId: string) {
    try {
      const review = await this.getReview(reviewId)
      if (review) {
        await this.updateReview(reviewId, {
          helpful: review.helpful + 1,
        })
      }
    } catch (error) {
      throw error
    }
  }
}

export const reviewService = new ReviewService()
