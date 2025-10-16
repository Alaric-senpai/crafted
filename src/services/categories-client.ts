"use client"

import * as server from './categories'
import { Category, CategoryWithCount } from '@/types'

export async function getAllCategories(): Promise<Category[]> {
    return await server.getAllCategories()
}

export async function getCategoriesWithCounts(): Promise<CategoryWithCount[]> {
    return await server.getCategoriesWithCounts()
}

export async function getCategory(categoryId: string) {
    return await server.getCategory(categoryId)
}

export async function getParentCategories() {
    return await server.getParentCategories()
}

export async function getSubcategories(parentId: string) {
    return await server.getSubcategories(parentId)
}

export const categoryService = {
    getAllCategories,
    getCategoriesWithCounts,
    getCategory,
    getParentCategories,
    getSubcategories,
}
