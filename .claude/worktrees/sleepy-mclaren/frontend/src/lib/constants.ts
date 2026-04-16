export const APP_NAME = 'Aquabudget'

export const ROUTES = {
  DASHBOARD: '/',
  NEW_PROJECT: '/projects/new',
  EDIT_PROJECT: '/projects/:id/edit',
  TECHNOLOGIES: '/projects/:id/technologies',
  BUDGET: '/projects/:id/budget',
  REPORT: '/projects/:id/report',
} as const

export const PROJECT_TYPES = ['industrial', 'municipal', 'ETAR'] as const
export type ProjectType = (typeof PROJECT_TYPES)[number]

export const PROJECT_STATUS = ['draft', 'in_progress', 'completed', 'archived'] as const
export type ProjectStatus = (typeof PROJECT_STATUS)[number]

export const TECHNOLOGY_CATEGORIES = ['filtration', 'disinfection', 'biological', 'sludge'] as const
export type TechnologyCategory = (typeof TECHNOLOGY_CATEGORIES)[number]

export const CONTINGENCY_MIN = 10
export const CONTINGENCY_MAX = 25
export const CONTINGENCY_DEFAULT = 15
