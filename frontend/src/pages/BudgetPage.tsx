import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import CapexOpexTable from '@/components/budget/CapexOpexTable'
import CostDonutChart from '@/components/budget/CostDonutChart'
import ScenarioComparator from '@/components/budget/ScenarioComparator'
import ExportBar from '@/components/budget/ExportBar'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { formatCurrency } from '@/lib/formatters'
import { useProject } from '@/hooks/useProjects'
import { useTechnologies } from '@/hooks/useTechnologies'
import { useBudgetStore } from '@/store/budgetStore'
import { useExport } from '@/hooks/useExport'
import { SEOHead } from '@/components/seo/SEOHead'

/**
 * Página de orçamento detalhado: CAPEX/OPEX, gráfico e comparador de cenários
 */
export default function BudgetPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation('budget')
  const { t: tc } = useTranslation('common')

  const { data: project, isLoading: loadingProject } = useProject(id)
  const { data: technologies = [], isLoading: loadingTech } = useTechnologies()

  const { init, setTechnologies, contingencyPct, getResult } = useBudgetStore()

  useEffect(() => {
    if (project && technologies.length > 0) {
      init(project.id, project.flowRateM3Day, project.selectedTechnologies, project.contingencyPct)
      setTechnologies(technologies)
    }
  }, [project, technologies, init, setTechnologies])

  const result = getResult()
  const { reportRef, exportPdf, exportExcel } = useExport(project, result)

  if (loadingProject || loadingTech) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!project) {
    return <p className="text-destructive">{tc('errors.generic')}</p>
  }

  return (
    <div className="space-y-6">
      <SEOHead
        title={`Orçamento — ${project.projectName} | Aquabudget`}
        description={`Orçamento CAPEX/OPEX para ${project.projectName}. Análise detalhada de custos por categoria com gráficos e comparador de cenários.`}
        path={`/projects/${id}/budget`}
        noIndex={true}
      />

      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-muted-foreground">{project.projectName} — {project.clientName}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate(`/projects/${id}/technologies`)}>
            ← {tc('actions.edit')}
          </Button>
          <Button onClick={() => navigate(`/projects/${id}/report`)}>
            {t('export.title')} →
          </Button>
        </div>
      </div>

      {/* Totais em destaque */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="border-primary/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">{t('capex')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{formatCurrency(result.totalCapex)}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {t('subtotal')}: {formatCurrency(result.capexSubtotal)}
              {result.contingencyAmount > 0 && (
                <> + {t('contingency', { pct: contingencyPct })}: {formatCurrency(result.contingencyAmount)}</>
              )}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">{t('opex')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{formatCurrency(result.totalOpex)}</p>
            <p className="text-xs text-muted-foreground mt-1">/ano</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabela detalhada + gráfico de donut */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CapexOpexTable result={result} contingencyPct={contingencyPct} />
        </div>
        <Card>
          <CardContent className="pt-4">
            <CostDonutChart result={result} />
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Comparador de cenários */}
      <ScenarioComparator />

      <Separator />

      {/* Barra de exportação */}
      <div ref={reportRef} className="sr-only" aria-hidden="true" />
      <ExportBar onExportPdf={exportPdf} onExportExcel={exportExcel} />
    </div>
  )
}
