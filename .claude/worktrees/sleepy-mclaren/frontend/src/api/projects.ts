import type { ProjectCreateRequest, ProjectResponse } from '@/types'
import { apiClient } from './client'

export async function createProject(data: ProjectCreateRequest): Promise<ProjectResponse> {
  const res = await apiClient.post<ProjectResponse>('/api/projects', data)
  return res.data
}

export async function getProject(id: string): Promise<ProjectResponse> {
  const res = await apiClient.get<ProjectResponse>(`/api/projects/${id}`)
  return res.data
}
