import { create } from 'zustand'
import { calcBudget } from '@/lib/calculations'
import type { Technology } from '@/types/technology.types'
import type { BudgetResult } from '@/lib/calculations'
import { CONTINGENCY_DEFAULT } from '@/lib/constants'

interface Scenario {
  id: string
  label: string
  selectedTechnologyIds: string[]
  contingencyPct: number
  result: BudgetResult | null
}

interface BudgetStoreState {
  projectId: string | null
  flowRateM3Day: number
  allTechnologies: Technology[]
  selectedTechnologyIds: string[]
  contingencyPct: number
  scenarios: Scenario[]
  activeScenarioId: string | null

  // Ações
  init: (projectId: string, flowRate: number, selectedIds: string[], contingency: number) => void
  setTechnologies: (technologies: Technology[]) => void
  toggleTechnology: (id: string) => void
  setContingency: (pct: number) => void
  saveScenario: (label: string) => void
  setActiveScenario: (id: string) => void
  reset: () => void

  // Seletores derivados
  getResult: () => BudgetResult
}

const EMPTY_RESULT: BudgetResult = {
  lineItems: [],
  capexSubtotal: 0,
  contingencyAmount: 0,
  totalCapex: 0,
  totalOpex: 0,
  costBreakdown: [],
}

export const useBudgetStore = create<BudgetStoreState>((set, get) => ({
  projectId: null,
  flowRateM3Day: 0,
  allTechnologies: [],
  selectedTechnologyIds: [],
  contingencyPct: CONTINGENCY_DEFAULT,
  scenarios: [],
  activeScenarioId: null,

  init: (projectId, flowRate, selectedIds, contingency) =>
    set({
      projectId,
      flowRateM3Day: flowRate,
      selectedTechnologyIds: selectedIds,
      contingencyPct: contingency,
      scenarios: [],
      activeScenarioId: null,
    }),

  setTechnologies: (technologies) => set({ allTechnologies: technologies }),

  toggleTechnology: (id) =>
    set((s) => ({
      selectedTechnologyIds: s.selectedTechnologyIds.includes(id)
        ? s.selectedTechnologyIds.filter((t) => t !== id)
        : [...s.selectedTechnologyIds, id],
    })),

  setContingency: (pct) => set({ contingencyPct: pct }),

  saveScenario: (label) => {
    const s = get()
    const selected = s.allTechnologies.filter((t) =>
      s.selectedTechnologyIds.includes(t.id)
    )
    const result = calcBudget(selected, s.flowRateM3Day, s.contingencyPct)
    const scenario: Scenario = {
      id: `scenario-${crypto.randomUUID().slice(0, 6)}`,
      label,
      selectedTechnologyIds: [...s.selectedTechnologyIds],
      contingencyPct: s.contingencyPct,
      result,
    }
    set((state) => ({ scenarios: [...state.scenarios, scenario] }))
  },

  setActiveScenario: (id) => set({ activeScenarioId: id }),

  reset: () =>
    set({
      projectId: null,
      flowRateM3Day: 0,
      selectedTechnologyIds: [],
      contingencyPct: CONTINGENCY_DEFAULT,
      scenarios: [],
      activeScenarioId: null,
    }),

  getResult: () => {
    const s = get()
    if (!s.flowRateM3Day || s.allTechnologies.length === 0) return EMPTY_RESULT
    const selected = s.allTechnologies.filter((t) =>
      s.selectedTechnologyIds.includes(t.id)
    )
    return calcBudget(selected, s.flowRateM3Day, s.contingencyPct)
  },
}))
