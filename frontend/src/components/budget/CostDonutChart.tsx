import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useTranslation } from 'react-i18next'
import { formatCurrency } from '@/lib/formatters'
import type { BudgetResult } from '@/lib/calculations'

const CATEGORY_COLORS: Record<string, string> = {
  filtration:   '#0898f0',
  disinfection: '#0060a5',
  biological:   '#32b2ff',
  sludge:       '#094571',
  contingency:  '#f59e0b',
}

const DEFAULT_COLOR = '#94a3b8'

interface Props {
  result: BudgetResult
}

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { name: string; value: number }[] }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-card px-3 py-2 shadow-md text-sm">
        <p className="font-semibold">{payload[0].name}</p>
        <p className="text-primary">{formatCurrency(payload[0].value)}</p>
      </div>
    )
  }
  return null
}

/**
 * Gráfico de donut com distribuição de CAPEX por categoria
 */
export default function CostDonutChart({ result }: Props) {
  const { t } = useTranslation('budget')

  const categoryLabels: Record<string, string> = {
    filtration:   t('categories.filtration'),
    disinfection: t('categories.disinfection'),
    biological:   t('categories.biological'),
    sludge:       t('categories.sludge'),
    contingency:  t('categories.contingency'),
  }

  const data = result.costBreakdown.map((item) => ({
    name: categoryLabels[item.category] ?? item.category,
    value: item.value,
    color: CATEGORY_COLORS[item.category] ?? DEFAULT_COLOR,
  }))

  if (data.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-muted-foreground text-sm">
        {t('chart.title')} — sem dados
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-muted-foreground">{t('chart.title')}</p>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => <span className="text-xs text-foreground">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
