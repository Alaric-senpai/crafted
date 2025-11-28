"use client"

import * as server from './auth'

export async function getCurrentUser() {
    return await server.getCurrentUser()
}

export async function login(email: string, password: string) {
    return await server.login(email, password)
}

export async function createAccount(email: string, password: string, name: string) {
    return await server.createAccount(email, password, name)
}

export async function logout() {
    return await server.logout()
}

export async function createUserProfile(userData: { userId: string; email: string; name: string; handle: string }) {
    return await server.createUserProfile(userData)
}

export async function isHandleAvailable(handle: string): Promise<boolean> {
    return await server.isHandleAvailable(handle)
}

export const authService = {
    getCurrentUser,
    login,
    createAccount,
    logout,
    createUserProfile,
    isHandleAvailable,
}
