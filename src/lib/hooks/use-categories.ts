"use client"

import { useState, useEffect, useCallback } from 'react'
import { Category, CategoryWithCount } from '@/types'
import * as categoryService from '@/services/categories-client'
import { toast } from 'sonner'

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  const fetchCategories = useCallback(async () => {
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
  }, [])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  return {
    categories,
    loading,
  }
}

export function useCategoriesWithCounts() {
  const [categories, setCategoriesWithCounts] = useState<CategoryWithCount[]>([])
  const [loading, setLoading] = useState(true)

  const fetchCategoriesWithCounts = useCallback(async () => {
    try {
      setLoading(true)
      const categoriesData = await categoryService.getCategoriesWithCounts()
      setCategoriesWithCounts(categoriesData)
    } catch (error) {
      console.error('Error fetching categories with counts:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCategoriesWithCounts()
  }, [fetchCategoriesWithCounts])

  return {
    categories,
    loading,
  }
}

export function useCategory(categoryId: string) {
  const [category, setCategory] = useState<Category | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchCategory = useCallback(async () => {
    try {
      setLoading(true)
      const categoryData = await categoryService.getCategory(categoryId)
      setCategory(categoryData)
    } catch (error) {
      console.error('Error fetching category:', error)
    } finally {
      setLoading(false)
    }
  }, [categoryId])

  useEffect(() => {
    if (categoryId) {
      fetchCategory()
    }
  }, [categoryId, fetchCategory])

  return {
    category,
    loading,
  }
}

export function useParentCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  const fetchParentCategories = useCallback(async () => {
    try {
      setLoading(true)
      const categoriesData = await categoryService.getParentCategories()
      setCategories(categoriesData)
    } catch (error) {
      console.error('Error fetching parent categories:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchParentCategories()
  }, [fetchParentCategories])

  return {
    categories,
    loading,
  }
}

export function useSubcategories(parentId: string) {
  const [subcategories, setSubcategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  const fetchSubcategories = useCallback(async () => {
    try {
      setLoading(true)
      const subcategoriesData = await categoryService.getSubcategories(parentId)
      setSubcategories(subcategoriesData)
    } catch (error) {
      console.error('Error fetching subcategories:', error)
    } finally {
      setLoading(false)
    }
  }, [parentId])

  useEffect(() => {
    if (parentId) {
      fetchSubcategories()
    }
  }, [parentId, fetchSubcategories])

  return {
    subcategories,
    loading,
  }
}
