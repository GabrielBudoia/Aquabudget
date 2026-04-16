import type { ProjectStatus, ProjectType } from '@/lib/constants'

export interface Project {
  id: string
  clientName: string
  projectName: string
  location: string
  notes: string
  type: ProjectType
  status: ProjectStatus
  flowRateM3Day: number
  waterQualityPreset: string
  selectedTechnologies: string[]
  contingencyPct: number
  totalCapex: number
  totalOpex: number
  createdAt: string
  updatedAt: string
}

export interface CreateProjectDto {
  clientName: string
  projectName: string
  location: string
  notes: string
  type: ProjectType
  flowRateM3Day: number
  waterQualityPreset: string
}

export interface UpdateProjectDto extends Partial<CreateProjectDto> {
  selectedTechnologies?: string[]
  contingencyPct?: number
  totalCapex?: number
  totalOpex?: number
  status?: ProjectStatus
}
