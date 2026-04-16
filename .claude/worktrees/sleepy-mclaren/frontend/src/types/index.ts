// Tipos base alinhados com o OpenAPI spec do backend

export type WaterSourceType = 'RIVER' | 'GROUNDWATER' | 'SEAWATER' | 'WASTEWATER'
export type ProjectType = 'INDUSTRIAL' | 'MUNICIPAL'
export type TechnologyCategory =
  | 'PRETREATMENT'
  | 'PRIMARY'
  | 'SECONDARY'
  | 'TERTIARY'
  | 'DISINFECTION'
  | 'ADVANCED'

// ── Requests ──────────────────────────────────────────────────────────────────

export interface WaterSourceRequest {
  sourceType: WaterSourceType
  turbidityNtu?: number
  tdsMgL?: number
  ph?: number
  hardnessMgL?: number
  ironMgL?: number
  manganeseMgL?: number
  bacterialCount?: number
  temperature?: number
}

export interface ProjectCreateRequest {
  name: string
  location?: string
  projectType: ProjectType
  capacityM3PerDay: number
  waterSource: WaterSourceRequest
  selectedTechnologyIds: string[]
}

export interface BudgetCalculateRequest {
  contingencyPercent?: number
  electricityRatePerKwh?: number
  operatingDaysPerYear?: number
  plantUtilizationFactor?: number
}

export interface BudgetExportRequest {
  projectId: string
}

// ── Responses ─────────────────────────────────────────────────────────────────

export interface WaterSourceResponse {
  id: string
  sourceType: WaterSourceType
  turbidityNtu?: number
  tdsMgL?: number
  ph?: number
  hardnessMgL?: number
  ironMgL?: number
  manganeseMgL?: number
  bacterialCount?: number
  temperature?: number
}

export interface TechnologyResponse {
  id: string
  name: string
  category: TechnologyCategory
  baseCostPerM3PerDay: number
  energyKwhPerM3: number
  chemicalCostPerM3: number
  description: string
  applicableSources: WaterSourceType[]
}

export interface ProjectResponse {
  id: string
  name: string
  location?: string
  projectType: ProjectType
  capacityM3PerDay: number
  waterSource: WaterSourceResponse
  selectedTechnologies: TechnologyResponse[]
  budgetId?: string
  createdAt: string
  updatedAt: string
}

export interface BudgetLineResponse {
  id: string
  technologyName: string
  technologyCategory: TechnologyCategory
  quantity: number
  unitCost: number
  subtotalCapex: number
  annualOpex: number
  category: string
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

export interface ErrorResponse {
  status: number
  error: string
  message: string
  timestamp: string
  fieldErrors?: Record<string, string>
}

// ── Store local ───────────────────────────────────────────────────────────────

/** Entrada leve guardada em localStorage para popular o dashboard sem API de listagem */
export interface ProjectSummary {
  id: string
  name: string
  location?: string
  projectType: ProjectType
  capacityM3PerDay: number
  budgetId?: string
  createdAt: string
}
