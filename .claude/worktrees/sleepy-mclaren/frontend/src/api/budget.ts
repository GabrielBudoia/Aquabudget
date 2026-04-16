import type { BudgetCalculateRequest, BudgetExportRequest, BudgetResponse } from '@/types'
import { apiClient } from './client'

export async function calculateBudget(
  projectId: string,
  data?: BudgetCalculateRequest
): Promise<BudgetResponse> {
  const res = await apiClient.post<BudgetResponse>(
    `/api/projects/${projectId}/budget/calculate`,
    data ?? {}
  )
  return res.data
}

export async function getBudget(projectId: string): Promise<BudgetResponse> {
  const res = await apiClient.get<BudgetResponse>(`/api/projects/${projectId}/budget`)
  return res.data
}

export async function exportBudget(
  format: 'pdf' | 'excel',
  data: BudgetExportRequest
): Promise<Blob> {
  const res = await apiClient.post(`/api/budget/export/${format}`, data, {
    responseType: 'blob',
  })
  return res.data
}
