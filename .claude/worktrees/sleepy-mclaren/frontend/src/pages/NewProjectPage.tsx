import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useQuery, useMutation } from '@tanstack/react-query'
import { CheckCircle2, ChevronLeft, ChevronRight, Loader2, Droplets } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { SEOHead } from '@/components/seo/SEOHead'
import { useToast } from '@/hooks/use-toast'
import { Toaster } from '@/components/ui/toaster'

import { listTechnologies } from '@/api/technologies'
import { createProject } from '@/api/projects'
import { useProjectStore } from '@/store/projectStore'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/utils'
import type { TechnologyResponse, WaterSourceType } from '@/types'

// ── Step 1 schema ─────────────────────────────────────────────────────────────

const step1Schema = z.object({
  name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres').max(200),
  location: z.string().optional(),
  projectType: z.enum(['INDUSTRIAL', 'MUNICIPAL']),
  capacityM3PerDay: z.coerce.number().positive('Capacidade deve ser maior que 0'),
  sourceType: z.enum(['RIVER', 'GROUNDWATER', 'SEAWATER', 'WASTEWATER']),
  turbidityNtu: z.coerce.number().optional(),
  tdsMgL: z.coerce.number().optional(),
  ph: z.coerce.number().min(0).max(14).optional(),
  hardnessMgL: z.coerce.number().optional(),
  ironMgL: z.coerce.number().optional(),
  manganeseMgL: z.coerce.number().optional(),
  bacterialCount: z.coerce.number().optional(),
  temperature: z.coerce.number().optional(),
})

type Step1Data = z.infer<typeof step1Schema>

const SOURCE_TYPE_LABEL: Record<WaterSourceType, string> = {
  RIVER: 'Rio / Lago',
  GROUNDWATER: 'Água Subterrânea',
  SEAWATER: 'Água do Mar',
  WASTEWATER: 'Efluente / Residual',
}

const CATEGORY_LABEL: Record<string, string> = {
  PRETREATMENT: 'Pré-tratamento',
  PRIMARY: 'Tratamento Primário',
  SECONDARY: 'Tratamento Secundário',
  TERTIARY: 'Tratamento Terciário',
  DISINFECTION: 'Desinfeção',
  ADVANCED: 'Tratamento Avançado',
}

// ── Component ─────────────────────────────────────────────────────────────────

export function NewProjectPage() {
  const navigate = useNavigate()
  const { addProject } = useProjectStore()
  const { toast } = useToast()

  const [step, setStep] = useState<1 | 2>(1)
  const [step1Data, setStep1Data] = useState<Step1Data | null>(null)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  // ── Step 1 form ────────────────────────────────────────────────────────────

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: { projectType: 'INDUSTRIAL', sourceType: 'RIVER' },
  })

  const sourceType = watch('sourceType') as WaterSourceType

  function onStep1Submit(data: Step1Data) {
    setStep1Data(data)
    setSelectedIds(new Set())
    setStep(2)
  }

  // ── Step 2: technologies ───────────────────────────────────────────────────

  const { data: technologies = [], isLoading: loadingTech } = useQuery({
    queryKey: ['technologies', step1Data?.sourceType],
    queryFn: () => listTechnologies({ sourceType: step1Data?.sourceType }),
    enabled: step === 2 && !!step1Data,
  })

  function toggleTechnology(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  // ── Create project mutation ────────────────────────────────────────────────

  const { mutate: submitProject, isPending: creating } = useMutation({
    mutationFn: () => {
      if (!step1Data) throw new Error('Dados do projeto em falta')
      return createProject({
        name: step1Data.name,
        location: step1Data.location,
        projectType: step1Data.projectType,
        capacityM3PerDay: step1Data.capacityM3PerDay,
        waterSource: {
          sourceType: step1Data.sourceType,
          turbidityNtu: step1Data.turbidityNtu,
          tdsMgL: step1Data.tdsMgL,
          ph: step1Data.ph,
          hardnessMgL: step1Data.hardnessMgL,
          ironMgL: step1Data.ironMgL,
          manganeseMgL: step1Data.manganeseMgL,
          bacterialCount: step1Data.bacterialCount,
          temperature: step1Data.temperature,
        },
        selectedTechnologyIds: Array.from(selectedIds),
      })
    },
    onSuccess: (project) => {
      addProject({
        id: project.id,
        name: project.name,
        location: project.location,
        projectType: project.projectType,
        capacityM3PerDay: project.capacityM3PerDay,
        budgetId: project.budgetId,
        createdAt: project.createdAt,
      })
      toast({ title: 'Projeto criado com sucesso!' })
      navigate(ROUTES.BUDGET.replace(':id', project.id))
    },
    onError: (err: Error) => {
      toast({ title: 'Erro ao criar projeto', description: err.message, variant: 'destructive' })
    },
  })

  // ── Technology categories for grouping ─────────────────────────────────────

  const grouped = technologies.reduce<Record<string, TechnologyResponse[]>>((acc, tech) => {
    const cat = tech.category
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(tech)
    return acc
  }, {})

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <>
      <SEOHead
        title="Novo Projeto — Aquabudget"
        description="Crie um novo projeto de ETA e obtenha uma estimativa de custos."
        path="/projects/new"
        noIndex
      />
      <Toaster />

      <div className="max-w-3xl mx-auto">
        {/* Breadcrumb / steps */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <StepIndicator number={1} label="Dados do Projeto" active={step === 1} done={step > 1} />
          <ChevronRight className="h-4 w-4" />
          <StepIndicator number={2} label="Tecnologias" active={step === 2} done={false} />
        </div>

        {step === 1 && (
          <form onSubmit={handleSubmit(onStep1Submit)}>
            <Card>
              <CardHeader>
                <CardTitle>Dados do Projeto</CardTitle>
                <CardDescription>
                  Informações gerais e parâmetros da fonte de água
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Basic info */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1 sm:col-span-2">
                    <Label htmlFor="name">Nome do Projeto *</Label>
                    <Input id="name" {...register('name')} placeholder="ETA Industrial — Zona Norte" />
                    {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="location">Localização</Label>
                    <Input id="location" {...register('location')} placeholder="Lisboa, Portugal" />
                  </div>

                  <div className="space-y-1">
                    <Label>Tipo de Projeto *</Label>
                    <Select
                      defaultValue="INDUSTRIAL"
                      onValueChange={(v) => setValue('projectType', v as 'INDUSTRIAL' | 'MUNICIPAL')}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="INDUSTRIAL">Industrial</SelectItem>
                        <SelectItem value="MUNICIPAL">Municipal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <Label htmlFor="capacity">Capacidade (m³/dia) *</Label>
                    <Input
                      id="capacity"
                      type="number"
                      min={1}
                      step={0.1}
                      {...register('capacityM3PerDay')}
                      placeholder="10000"
                    />
                    {errors.capacityM3PerDay && (
                      <p className="text-xs text-destructive">{errors.capacityM3PerDay.message}</p>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Water source */}
                <div>
                  <h3 className="font-medium mb-4 flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-aqua-500" />
                    Fonte de Água
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1 sm:col-span-2">
                      <Label>Tipo de Fonte *</Label>
                      <Select
                        defaultValue="RIVER"
                        onValueChange={(v) => setValue('sourceType', v as WaterSourceType)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {(Object.keys(SOURCE_TYPE_LABEL) as WaterSourceType[]).map((k) => (
                            <SelectItem key={k} value={k}>
                              {SOURCE_TYPE_LABEL[k]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <NumericField
                      id="turbidity"
                      label="Turbidez (NTU)"
                      {...register('turbidityNtu')}
                      error={errors.turbidityNtu?.message}
                    />
                    <NumericField
                      id="tds"
                      label="TDS (mg/L)"
                      {...register('tdsMgL')}
                      error={errors.tdsMgL?.message}
                    />
                    <NumericField
                      id="ph"
                      label="pH"
                      step="0.1"
                      min="0"
                      max="14"
                      {...register('ph')}
                      error={errors.ph?.message}
                    />
                    <NumericField
                      id="hardness"
                      label="Dureza (mg/L)"
                      {...register('hardnessMgL')}
                      error={errors.hardnessMgL?.message}
                    />
                    <NumericField
                      id="iron"
                      label="Ferro (mg/L)"
                      step="0.01"
                      {...register('ironMgL')}
                      error={errors.ironMgL?.message}
                    />
                    <NumericField
                      id="manganese"
                      label="Manganês (mg/L)"
                      step="0.01"
                      {...register('manganeseMgL')}
                      error={errors.manganeseMgL?.message}
                    />
                    <NumericField
                      id="bacterial"
                      label="Contagem Bacteriana (UFC/mL)"
                      {...register('bacterialCount')}
                      error={errors.bacterialCount?.message}
                    />
                    <NumericField
                      id="temperature"
                      label="Temperatura (°C)"
                      step="0.1"
                      {...register('temperature')}
                      error={errors.temperature?.message}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end mt-6">
              <Button type="submit" size="lg">
                Seguinte: Selecionar Tecnologias
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        )}

        {step === 2 && step1Data && (
          <div>
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>Selecionar Tecnologias</CardTitle>
                    <CardDescription>
                      Tecnologias disponíveis para fonte:{' '}
                      <strong>{SOURCE_TYPE_LABEL[sourceType]}</strong>
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">
                    {selectedIds.size} selecionada{selectedIds.size !== 1 ? 's' : ''}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent>
                {loadingTech ? (
                  <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-aqua-500" />
                  </div>
                ) : technologies.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    Nenhuma tecnologia disponível para este tipo de fonte.
                  </p>
                ) : (
                  <div className="space-y-6">
                    {Object.entries(grouped).map(([category, techs]) => (
                      <div key={category}>
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                          {CATEGORY_LABEL[category] ?? category}
                        </h3>
                        <div className="grid gap-2">
                          {techs.map((tech) => {
                            const selected = selectedIds.has(tech.id)
                            return (
                              <button
                                key={tech.id}
                                type="button"
                                onClick={() => toggleTechnology(tech.id)}
                                className={cn(
                                  'w-full text-left rounded-lg border p-4 transition-all',
                                  selected
                                    ? 'border-aqua-500 bg-aqua-50 ring-1 ring-aqua-500'
                                    : 'border-border hover:border-aqua-300 hover:bg-aqua-50/30'
                                )}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex-1 min-w-0">
                                    <p className="font-medium text-sm">{tech.name}</p>
                                    {tech.description && (
                                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                        {tech.description}
                                      </p>
                                    )}
                                    <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
                                      <span>
                                        CAPEX base: ${tech.baseCostPerM3PerDay.toFixed(2)}/m³·dia
                                      </span>
                                      <span>Energia: {tech.energyKwhPerM3} kWh/m³</span>
                                    </div>
                                  </div>
                                  {selected && (
                                    <CheckCircle2 className="h-5 w-5 text-aqua-600 shrink-0 mt-0.5" />
                                  )}
                                </div>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Voltar
              </Button>

              <Button
                size="lg"
                disabled={selectedIds.size === 0 || creating}
                onClick={() => submitProject()}
              >
                {creating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Criar Projeto e Calcular Orçamento
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

// ── Helper components ─────────────────────────────────────────────────────────

function StepIndicator({
  number,
  label,
  active,
  done,
}: {
  number: number
  label: string
  active: boolean
  done: boolean
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors',
          done
            ? 'bg-aqua-600 text-white'
            : active
              ? 'bg-aqua-100 text-aqua-700 border-2 border-aqua-500'
              : 'bg-muted text-muted-foreground'
        )}
      >
        {done ? <CheckCircle2 className="h-4 w-4" /> : number}
      </div>
      <span className={cn('text-sm', active ? 'font-medium text-foreground' : '')}>{label}</span>
    </div>
  )
}

function NumericField({
  id,
  label,
  error,
  step = '1',
  min,
  max,
  ...rest
}: {
  id: string
  label: string
  error?: string
  step?: string
  min?: string
  max?: string
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-1">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type="number" step={step} min={min} max={max} {...rest} />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
