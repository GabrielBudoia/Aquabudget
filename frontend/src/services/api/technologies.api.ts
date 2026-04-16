import type { Technology } from '@/types/technology.types'
import apiClient from './client'
import { mockTechnologiesApi } from '@/services/mock/technologies.mock'
import { createAdapter } from '@/services/mock/adapter'

const realTechnologiesApi = {
  list: (): Promise<Technology[]> => apiClient.get('/technologies').then((r) => r.data),
}

export const technologiesApi = createAdapter(realTechnologiesApi, mockTechnologiesApi)
