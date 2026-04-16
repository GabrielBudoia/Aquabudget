import { Badge } from '@/components/ui/badge'
import { useTranslation } from 'react-i18next'
import type { ProjectStatus } from '@/lib/constants'

const STATUS_STYLES: Record<ProjectStatus, string> = {
  draft:       'bg-gray-100 text-gray-700 hover:bg-gray-100',
  in_progress: 'bg-blue-100 text-blue-700 hover:bg-blue-100',
  completed:   'bg-green-100 text-green-700 hover:bg-green-100',
  archived:    'bg-yellow-100 text-yellow-700 hover:bg-yellow-100',
}

interface Props {
  status: ProjectStatus
}

/**
 * Badge colorido para estado do projeto
 */
export default function StatusBadge({ status }: Props) {
  const { t } = useTranslation('common')
  return (
    <Badge className={STATUS_STYLES[status]}>
      {t(`status.${status}`)}
    </Badge>
  )
}
