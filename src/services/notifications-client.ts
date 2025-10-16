"use client"

import * as server from './notifications'
import { NotificationWithUser } from '@/types'

export async function getUserNotifications(userId: string, limit = 20, offset = 0, unreadOnly = false) {
    return await server.getUserNotifications(userId, limit, offset, unreadOnly)
}

export async function markAsRead(notificationId: string) {
    return await server.markAsRead(notificationId)
}

export async function markAllAsRead(userId: string) {
    return await server.markAllAsRead(userId)
}

export async function getUnreadCount(userId: string) {
    return await server.getUnreadCount(userId)
}

export const notificationService = {
    getUserNotifications,
    markAsRead,
    markAllAsRead,
    getUnreadCount,
}
