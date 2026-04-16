export interface Scenario {
  id: string
  label: string
  selectedTechnologies: string[]
  contingencyPct: number
  totalCapex: number
  totalOpex: number
}

export interface BudgetState {
  projectId: string
  scenarios: Scenario[]
  activeScenarioId: string
}
