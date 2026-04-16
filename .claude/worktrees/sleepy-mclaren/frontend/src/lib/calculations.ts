import type { Technology } from '@/types/technology.types'

export interface CapexLineItem {
  technologyId: string
  name: string
  category: string
  capex: number
}

export interface BudgetResult {
  lineItems: CapexLineItem[]
  capexSubtotal: number
  contingencyAmount: number
  totalCapex: number
  totalOpex: number
  costBreakdown: { category: string; value: number }[]
}

/**
 * Calcula CAPEX por tecnologia individual
 * CAPEX = capexBase + (flowRateM3Day * unitCostPerM3Day)
 */
export function calcCapexForTechnology(tech: Technology, flowRateM3Day: number): number {
  return tech.capexBase + flowRateM3Day * tech.unitCostPerM3Day
}

/**
 * Calcula OPEX anual por tecnologia
 * OPEX = capexTech * opexAnnualPct
 */
export function calcOpexForTechnology(capex: number, opexAnnualPct: number): number {
  return capex * opexAnnualPct
}

/**
 * Calcula orçamento completo a partir das tecnologias selecionadas
 */
export function calcBudget(
  selectedTechnologies: Technology[],
  flowRateM3Day: number,
  contingencyPct: number
): BudgetResult {
  const lineItems: CapexLineItem[] = selectedTechnologies.map((tech) => {
    const capex = calcCapexForTechnology(tech, flowRateM3Day)
    return {
      technologyId: tech.id,
      name: tech.name,
      category: tech.category,
      capex,
    }
  })

  const capexSubtotal = lineItems.reduce((sum, item) => sum + item.capex, 0)
  const contingencyAmount = capexSubtotal * (contingencyPct / 100)
  const totalCapex = capexSubtotal + contingencyAmount

  const totalOpex = selectedTechnologies.reduce((sum, tech) => {
    const capex = calcCapexForTechnology(tech, flowRateM3Day)
    return sum + calcOpexForTechnology(capex, tech.opexAnnualPct)
  }, 0)

  // Agrupamento por categoria para gráfico
  const categoryMap = new Map<string, number>()
  lineItems.forEach((item) => {
    const current = categoryMap.get(item.category) ?? 0
    categoryMap.set(item.category, current + item.capex)
  })
  // Adiciona contingência como categoria separada
  if (contingencyAmount > 0) {
    categoryMap.set('contingency', contingencyAmount)
  }
  const costBreakdown = Array.from(categoryMap.entries()).map(([category, value]) => ({
    category,
    value,
  }))

  return { lineItems, capexSubtotal, contingencyAmount, totalCapex, totalOpex, costBreakdown }
}
