import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  ArrowLeft,
  Calculator,
  Download,
  FileSpreadsheet,
  FileText,
  Loader2,
  RefreshCw,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SEOHead } from '@/components/seo/SEOHead'
import { Toaster } from '@/components/ui/toaster'
import { useToast } from '@/hooks/use-toast'

import { getProject } from '@/api/projects'
import { getBudget, calculateBudget, exportBudget } from '@/api/budget'
import { useProjectStore } from '@/store/projectStore'
import { ROUTES } from '@/lib/constants'
import { formatCurrency, formatDate, formatFlowM3Day } from '@/lib/formatters'
import type { BudgetCalculateRequest } from '@/types'

const CATEGORY_COLORS: Record<string, string> = {
  PRETREATMENT: '#0ea5e9',
  PRIMARY: '#6366f1',
  SECONDARY: '#8b5cf6',
  TERTIARY: '#06b6d4',
  DISINFECTION: '#10b981',
  ADVANCED: '#f59e0b',
  contingency: '#ef4444',
}

const CATEGORY_LABEL: Record<string, string> = {
  PRETREATMENT: 'Pré-tratamento',
  PRIMARY: 'Tratamento Primário',
  SECONDARY: 'Tratamento Secundário',
  TERTIARY: 'Terciário',
  DISINFECTION: 'Desinfeção',
  ADVANCED: 'Avançado',
  contingency: 'Contingência',
}

function formatK(value: number) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}k`
  return `$${value.toFixed(0)}`
}

export function BudgetPage() {
  const { id: projectId } = useParams<{ id: string }>()
  const { updateProject } = useProjectStore()
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const [contingency, setContingency] = useState(15)
  const [electricityRate, setElectricityRate] = useState(0.10)
  const [operatingDays, setOperatingDays] = useState(365)

  // ── Queries ────────────────────────────────────────────────────────────────

  const { data: project, isLoading: loadingProject } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => getProject(projectId!),
    enabled: !!projectId,
  })

  const {
    data: budget,
    isLoading: loadingBudget,
    isError: budgetMissing,
  } = useQuery({
    queryKey: ['budget', projectId],
    queryFn: () => getBudget(projectId!),
    enabled: !!projectId,
    retry: false,
  })

  // ── Calculate mutation ─────────────────────────────────────────────────────

  const { mutate: runCalculate, isPending: calculating } = useMutation({
    mutationFn: (params: BudgetCalculateRequest) => calculateBudget(projectId!, params),
    onSuccess: (newBudget) => {
      queryClient.setQueryData(['budget', projectId], newBudget)
      updateProject(projectId!, { budgetId: newBudget.id })
      toast({ title: 'Orçamento calculado com sucesso!' })
    },
    onError: (err: Error) => {
      toast({ title: 'Erro ao calcular', description: err.message, variant: 'destructive' })
    },
  })

  function handleCalculate() {
    runCalculate({
      contingencyPercent: contingency,
      electricityRatePerKwh: electricityRate,
      operatingDaysPerYear: operatingDays,
    })
  }

  // ── Export ─────────────────────────────────────────────────────────────────

  const { mutate: runExport, isPending: exporting } = useMutation({
    mutationFn: (format: 'pdf' | 'excel') => exportBudget(format, { projectId: projectId! }),
    onSuccess: (blob, format) => {
      const ext = format === 'pdf' ? 'pdf' : 'xlsx'
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `orcamento-${projectId}.${ext}`
      a.click()
      URL.revokeObjectURL(url)
    },
    onError: (err: Error) => {
      toast({ title: 'Erro ao exportar', description: err.message, variant: 'destructive' })
    },
  })

  // ── Chart data ─────────────────────────────────────────────────────────────

  const capexByCategory = budget
    ? [
        ...Object.entries(
          budget.lines.reduce<Record<string, number>>((acc, line) => {
            const key = line.technologyCategory
            acc[key] = (acc[key] ?? 0) + line.subtotalCapex
            return acc
          }, {})
        ).map(([name, value]) => ({ name: CATEGORY_LABEL[name] ?? name, value })),
        ...(budget.contingencyAmount > 0
          ? [{ name: 'Contingência', value: budget.contingencyAmount }]
          : []),
      ]
    : []

  const barData = budget?.lines.map((line) => ({
    name: line.technologyName.length > 18 ? line.technologyName.slice(0, 18) + '…' : line.technologyName,
    CAPEX: line.subtotalCapex,
    OPEX: line.annualOpex,
  })) ?? []

  // ── Loading state ──────────────────────────────────────────────────────────

  if (loadingProject) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-aqua-500" />
      </div>
    )
  }

  if (!project) {
    return (
      <div className="text-center py-24">
        <p className="text-muted-foreground">Projeto não encontrado.</p>
        <Button asChild className="mt-4" variant="outline">
          <Link to={ROUTES.DASHBOARD}>Voltar aos Projetos</Link>
        </Button>
      </div>
    )
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <>
      <SEOHead
        title={`Orçamento — ${project.name} | Aquabudget`}
        description="Análise detalhada de CAPEX e OPEX para o projeto de tratamento de água."
        path={ROUTES.BUDGET.replace(':id', projectId!)}
        noIndex
      />
      <Toaster />

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <Link
            to={ROUTES.DASHBOARD}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-2"
          >
            <ArrowLeft className="h-3 w-3" /> Projetos
          </Link>
          <h1 className="text-2xl font-bold">{project.name}</h1>
          <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
            {project.location && <span>{project.location}</span>}
            <span>{formatFlowM3Day(project.capacityM3PerDay)}</span>
            <Badge variant="secondary">{project.projectType}</Badge>
          </div>
        </div>

        {budget && (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={exporting}
              onClick={() => runExport('pdf')}
            >
              {exporting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <FileText className="mr-2 h-4 w-4" />
              )}
              PDF
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={exporting}
              onClick={() => runExport('excel')}
            >
              <FileSpreadsheet className="mr-2 h-4 w-4" />
              Excel
            </Button>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Parâmetros de cálculo */}
        <Card className="lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Calculator className="h-4 w-4 text-aqua-500" />
              Parâmetros do Cálculo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <Label>Contingência</Label>
                <span className="font-medium">{contingency}%</span>
              </div>
              <Slider
                min={0}
                max={50}
                step={1}
                value={[contingency]}
                onValueChange={([v]) => setContingency(v)}
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <Label>Tarifa Elétrica</Label>
                <span className="font-medium">${electricityRate.toFixed(2)}/kWh</span>
              </div>
              <Slider
                min={0.02}
                max={0.5}
                step={0.01}
                value={[electricityRate]}
                onValueChange={([v]) => setElectricityRate(v)}
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <Label>Dias de Operação/ano</Label>
                <span className="font-medium">{operatingDays} dias</span>
              </div>
              <Slider
                min={180}
                max={366}
                step={1}
                value={[operatingDays]}
                onValueChange={([v]) => setOperatingDays(v)}
              />
            </div>

            <Button
              className="w-full"
              onClick={handleCalculate}
              disabled={calculating || loadingBudget}
            >
              {calculating ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : budget ? (
                <RefreshCw className="mr-2 h-4 w-4" />
              ) : (
                <Calculator className="mr-2 h-4 w-4" />
              )}
              {budget ? 'Recalcular' : 'Calcular Orçamento'}
            </Button>

            {budget && (
              <p className="text-xs text-center text-muted-foreground">
                Calculado em {formatDate(budget.calculatedAt)}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        <div className="lg:col-span-2 space-y-6">
          {loadingBudget && (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="h-8 w-8 animate-spin text-aqua-500" />
            </div>
          )}

          {!loadingBudget && (budgetMissing || !budget) && !calculating && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <Calculator className="h-12 w-12 text-aqua-300 mb-4" />
                <h2 className="font-semibold text-lg mb-2">Sem orçamento calculado</h2>
                <p className="text-muted-foreground text-sm max-w-xs">
                  Ajuste os parâmetros à esquerda e clique em{' '}
                  <strong>Calcular Orçamento</strong> para obter a estimativa de CAPEX e OPEX.
                </p>
              </CardContent>
            </Card>
          )}

          {budget && (
            <>
              {/* KPI cards */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <KpiCard label="CAPEX Total" value={formatCurrency(budget.totalCapex)} accent />
                <KpiCard label="OPEX Anual" value={formatCurrency(budget.totalAnnualOpex)} />
                <KpiCard label="Contingência" value={formatCurrency(budget.contingencyAmount)} />
                <KpiCard
                  label="Grand Total"
                  value={formatCurrency(budget.grandTotal)}
                  accent
                />
              </div>

              {/* Tabs: gráficos + tabela */}
              <Tabs defaultValue="charts">
                <TabsList>
                  <TabsTrigger value="charts">Gráficos</TabsTrigger>
                  <TabsTrigger value="table">Linhas do Orçamento</TabsTrigger>
                </TabsList>

                <TabsContent value="charts" className="space-y-6 mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">CAPEX por Categoria</CardTitle>
                      <CardDescription>
                        Total CAPEX: {formatCurrency(budget.totalCapex)} +{' '}
                        {budget.contingencyPercent}% contingência
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={240}>
                        <PieChart>
                          <Pie
                            data={capexByCategory}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={90}
                            label={({ name, percent }) =>
                              `${name} ${(percent * 100).toFixed(0)}%`
                            }
                            labelLine={false}
                          >
                            {capexByCategory.map((_entry, i) => (
                              <Cell
                                key={i}
                                fill={
                                  Object.values(CATEGORY_COLORS)[
                                    i % Object.values(CATEGORY_COLORS).length
                                  ]
                                }
                              />
                            ))}
                          </Pie>
                          <Legend />
                          <Tooltip formatter={(v: number) => formatCurrency(v)} />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">CAPEX vs OPEX por Tecnologia</CardTitle>
                      <CardDescription>
                        Rácio OPEX/CAPEX: {(budget.opexToCapexRatio * 100).toFixed(1)}%/ano
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={barData} margin={{ left: 10, right: 10 }}>
                          <XAxis
                            dataKey="name"
                            tick={{ fontSize: 11 }}
                            interval={0}
                            angle={-30}
                            textAnchor="end"
                            height={55}
                          />
                          <YAxis tickFormatter={formatK} tick={{ fontSize: 11 }} />
                          <Tooltip formatter={(v: number) => formatCurrency(v)} />
                          <Legend />
                          <Bar dataKey="CAPEX" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="OPEX" fill="#6366f1" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="table" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Linhas do Orçamento</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b text-left text-muted-foreground">
                            <th className="pb-2 pr-4 font-medium">Tecnologia</th>
                            <th className="pb-2 pr-4 font-medium">Categoria</th>
                            <th className="pb-2 pr-4 font-medium text-right">CAPEX</th>
                            <th className="pb-2 font-medium text-right">OPEX/ano</th>
                          </tr>
                        </thead>
                        <tbody>
                          {budget.lines.map((line) => (
                            <tr key={line.id} className="border-b last:border-0">
                              <td className="py-2 pr-4">{line.technologyName}</td>
                              <td className="py-2 pr-4 text-muted-foreground">
                                {CATEGORY_LABEL[line.technologyCategory] ?? line.technologyCategory}
                              </td>
                              <td className="py-2 pr-4 text-right font-mono">
                                {formatCurrency(line.subtotalCapex)}
                              </td>
                              <td className="py-2 text-right font-mono">
                                {formatCurrency(line.annualOpex)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr className="border-t font-semibold">
                            <td colSpan={2} className="pt-3">
                              Subtotal CAPEX
                            </td>
                            <td className="pt-3 text-right font-mono">
                              {formatCurrency(budget.totalCapex - budget.contingencyAmount)}
                            </td>
                            <td className="pt-3 text-right font-mono">—</td>
                          </tr>
                          <tr>
                            <td colSpan={2} className="py-1 text-muted-foreground text-xs">
                              Contingência ({budget.contingencyPercent}%)
                            </td>
                            <td className="py-1 text-right font-mono text-xs text-muted-foreground">
                              {formatCurrency(budget.contingencyAmount)}
                            </td>
                            <td />
                          </tr>
                          <tr className="border-t font-bold text-aqua-700">
                            <td colSpan={2} className="pt-3">
                              Grand Total
                            </td>
                            <td className="pt-3 text-right font-mono">
                              {formatCurrency(budget.grandTotal)}
                            </td>
                            <td className="pt-3 text-right font-mono">
                              {formatCurrency(budget.totalAnnualOpex)}/ano
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </>
          )}
        </div>
      </div>

      {/* Technologies info */}
      {project.selectedTechnologies.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-sm">Tecnologias do Projeto</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {project.selectedTechnologies.map((tech) => (
                <Badge key={tech.id} variant="outline">
                  {tech.name}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}

function KpiCard({
  label,
  value,
  accent = false,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <Card className={accent ? 'border-aqua-200 bg-aqua-50' : ''}>
      <CardContent className="pt-4 pb-4">
        <p className="text-xs text-muted-foreground mb-1">{label}</p>
        <p className={`text-lg font-bold font-mono ${accent ? 'text-aqua-700' : ''}`}>{value}</p>
      </CardContent>
    </Card>
  )
}
