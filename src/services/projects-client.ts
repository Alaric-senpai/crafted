"use client"

import * as server from './projects'
import { Project, ProjectWithUser, SearchFilters, PaginationMeta } from '@/types'

export async function searchProjects(filters: SearchFilters, limit = 12, offset = 0) {
    return await server.searchProjects(filters, limit, offset)
}

export async function getProject(projectId: string) {
    return await server.getProject(projectId)
}

export async function getUserProjects(userId: string, limit = 12, offset = 0) {
    return await server.getUserProjects(userId, limit, offset)
}

export async function incrementViews(projectId: string) {
    return await server.incrementViews(projectId)
}

export const projectService = {
    searchProjects,
    getProject,
    getUserProjects,
    incrementViews,
}
