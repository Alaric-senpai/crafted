"use client"

import { createAccount as serverCreateAccount, login as serverLogin, getCurrentUser as serverGetCurrentUser, logout as serverLogout, createUserProfile as serverCreateUserProfile, isHandleAvailable as serverIsHandleAvailable } from './auth'
import { User } from '@/types'

// Client-side wrappers. These simply call the server exports. Keep names similar
// to previous `authService` object so the rest of the client code changes are minimal.

export async function getCurrentUser(): Promise<User | null> {
    return await serverGetCurrentUser()
}

export async function login(email: string, password: string) {
    return await serverLogin(email, password)
}

export async function createAccount(email: string, password: string, name: string) {
    return await serverCreateAccount(email, password, name)
}

export async function logout() {
    return await serverLogout()
}

export async function createUserProfile(data: { userId: string; email: string; name: string; handle: string }) {
    return await serverCreateUserProfile(data)
}

export async function isHandleAvailable(handle: string): Promise<boolean> {
    return await serverIsHandleAvailable(handle)
}

// Provide a default object export named `authService` to minimize changes in client files
export const authService = {
    getCurrentUser,
    login,
    createAccount,
    logout,
    createUserProfile,
    isHandleAvailable,
}
