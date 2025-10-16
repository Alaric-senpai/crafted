"use server"

import { APPWRITE_CONFIG } from '@/lib/appwrite'
import { CreateAdminClient, CreateClientSession } from '@/lib/clients'
import { Category, CategoryWithCount } from '@/types'
import { ID, Query } from 'node-appwrite'

export async function createCategory(categoryData: Omit<Category, '$id' | '$createdAt' | '$updatedAt'>) {
  try {
    const { databases } = await CreateClientSession()
    return await databases.createDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      ID.unique(),
      categoryData
    )
  } catch (error) {
    throw error
  }
}

export async function updateCategory(categoryId: string, categoryData: Partial<Category>) {
  const { databases } = await CreateClientSession()

  try {
    return await databases.updateDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      categoryId,
      categoryData
    )
  } catch (error) {
    throw error
  }
}

export async function deleteCategory(categoryId: string) {
  const { databases } = await CreateClientSession()

  try {
    return await databases.deleteDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      categoryId
    )
  } catch (error) {
    throw error
  }
}

export async function getCategory(categoryId: string): Promise<Category | null> {
  const { databases } = await CreateAdminClient()

  try {
    const category = await databases.getDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      categoryId
    )
    return category as any as Category
  } catch (error) {
    return null
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const { databases } = await CreateAdminClient()

  try {
    const result = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      [Query.equal('slug', slug)]
    )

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
    const result = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      [
        Query.equal('isActive', true),
        Query.orderAsc('order'),
        Query.orderAsc('name'),
      ]
    )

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
    const result = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      [
        Query.equal('isActive', true),
        Query.isNull('parentId'),
        Query.orderAsc('order'),
        Query.orderAsc('name'),
      ]
    )

    return result.documents as any[] as Category[]
  } catch (error) {
    return []
  }
}

export async function getSubcategories(parentId: string): Promise<Category[]> {
  const { databases } = await CreateAdminClient()

  try {
    const result = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      [
        Query.equal('isActive', true),
        Query.equal('parentId', parentId),
        Query.orderAsc('order'),
        Query.orderAsc('name'),
      ]
    )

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

    const result = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.collections.categories,
      queries
    )

    return result.documents.length === 0
  } catch (error) {
    return false
  }
}



