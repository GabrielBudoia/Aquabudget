import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import DashboardMetrics from '@/components/dashboard/DashboardMetrics'
import ProjectTable from '@/components/dashboard/ProjectTable'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { useProjects } from '@/hooks/useProjects'
import { SEOHead } from '@/components/seo/SEOHead'
import { FAQJsonLd } from '@/components/seo/FAQJsonLd'

/**
 * Página principal — lista de projetos e métricas
 */
export default function DashboardPage() {
  const { t } = useTranslation('dashboard')
  const { t: tc } = useTranslation('common')
  const navigate = useNavigate()
  const { data: projects = [], isLoading, isError } = useProjects()

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex h-64 items-center justify-center text-destructive">
        {tc('errors.generic')}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <SEOHead
        title="Dashboard — Aquabudget | Orçamentação de ETAs"
        description="Gerencie os seus projetos de orçamentação para Estações de Tratamento de Água. Veja métricas, crie novos projetos e exporte relatórios em PDF."
        path="/"
      />
      <FAQJsonLd />

      {/* Cabeçalho */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-muted-foreground">{t('subtitle')}</p>
        </div>
        <Button onClick={() => navigate('/projects/new')} className="gap-2">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">{tc('nav.new_project', { ns: 'common' })}</span>
        </Button>
      </div>

      {/* Métricas */}
      <DashboardMetrics projects={projects} />

      {/* Tabela de projetos */}
      <ProjectTable
        projects={projects}
        onNewProject={() => navigate('/projects/new')}
      />
    </div>
  )
}
