import apiClient from './client'

export interface BudgetCalculateParams {
  contingencyPercent?: number
  electricityRatePerKwh?: number
  operatingDaysPerYear?: number
  plantUtilizationFactor?: number
}

export interface BudgetLineResponse {
  id: string
  technologyName: string
  technologyCategory: string
  quantity: number
  unitCost: number
  subtotalCapex: number
  annualOpex: number
  category: 'CAPEX' | 'OPEX'
}

export interface BudgetResponse {
  id: string
  projectId: string
  lines: BudgetLineResponse[]
  totalCapex: number
  totalAnnualOpex: number
  contingencyPercent: number
  contingencyAmount: number
  grandTotal: number
  opexToCapexRatio: number
  calculatedAt: string
}

export const budgetApi = {
  calculate: (projectId: string, params?: BudgetCalculateParams): Promise<BudgetResponse> =>
    apiClient
      .post(`/projects/${projectId}/budget/calculate`, params ?? {})
      .then((r) => r.data),

  get: (projectId: string): Promise<BudgetResponse> =>
    apiClient.get(`/projects/${projectId}/budget`).then((r) => r.data),

  exportPdf: (projectId: string): Promise<Blob> =>
    apiClient
      .post(
        '/budget/export/pdf',
        { projectId },
        { responseType: 'blob' }
      )
      .then((r) => r.data),

  exportExcel: (projectId: string): Promise<Blob> =>
    apiClient
      .post(
        '/budget/export/excel',
        { projectId },
        { responseType: 'blob' }
      )
      .then((r) => r.data),
}
