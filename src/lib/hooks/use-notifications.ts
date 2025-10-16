"use client"

import { useState, useEffect, useCallback } from 'react'
import { NotificationWithUser } from '@/types'
import * as notificationService from '@/services/notifications-client'
import { toast } from 'sonner'

export function useNotifications(userId: string, unreadOnly = false) {
  const [notifications, setNotifications] = useState<NotificationWithUser[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [unreadCount, setUnreadCount] = useState(0)

  const fetchNotifications = useCallback(async (limit = 20, offset = 0) => {
    try {
      setLoading(true)
      const result = await notificationService.getUserNotifications(userId, limit, offset, unreadOnly)

      setNotifications(result.notifications)
      setTotal(result.total)
      setUnreadCount(result.unreadCount)
    } catch (error) {
      toast.error('Failed to fetch notifications')
      console.error('Error fetching notifications:', error)
    } finally {
      setLoading(false)
    }
  }, [userId, unreadOnly])

  useEffect(() => {
    if (userId) {
      fetchNotifications()
    }
  }, [fetchNotifications])

  const markAsRead = useCallback(async (notificationId: string) => {
    try {
      await notificationService.markAsRead(notificationId)
      // Update local state
      setNotifications(prev =>
        prev.map(notif =>
          notif.$id === notificationId
            ? { ...notif, isRead: true }
            : notif
        )
      )
      setUnreadCount(prev => Math.max(0, prev - 1))
    } catch (error) {
      toast.error('Failed to mark notification as read')
    }
  }, [])

  const markAllAsRead = useCallback(async () => {
    try {
      await notificationService.markAllAsRead(userId)
      setNotifications(prev =>
        prev.map(notif => ({ ...notif, isRead: true }))
      )
      setUnreadCount(0)
      toast.success('All notifications marked as read')
    } catch (error) {
      toast.error('Failed to mark all notifications as read')
    }
  }, [userId])

  return {
    notifications,
    loading,
    total,
    unreadCount,
    refetch: fetchNotifications,
    markAsRead,
    markAllAsRead,
  }
}

export function useUnreadNotificationCount(userId: string) {
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null

    const fetchUnreadCount = async () => {
      try {
        setLoading(true)
        const count = await notificationService.getUnreadCount(userId)
        setUnreadCount(count)
      } catch (error) {
        console.error('Error fetching unread count:', error)
      } finally {
        setLoading(false)
      }
    }

    if (userId) {
      fetchUnreadCount()

      // Poll for updates every 30 seconds
      interval = setInterval(fetchUnreadCount, 30000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [userId])

  return {
    unreadCount,
    loading,
  }
}
