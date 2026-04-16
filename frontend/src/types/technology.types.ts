import type { TechnologyCategory } from '@/lib/constants'
import type { ProjectType } from '@/lib/constants'

export interface Technology {
  id: string
  name: string
  description: string
  category: TechnologyCategory
  applicableTypes: ProjectType[]
  unitCostPerM3Day: number
  capexBase: number
  opexAnnualPct: number
  icon: string
}
