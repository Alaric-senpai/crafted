"use client"

import { useState, useEffect, useCallback } from 'react'
import { Template, TemplateWithAuthor, TemplateFilters, PaginationMeta } from '@/types'
import * as templateService from '@/services/templates-client'
import { toast } from 'sonner'

export function useTemplates(filters?: TemplateFilters) {
  const [templates, setTemplates] = useState<TemplateWithAuthor[]>([])
  const [loading, setLoading] = useState(true)
  const [meta, setMeta] = useState<PaginationMeta | null>(null)

  const fetchTemplates = useCallback(async (page = 1, limit = 12) => {
    try {
      setLoading(true)
      const offset = (page - 1) * limit
      const result = await templateService.searchTemplates(filters || {}, limit, offset)

      setTemplates(result.templates)
      setMeta(result.meta)
    } catch (error) {
      toast.error('Failed to fetch templates')
      console.error('Error fetching templates:', error)
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchTemplates()
  }, [fetchTemplates])

  return {
    templates,
    loading,
    meta,
    refetch: fetchTemplates,
  }
}

export function useTemplate(templateId: string) {
  const [template, setTemplate] = useState<TemplateWithAuthor | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTemplate = async () => {
      try {
        setLoading(true)
        const templateData = await templateService.getTemplateWithDetails(templateId)
        setTemplate(templateData)
      } catch (error) {
        toast.error('Failed to fetch template')
        console.error('Error fetching template:', error)
      } finally {
        setLoading(false)
      }
    }

    if (templateId) {
      fetchTemplate()
    }
  }, [templateId])

  return {
    template,
    loading,
  }
}

export function useFeaturedTemplates() {
  const [templates, setTemplates] = useState<Template[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeaturedTemplates = async () => {
      try {
        setLoading(true)
        const templatesData = await templateService.getFeaturedTemplates()
        setTemplates(templatesData)
      } catch (error) {
        console.error('Error fetching featured templates:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedTemplates()
  }, [])

  return {
    templates,
    loading,
  }
}

export function useUserTemplates(userId: string) {
  const [templates, setTemplates] = useState<Template[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)

  const fetchUserTemplates = async (limit = 12, offset = 0) => {
    try {
      setLoading(true)
      const result = await templateService.getUserTemplates(userId, limit, offset)

      setTemplates(result.templates)
      setTotal(result.total)
    } catch (error) {
      toast.error('Failed to fetch templates')
      console.error('Error fetching user templates:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (userId) {
      fetchUserTemplates()
    }
  }, [userId])

  return {
    templates,
    loading,
    total,
    refetch: fetchUserTemplates,
  }
}

export function useTemplateDownload() {
  const [downloading, setDownloading] = useState(false)

  const downloadTemplate = async (templateId: string, userId: string) => {
    try {
      setDownloading(true)
      await templateService.recordDownload(templateId, userId)
      toast.success('Download recorded successfully')
    } catch (error) {
      toast.error('Failed to record download')
      console.error('Error recording download:', error)
    } finally {
      setDownloading(false)
    }
  }

  return {
    downloading,
    downloadTemplate,
  }
}
