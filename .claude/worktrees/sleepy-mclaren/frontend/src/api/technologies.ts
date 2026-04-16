import type { TechnologyCategory, TechnologyResponse, WaterSourceType } from '@/types'
import { apiClient } from './client'

export interface TechnologiesFilter {
  sourceType?: WaterSourceType
  category?: TechnologyCategory
}

export async function listTechnologies(
  filter?: TechnologiesFilter
): Promise<TechnologyResponse[]> {
  const params: Record<string, string> = {}
  if (filter?.sourceType) params.sourceType = filter.sourceType
  if (filter?.category) params.category = filter.category

  const res = await apiClient.get<TechnologyResponse[]>('/api/technologies', { params })
  return res.data
}
