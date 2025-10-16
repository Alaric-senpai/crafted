"use client"

import { useState, useEffect, useCallback } from 'react'
import { User, UserStats } from '@/types'
import * as userService from '@/services/users-client'
import { toast } from 'sonner'

export function useUser(handle: string) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchUser = useCallback(async () => {
    try {
      setLoading(true)
      const userData = await userService.getUserByHandle(handle)
      setUser(userData)
    } catch (error) {
      toast.error('Failed to fetch user')
      console.error('Error fetching user:', error)
    } finally {
      setLoading(false)
    }
  }, [handle])

  useEffect(() => {
    if (handle) {
      fetchUser()
    }
  }, [handle, fetchUser])

  return {
    user,
    loading,
  }
}

export function useUserStats(userId: string) {
  const [stats, setStats] = useState<UserStats | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true)
      const statsData = await userService.getUserStats(userId)
      setStats(statsData)
    } catch (error) {
      console.error('Error fetching user stats:', error)
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    if (userId) {
      fetchStats()
    }
  }, [userId, fetchStats])

  return {
    stats,
    loading,
  }
}

export function useFeaturedUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  const fetchFeaturedUsers = useCallback(async () => {
    try {
      setLoading(true)
      const usersData = await userService.getFeaturedUsers()
      setUsers(usersData)
    } catch (error) {
      console.error('Error fetching featured users:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchFeaturedUsers()
  }, [fetchFeaturedUsers])

  return {
    users,
    loading,
  }
}