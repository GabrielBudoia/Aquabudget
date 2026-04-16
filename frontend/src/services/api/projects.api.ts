import type { Project, CreateProjectDto, UpdateProjectDto } from '@/types/project.types'
import apiClient from './client'
import { mockProjectsApi } from '@/services/mock/projects.mock'
import { createAdapter } from '@/services/mock/adapter'

const realProjectsApi = {
  list: (): Promise<Project[]> => apiClient.get('/projects').then((r) => r.data),
  getById: (id: string): Promise<Project> => apiClient.get(`/projects/${id}`).then((r) => r.data),
  create: (payload: CreateProjectDto): Promise<Project> =>
    apiClient.post('/projects', payload).then((r) => r.data),
  update: (id: string, payload: UpdateProjectDto): Promise<Project> =>
    apiClient.put(`/projects/${id}`, payload).then((r) => r.data),
  remove: (id: string): Promise<void> => apiClient.delete(`/projects/${id}`).then(() => undefined),
}

export const projectsApi = createAdapter(realProjectsApi, mockProjectsApi)
