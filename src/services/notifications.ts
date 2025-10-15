import { databases, APPWRITE_CONFIG } from '@/lib/appwrite'
import { Notification, NotificationWithUser } from '@/types'
import { ID, Query } from 'node-appwrite'

export class NotificationService {
  // Create new notification
  async createNotification(notificationData: Omit<Notification, '$id' | '$createdAt'>) {
    try {
      return await databases.createDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.notifications,
        ID.unique(),
        notificationData
      )
    } catch (error) {
      throw error
    }
  }

  // Update notification
  async updateNotification(notificationId: string, notificationData: Partial<Notification>) {
    try {
      return await databases.updateDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.notifications,
        notificationId,
        notificationData
      )
    } catch (error) {
      throw error
    }
  }

  // Delete notification
  async deleteNotification(notificationId: string) {
    try {
      return await databases.deleteDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.notifications,
        notificationId
      )
    } catch (error) {
      throw error
    }
  }

  // Get user notifications
  async getUserNotifications(
    userId: string,
    limit = 20,
    offset = 0,
    unreadOnly = false
  ): Promise<{ notifications: NotificationWithUser[], total: number, unreadCount: number }> {
    try {
      const queries = [
        Query.equal('userId', userId),
        Query.orderDesc('$createdAt'),
        Query.limit(limit),
        Query.offset(offset),
      ]
      
      if (unreadOnly) {
        queries.push(Query.equal('isRead', false))
      }
      
      const [notificationsResult, unreadResult] = await Promise.all([
        databases.listDocuments(
          APPWRITE_CONFIG.databaseId,
          APPWRITE_CONFIG.collections.notifications,
          queries
        ),
        databases.listDocuments(
          APPWRITE_CONFIG.databaseId,
          APPWRITE_CONFIG.collections.notifications,
          [
            Query.equal('userId', userId),
            Query.equal('isRead', false),
          ]
        ),
      ])
      
      // TODO: Add user data to notifications
      const notifications = notificationsResult.documents as NotificationWithUser[]
      
      return {
        notifications,
        total: notificationsResult.total,
        unreadCount: unreadResult.total,
      }
    } catch (error) {
      throw error
    }
  }

  // Mark notification as read
  async markAsRead(notificationId: string) {
    try {
      return await this.updateNotification(notificationId, {
        isRead: true,
      })
    } catch (error) {
      throw error
    }
  }

  // Mark all user notifications as read
  async markAllAsRead(userId: string) {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.notifications,
        [
          Query.equal('userId', userId),
          Query.equal('isRead', false),
        ]
      )
      
      const updatePromises = result.documents.map(notification =>
        this.markAsRead(notification.$id)
      )
      
      return await Promise.all(updatePromises)
    } catch (error) {
      throw error
    }
  }

  // Get unread count for user
  async getUnreadCount(userId: string): Promise<number> {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.notifications,
        [
          Query.equal('userId', userId),
          Query.equal('isRead', false),
        ]
      )
      
      return result.total
    } catch (error) {
      return 0
    }
  }

  // Create specific notification types
  async notifyLike(userId: string, fromUserId: string, projectId: string, projectTitle: string) {
    return this.createNotification({
      userId,
      type: 'like',
      title: 'New Like',
      message: `Someone liked your project "${projectTitle}"`,
      actionUrl: `/project/${projectId}`,
      isRead: false,
      relatedId: projectId,
      fromUserId,
    })
  }

  async notifyComment(userId: string, fromUserId: string, projectId: string, projectTitle: string) {
    return this.createNotification({
      userId,
      type: 'comment',
      title: 'New Comment',
      message: `Someone commented on your project "${projectTitle}"`,
      actionUrl: `/project/${projectId}`,
      isRead: false,
      relatedId: projectId,
      fromUserId,
    })
  }

  async notifyFollow(userId: string, fromUserId: string, fromUserName: string) {
    return this.createNotification({
      userId,
      type: 'follow',
      title: 'New Follower',
      message: `${fromUserName} started following you`,
      actionUrl: `/@${fromUserName}`,
      isRead: false,
      relatedId: fromUserId,
      fromUserId,
    })
  }

  async notifyProjectFeatured(userId: string, projectId: string, projectTitle: string) {
    return this.createNotification({
      userId,
      type: 'project_featured',
      title: 'Project Featured',
      message: `Your project "${projectTitle}" has been featured!`,
      actionUrl: `/project/${projectId}`,
      isRead: false,
      relatedId: projectId,
    })
  }

  async notifyTemplateApproved(userId: string, templateId: string, templateName: string) {
    return this.createNotification({
      userId,
      type: 'template_approved',
      title: 'Template Approved',
      message: `Your template "${templateName}" has been approved and is now live!`,
      actionUrl: `/marketplace/${templateId}`,
      isRead: false,
      relatedId: templateId,
    })
  }

  async notifyTemplateRejected(userId: string, templateId: string, templateName: string, reason?: string) {
    return this.createNotification({
      userId,
      type: 'template_rejected',
      title: 'Template Rejected',
      message: `Your template "${templateName}" was rejected. ${reason || 'Please review our guidelines and resubmit.'}`,
      actionUrl: `/dashboard/templates/${templateId}`,
      isRead: false,
      relatedId: templateId,
    })
  }
}

export const notificationService = new NotificationService()
