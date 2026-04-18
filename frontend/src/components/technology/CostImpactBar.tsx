import { useTranslation } from 'react-i18next'
import { TrendingUp } from 'lucide-react'
import { formatCurrency } from '@/lib/formatters'
import { useBudgetStore } from '@/store/budgetStore'

/**
 * Barra fixa no fundo que mostra o CAPEX estimado em tempo real
 */
export default function CostImpactBar() {
  const { t } = useTranslation('technology')
  const { selectedTechnologyIds, getResult } = useBudgetStore()
  const result = getResult()

  return (
    <div className="sticky bottom-0 z-20 mt-6 rounded-xl border bg-card/95 backdrop-blur p-4 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">
              {t('cost_impact.technologies_selected', { count: selectedTechnologyIds.length })}
            </p>
            <p className="text-sm font-medium">{t('cost_impact.label')}</p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-2xl font-bold text-primary">
            {formatCurrency(result.totalCapex)}
          </p>
          {result.totalOpex > 0 && (
            <p className="text-xs text-muted-foreground">
              OPEX: {formatCurrency(result.totalOpex)}/ano
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
