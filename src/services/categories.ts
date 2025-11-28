"use server"

import { APPWRITE_CONFIG } from '@/lib/appwrite'
import { CreateAdminClient, CreateClientSession } from '@/lib/clients'
import { Category, CategoryWithCount } from '@/types'
import { ID, Query } from 'node-appwrite'
import { withRetry } from '@/lib/helpers'

export async function createCategory(categoryData: Omit<Category, '$id' | '$createdAt' | '$updatedAt'>) {
  try {
    const { databases } = await CreateClientSession()
    return await withRetry(() => databases.createDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      ID.unique(),
      categoryData
    ), 3, 1000, 'createCategory')
  } catch (error) {
    throw error
  }
}

export async function updateCategory(categoryId: string, categoryData: Partial<Category>) {
  const { databases } = await CreateClientSession()

  try {
    return await withRetry(() => databases.updateDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      categoryId,
      categoryData
    ), 3, 1000, 'updateCategory')
  } catch (error) {
    throw error
  }
}

export async function deleteCategory(categoryId: string) {
  const { databases } = await CreateClientSession()

  try {
    return await withRetry(() => databases.deleteDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      categoryId
    ), 3, 1000, 'deleteCategory')
  } catch (error) {
    throw error
  }
}

export async function getCategory(categoryId: string): Promise<Category | null> {
  const { databases } = await CreateAdminClient()

  try {
    const category = await withRetry(() => databases.getDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      categoryId
    ), 3, 1000, 'getCategory')
    return category as any as Category
  } catch (error) {
    return null
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const { databases } = await CreateAdminClient()

  try {
    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      [Query.equal('slug', slug)]
    ), 3, 1000, 'getCategoryBySlug')

    if (result.documents.length > 0) {
      return result.documents[0] as any as Category
    }
    return null
  } catch (error) {
    return null
  }
}

export async function getAllCategories(): Promise<Category[]> {
  const { databases } = await CreateAdminClient()

  try {
    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      [
        Query.equal('isActive', true),
        Query.orderAsc('order'),
        Query.orderAsc('name'),
      ]
    ), 3, 1000, 'getAllCategories')

    return result.documents as any[] as Category[]
  } catch (error) {
    return []
  }
}

export async function getCategoriesWithCounts(): Promise<CategoryWithCount[]> {
  try {
    const categories = await getAllCategories()

    const categoriesWithCounts: CategoryWithCount[] = categories.map(category => ({
      ...category,
      templateCount: 0,
      subcategories: [],
    }))

    return categoriesWithCounts
  } catch (error) {
    return []
  }
}

export async function getParentCategories(): Promise<Category[]> {
  const { databases } = await CreateAdminClient()

  try {
    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      [
        Query.equal('isActive', true),
        Query.isNull('parentId'),
        Query.orderAsc('order'),
        Query.orderAsc('name'),
      ]
    ), 3, 1000, 'getParentCategories')

    return result.documents as any[] as Category[]
  } catch (error) {
    return []
  }
}

export async function getSubcategories(parentId: string): Promise<Category[]> {
  const { databases } = await CreateAdminClient()

  try {
    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      [
        Query.equal('isActive', true),
        Query.equal('parentId', parentId),
        Query.orderAsc('order'),
        Query.orderAsc('name'),
      ]
    ), 3, 1000, 'getSubcategories')

    return result.documents as any[] as Category[]
  } catch (error) {
    return []
  }
}

export async function isSlugAvailable(slug: string, excludeId?: string): Promise<boolean> {
  const { databases } = await CreateAdminClient()

  try {
    const queries = [Query.equal('slug', slug)]

    if (excludeId) {
      queries.push(Query.notEqual('$id', excludeId))
    }

    const result = await withRetry(() => databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      queries
    ), 3, 1000, 'isSlugAvailable')

    return result.documents.length === 0
  } catch (error) {
    return false
  }
}



