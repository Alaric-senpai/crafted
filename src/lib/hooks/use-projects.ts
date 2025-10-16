"use client"

import { useState, useEffect, useCallback } from 'react'
import { Project, ProjectWithUser, SearchFilters, PaginationMeta } from '@/types'
import * as projectService from '@/services/projects-client'
import { toast } from 'sonner'

export function useProjects(filters?: SearchFilters) {
  const [projects, setProjects] = useState<ProjectWithUser[]>([])
  const [loading, setLoading] = useState(true)
  const [meta, setMeta] = useState<PaginationMeta | null>(null)

  const fetchProjects = useCallback(async (page = 1, limit = 12) => {
    try {
      setLoading(true)
      const offset = (page - 1) * limit
      const result = await projectService.searchProjects(filters || {}, limit, offset)

      setProjects(result.projects)
      setMeta(result.meta)
    } catch (error) {
      toast.error('Failed to fetch projects')
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchProjects()
  }, [fetchProjects])

  return {
    projects,
    loading,
    meta,
    refetch: fetchProjects,
  }
}

export function useUserProjects(userId: string) {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)

  const fetchUserProjects = async (limit = 12, offset = 0) => {
    try {
      setLoading(true)
      const result = await projectService.getUserProjects(userId, limit, offset)

      setProjects(result.projects)
      setTotal(result.total)
    } catch (error) {
      toast.error('Failed to fetch projects')
      console.error('Error fetching user projects:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (userId) {
      fetchUserProjects()
    }
  }, [userId])

  return {
    projects,
    loading,
    total,
    refetch: fetchUserProjects,
  }
}

export function useProject(projectId: string) {
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true)
        const projectData = await projectService.getProject(projectId)
        setProject(projectData)

        // Increment views
        if (projectData) {
          projectService.incrementViews(projectId)
        }
      } catch (error) {
        toast.error('Failed to fetch project')
        console.error('Error fetching project:', error)
      } finally {
        setLoading(false)
      }
    }

    if (projectId) {
      fetchProject()
    }
  }, [projectId])

  return {
    project,
    loading,
  }
}