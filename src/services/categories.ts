import { databases, APPWRITE_CONFIG } from '@/lib/appwrite'
import { Category, CategoryWithCount } from '@/types'
import { ID, Query } from 'node-appwrite'

export class CategoryService {
  // Create new category
  async createCategory(categoryData: Omit<Category, '$id' | '$createdAt' | '$updatedAt'>) {
    try {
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

  // Update category
  async updateCategory(categoryId: string, categoryData: Partial<Category>) {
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

  // Delete category
  async deleteCategory(categoryId: string) {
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

  // Get category by ID
  async getCategory(categoryId: string): Promise<Category | null> {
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

  // Get category by slug
  async getCategoryBySlug(slug: string): Promise<Category | null> {
    try {
      const result = await databases.listDocuments(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.collections.categories,
        [Query.equal('slug', slug)]
      )
      
      if (result.documents.length > 0) {
        return result.documents[0] as Category
      }
      return null
    } catch (error) {
      return null
    }
  }

  // Get all categories
  async getAllCategories(): Promise<Category[]> {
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

  // Get categories with template counts
  async getCategoriesWithCounts(): Promise<CategoryWithCount[]> {
    try {
      const categories = await this.getAllCategories()
      
      // TODO: Calculate template counts for each category
      // For now, return categories with zero counts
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

  // Get parent categories (top-level)
  async getParentCategories(): Promise<Category[]> {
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
      
      return result.documents as Category[]
    } catch (error) {
      return []
    }
  }

  // Get subcategories by parent ID
  async getSubcategories(parentId: string): Promise<Category[]> {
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
      
      return result.documents as Category[]
    } catch (error) {
      return []
    }
  }

  // Check if slug is available
  async isSlugAvailable(slug: string, excludeId?: string): Promise<boolean> {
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

  // Generate slug from name
  generateSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  }
}

export const categoryService = new CategoryService()
