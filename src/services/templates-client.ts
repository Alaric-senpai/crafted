"use client"

import * as server from './templates'
import { Template, TemplateWithAuthor, TemplateFilters, PaginationMeta } from '@/types'

export async function searchTemplates(filters: TemplateFilters, limit = 12, offset = 0): Promise<{ templates: TemplateWithAuthor[], meta: PaginationMeta }> {
    return await server.searchTemplates(filters, limit, offset)
}

export async function getTemplateWithDetails(templateId: string) {
    return await server.getTemplateWithDetails(templateId)
}

export async function getFeaturedTemplates(limit = 6) {
    return await server.getFeaturedTemplates(limit)
}

export async function getUserTemplates(userId: string, limit = 12, offset = 0) {
    return await server.getUserTemplates(userId, limit, offset)
}

export async function recordDownload(templateId: string, userId: string, ipAddress?: string, userAgent?: string) {
    return await server.recordDownload(templateId, userId, ipAddress, userAgent)
}

export const templateService = {
    searchTemplates,
    getTemplateWithDetails,
    getFeaturedTemplates,
    getUserTemplates,
    recordDownload,
}
