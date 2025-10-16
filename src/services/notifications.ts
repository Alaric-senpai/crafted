"use server"

import { APPWRITE_CONFIG } from '@/lib/appwrite'
import { CreateClientSession } from '@/lib/clients'
import { Notification, NotificationWithUser } from '@/types'
import { ID, Query } from 'node-appwrite'

export async function createNotification(notificationData: Omit<Notification, '$id' | '$createdAt'>) {
  try {
    const { databases } = await CreateClientSession()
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

export async function updateNotification(notificationId: string, notificationData: Partial<Notification>) {
  try {
    const { databases } = await CreateClientSession()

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

export async function deleteNotification(notificationId: string) {
  try {
    const { databases } = await CreateClientSession()

    return await databases.deleteDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.notifications,
      notificationId
    )
  } catch (error) {
    throw error
  }
}

export async function getUserNotifications(userId: string, limit = 20, offset = 0, unreadOnly = false): Promise<{ notifications: NotificationWithUser[], total: number, unreadCount: number }> {
  try {

    const { databases } = await CreateClientSession()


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

    const notifications = notificationsResult.documents as any[] as NotificationWithUser[]

    return {
      notifications,
      total: notificationsResult.total,
      unreadCount: unreadResult.total,
    }
  } catch (error) {
    throw error
  }
}

export async function markAsRead(notificationId: string) {
  try {
    return await updateNotification(notificationId, {
      isRead: true,
    })
  } catch (error) {
    throw error
  }
}

export async function markAllAsRead(userId: string) {
  const { databases } = await CreateClientSession()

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
      markAsRead(notification.$id)
    )

    return await Promise.all(updatePromises)
  } catch (error) {
    throw error
  }
}

export async function getUnreadCount(userId: string): Promise<number> {
  try {
    const { databases } = await CreateClientSession()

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

export async function notifyLike(userId: string, fromUserId: string, projectId: string, projectTitle: string) {
  return createNotification({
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

export async function notifyComment(userId: string, fromUserId: string, projectId: string, projectTitle: string) {
  return createNotification({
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

export async function notifyFollow(userId: string, fromUserId: string, fromUserName: string) {
  return createNotification({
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

export async function notifyProjectFeatured(userId: string, projectId: string, projectTitle: string) {
  return createNotification({
    userId,
    type: 'project_featured',
    title: 'Project Featured',
    message: `Your project "${projectTitle}" has been featured!`,
    actionUrl: `/project/${projectId}`,
    isRead: false,
    relatedId: projectId,
  })
}

export async function notifyTemplateApproved(userId: string, templateId: string, templateName: string) {
  return createNotification({
    userId,
    type: 'template_approved',
    title: 'Template Approved',
    message: `Your template "${templateName}" has been approved and is now live!`,
    actionUrl: `/marketplace/${templateId}`,
    isRead: false,
    relatedId: templateId,
  })
}

export async function notifyTemplateRejected(userId: string, templateId: string, templateName: string, reason?: string) {
  return createNotification({
    userId,
    type: 'template_rejected',
    title: 'Template Rejected',
    message: `Your template "${templateName}" was rejected. ${reason || 'Please review our guidelines and resubmit.'}`,
    actionUrl: `/dashboard/templates/${templateId}`,
    isRead: false,
    relatedId: templateId,
  })
}


