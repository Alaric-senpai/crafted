"use client"

import { useState, useEffect } from 'react'
import { User, UserStats } from '@/types'
import { userService } from '@/services/users'
import { toast } from 'sonner'

export function useUser(handle: string) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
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
    }

    if (handle) {
      fetchUser()
    }
  }, [handle])

  return {
    user,
    loading,
  }
}

export function useUserStats(userId: string) {
  const [stats, setStats] = useState<UserStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        const statsData = await userService.getUserStats(userId)
        setStats(statsData)
      } catch (error) {
        console.error('Error fetching user stats:', error)
      } finally {
        setLoading(false)
      }
    }

    if (userId) {
      fetchStats()
    }
  }, [userId])

  return {
    stats,
    loading,
  }
}

export function useFeaturedUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeaturedUsers = async () => {
      try {
        setLoading(true)
        const usersData = await userService.getFeaturedUsers()
        setUsers(usersData)
      } catch (error) {
        console.error('Error fetching featured users:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedUsers()
  }, [])

  return {
    users,
    loading,
  }
}