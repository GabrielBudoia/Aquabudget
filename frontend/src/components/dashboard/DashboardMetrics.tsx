import { useTranslation } from 'react-i18next'
import { FolderOpen, TrendingUp, Euro, Zap } from 'lucide-react'
import MetricCard from '@/components/common/MetricCard'
import { formatCurrency } from '@/lib/formatters'
import type { Project } from '@/types/project.types'

interface Props {
  projects: Project[]
}

/**
 * Faixa de 4 cards de métricas do dashboard
 */
export default function DashboardMetrics({ projects }: Props) {
  const { t } = useTranslation('dashboard')

  const total = projects.length
  const active = projects.filter((p) => p.status === 'in_progress' || p.status === 'draft').length
  const withBudget = projects.filter((p) => p.totalCapex > 0)
  const avgCapex = withBudget.length
    ? Math.round(withBudget.reduce((s, p) => s + p.totalCapex, 0) / withBudget.length)
    : 0
  const avgOpex = withBudget.length
    ? Math.round(withBudget.reduce((s, p) => s + p.totalOpex, 0) / withBudget.length)
    : 0

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard
        title={t('metrics.total_projects')}
        value={total}
        Icon={FolderOpen}
      />
      <MetricCard
        title={t('metrics.active_projects')}
        value={active}
        Icon={TrendingUp}
        iconColor="text-blue-500"
      />
      <MetricCard
        title={t('metrics.avg_capex')}
        value={avgCapex ? formatCurrency(avgCapex) : '—'}
        Icon={Euro}
        iconColor="text-green-500"
      />
      <MetricCard
        title={t('metrics.avg_opex')}
        value={avgOpex ? formatCurrency(avgOpex) : '—'}
        subtitle="/ano"
        Icon={Zap}
        iconColor="text-yellow-500"
      />
    </div>
  )
}
