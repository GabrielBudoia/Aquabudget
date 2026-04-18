import {
  Filter, Layers, Droplets, Activity, Wind,
  Sun, FlaskConical, Zap, Gauge,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatCurrency } from '@/lib/formatters'
import type { Technology } from '@/types/technology.types'

const ICON_MAP: Record<string, React.ElementType> = {
  filter:              Filter,
  layers:              Layers,
  droplets:            Droplets,
  activity:            Activity,
  wind:                Wind,
  sun:                 Sun,
  'flask-conical':     FlaskConical,
  zap:                 Zap,
  compress:            Gauge,
  gauge:               Gauge,
}

interface Props {
  technology: Technology
  selected: boolean
  onToggle: (id: string) => void
}

/**
 * Card individual de tecnologia com checkbox de seleção
 */
export default function TechnologyCard({ technology, selected, onToggle }: Props) {
  const Icon = ICON_MAP[technology.icon] ?? Filter

  return (
    <button
      type="button"
      onClick={() => onToggle(technology.id)}
      className={cn(
        'relative flex flex-col gap-3 rounded-xl border-2 p-4 text-left transition-all hover:border-primary/50 w-full',
        selected
          ? 'border-primary bg-primary/5 shadow-sm'
          : 'border-border bg-card hover:bg-accent/30'
      )}
      aria-pressed={selected}
    >
      {/* Indicador de selecionado */}
      <div
        className={cn(
          'absolute right-3 top-3 h-5 w-5 rounded-full border-2 transition-colors',
          selected
            ? 'border-primary bg-primary'
            : 'border-muted-foreground/40 bg-background'
        )}
      >
        {selected && (
          <svg viewBox="0 0 12 12" className="h-full w-full p-0.5 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="2,6 5,9 10,3" />
          </svg>
        )}
      </div>

      {/* Ícone + nome */}
      <div className="flex items-center gap-3">
        <div className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
          selected ? 'bg-primary/10' : 'bg-muted'
        )}>
          <Icon className={cn('h-5 w-5', selected ? 'text-primary' : 'text-muted-foreground')} />
        </div>
        <p className={cn('font-semibold text-sm leading-snug', selected && 'text-primary')}>
          {technology.name}
        </p>
      </div>

      {/* Descrição */}
      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
        {technology.description}
      </p>

      {/* Custos */}
      <div className="flex items-center justify-between text-xs pt-1 border-t border-border/50">
        <span className="text-muted-foreground">
          Base: <span className="font-medium text-foreground">{formatCurrency(technology.capexBase)}</span>
        </span>
        <span className="text-muted-foreground">
          +{technology.unitCostPerM3Day}€/m³·dia
        </span>
      </div>
    </button>
  )
}
