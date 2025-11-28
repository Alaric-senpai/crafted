"use client"

import * as server from './users'
import { User, UserStats } from '@/types'

export async function getUserByHandle(handle: string): Promise<User | null> {
    return await server.getUserByHandle(handle)
}

export async function getUserStats(userId: string): Promise<UserStats> {
    return await server.getUserStats(userId)
}

export async function getFeaturedUsers(limit = 6) {
    return await server.getFeaturedUsers(limit)
}

export async function getCurrentUser(): Promise<User | null> {
    return await server.getCurrentUser()
}

export async function getCurrentSession() {
    return await server.getCurrentSession()
}

export const userService = {
    getUserByHandle,
    getUserStats,
    getFeaturedUsers,
    getCurrentUser,
    getCurrentSession,
}
