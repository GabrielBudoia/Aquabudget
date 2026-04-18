import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import TechnologyCard from '@/components/technology/TechnologyCard'
import CostImpactBar from '@/components/technology/CostImpactBar'
import ContingencySlider from '@/components/technology/ContingencySlider'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { useTechnologies } from '@/hooks/useTechnologies'
import { useProject, useUpdateProject } from '@/hooks/useProjects'
import { useBudgetStore } from '@/store/budgetStore'
import { useToast } from '@/hooks/use-toast'
import { TECHNOLOGY_CATEGORIES } from '@/lib/constants'
import type { TechnologyCategory } from '@/lib/constants'
import { SEOHead } from '@/components/seo/SEOHead'

/**
 * Página de configuração de tecnologias para um projeto.
 * Tecnologias selecionadas actualizam o budgetStore em tempo real.
 */
export default function TechnologyPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation('technology')
  const { t: tc } = useTranslation('common')
  const { toast } = useToast()

  const { data: project, isLoading: loadingProject } = useProject(id)
  const { data: technologies = [], isLoading: loadingTech } = useTechnologies()
  const updateProject = useUpdateProject()

  const {
    init, setTechnologies, toggleTechnology,
    selectedTechnologyIds, contingencyPct, getResult,
  } = useBudgetStore()

  // Inicializa o store quando o projecto e tecnologias estiverem prontos
  useEffect(() => {
    if (project && technologies.length > 0) {
      init(
        project.id,
        project.flowRateM3Day,
        project.selectedTechnologies,
        project.contingencyPct,
      )
      setTechnologies(technologies)
    }
  }, [project, technologies, init, setTechnologies])

  const handleSave = () => {
    const result = getResult()
    updateProject.mutate(
      {
        id,
        dto: {
          selectedTechnologies: selectedTechnologyIds,
          contingencyPct,
          totalCapex: result.totalCapex,
          totalOpex:  result.totalOpex,
          status: 'in_progress',
        },
      },
      {
        onSuccess: () => {
          toast({ title: tc('actions.save') + ' ✓' })
          navigate(`/projects/${id}/budget`)
        },
      }
    )
  }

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
    <div className="space-y-6 pb-32">
      <SEOHead
        title={`Tecnologias — ${project.projectName} | Aquabudget`}
        description="Configure as tecnologias de tratamento de água do seu projeto. Filtragem, dosagem química, UV e mais."
        path={`/projects/${id}/technologies`}
        noIndex={true}
      />

      {/* Cabeçalho */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-muted-foreground">{project.projectName} — {project.clientName}</p>
        </div>
        <Button onClick={handleSave} disabled={updateProject.isPending} className="shrink-0">
          {updateProject.isPending ? tc('loading') : tc('actions.next')} →
        </Button>
      </div>

      {/* Slider de contingência */}
      <ContingencySlider />

      {/* Grid de tecnologias por categoria */}
      <Tabs defaultValue="filtration">
        <TabsList className="flex-wrap h-auto gap-1">
          {TECHNOLOGY_CATEGORIES.map((cat) => {
            const count = technologies.filter(
              (tech) =>
                tech.category === cat &&
                tech.applicableTypes.includes(project.type) &&
                selectedTechnologyIds.includes(tech.id)
            ).length
            return (
              <TabsTrigger key={cat} value={cat} className="gap-1.5">
                {t(`categories.${cat}`)}
                {count > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {count}
                  </span>
                )}
              </TabsTrigger>
            )
          })}
        </TabsList>

        {TECHNOLOGY_CATEGORIES.map((cat: TechnologyCategory) => {
          const filtered = technologies.filter(
            (tech) =>
              tech.category === cat &&
              tech.applicableTypes.includes(project.type)
          )
          return (
            <TabsContent key={cat} value={cat} className="mt-4">
              {filtered.length === 0 ? (
                <p className="py-12 text-center text-muted-foreground">
                  {t('no_results')}
                </p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((tech) => (
                    <TechnologyCard
                      key={tech.id}
                      technology={tech}
                      selected={selectedTechnologyIds.includes(tech.id)}
                      onToggle={toggleTechnology}
                    />
                  ))}
                </div>
              )}
            </TabsContent>
          )
        })}
      </Tabs>

      {/* Barra de impacto de custo */}
      <CostImpactBar />
    </div>
  )
}
