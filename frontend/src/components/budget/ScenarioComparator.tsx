import { useTranslation } from 'react-i18next'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { formatCurrency } from '@/lib/formatters'
import { useBudgetStore } from '@/store/budgetStore'

/**
 * Comparador de cenários lado a lado
 * Guarda snapshot do estado actual como "Cenário A/B/..."
 */
export default function ScenarioComparator() {
  const { t } = useTranslation('budget')
  const { scenarios, saveScenario } = useBudgetStore()

  const labels = ['A', 'B', 'C', 'D']
  const nextLabel = labels[scenarios.length] ?? `${scenarios.length + 1}`

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">{t('scenarios.title')}</p>
        {scenarios.length < 4 && (
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() => saveScenario(`${t('scenarios.scenario_a').replace('A', nextLabel)}`)}
          >
            <Plus className="h-4 w-4" />
            {t('scenarios.save_current', { label: nextLabel })}
          </Button>
        )}
      </div>

      {scenarios.length === 0 ? (
        <p className="text-sm text-muted-foreground py-6 text-center rounded-lg border border-dashed">
          Guarde o cenário actual para comparar configurações alternativas.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {scenarios.map((scenario) => (
            <Card key={scenario.id} className="border-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">{scenario.label}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Tecnologias</p>
                  <p className="font-medium">{scenario.selectedTechnologyIds.length}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Contingência</p>
                  <p className="font-medium">{scenario.contingencyPct}%</p>
                </div>
                <Separator />
                <div>
                  <p className="text-xs text-muted-foreground">CAPEX total</p>
                  <p className="font-bold text-primary">
                    {scenario.result ? formatCurrency(scenario.result.totalCapex) : '—'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">OPEX/ano</p>
                  <p className="font-semibold">
                    {scenario.result ? formatCurrency(scenario.result.totalOpex) : '—'}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
