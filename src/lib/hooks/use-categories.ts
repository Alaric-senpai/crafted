"use client"

import { useState, useEffect } from 'react'
import { Category, CategoryWithCount } from '@/types'
import { categoryService } from '@/services/categories'
import { toast } from 'sonner'

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true)
        const categoriesData = await categoryService.getAllCategories()
        setCategories(categoriesData)
      } catch (error) {
        toast.error('Failed to fetch categories')
        console.error('Error fetching categories:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  return {
    categories,
    loading,
  }
}

export function useCategoriesWithCounts() {
  const [categories, setCategoriesWithCounts] = useState<CategoryWithCount[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategoriesWithCounts = async () => {
      try {
        setLoading(true)
        const categoriesData = await categoryService.getCategoriesWithCounts()
        setCategoriesWithCounts(categoriesData)
      } catch (error) {
        console.error('Error fetching categories with counts:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCategoriesWithCounts()
  }, [])

  return {
    categories,
    loading,
  }
}

export function useCategory(categoryId: string) {
  const [category, setCategory] = useState<Category | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        setLoading(true)
        const categoryData = await categoryService.getCategory(categoryId)
        setCategory(categoryData)
      } catch (error) {
        console.error('Error fetching category:', error)
      } finally {
        setLoading(false)
      }
    }

    if (categoryId) {
      fetchCategory()
    }
  }, [categoryId])

  return {
    category,
    loading,
  }
}

export function useParentCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchParentCategories = async () => {
      try {
        setLoading(true)
        const categoriesData = await categoryService.getParentCategories()
        setCategories(categoriesData)
      } catch (error) {
        console.error('Error fetching parent categories:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchParentCategories()
  }, [])

  return {
    categories,
    loading,
  }
}

export function useSubcategories(parentId: string) {
  const [subcategories, setSubcategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSubcategories = async () => {
      try {
        setLoading(true)
        const subcategoriesData = await categoryService.getSubcategories(parentId)
        setSubcategories(subcategoriesData)
      } catch (error) {
        console.error('Error fetching subcategories:', error)
      } finally {
        setLoading(false)
      }
    }

    if (parentId) {
      fetchSubcategories()
    }
  }, [parentId])

  return {
    subcategories,
    loading,
  }
}
