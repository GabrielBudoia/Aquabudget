import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MoreHorizontal, Pencil, Trash2, BarChart3 } from 'lucide-react'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import StatusBadge from '@/components/common/StatusBadge'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import EmptyState from '@/components/common/EmptyState'
import { formatCurrency, formatFlowM3Day, formatDate } from '@/lib/formatters'
import { useDeleteProject } from '@/hooks/useProjects'
import type { Project } from '@/types/project.types'
import type { ProjectStatus, ProjectType } from '@/lib/constants'

interface Props {
  projects: Project[]
  onNewProject: () => void
}

/**
 * Tabela principal de projetos com filtros e ações
 */
export default function ProjectTable({ projects, onNewProject }: Props) {
  const { t } = useTranslation('dashboard')
  const { t: tc } = useTranslation('common')
  const navigate = useNavigate()
  const deleteProject = useDeleteProject()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'all'>('all')
  const [typeFilter, setTypeFilter] = useState<ProjectType | 'all'>('all')
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = projects.filter((p) => {
    const matchSearch =
      p.projectName.toLowerCase().includes(search.toLowerCase()) ||
      p.clientName.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || p.status === statusFilter
    const matchType = typeFilter === 'all' || p.type === typeFilter
    return matchSearch && matchStatus && matchType
  })

  const handleDelete = () => {
    if (deleteId) {
      deleteProject.mutate(deleteId, { onSuccess: () => setDeleteId(null) })
    }
  }

  if (projects.length === 0) {
    return (
      <EmptyState
        title={t('empty.title')}
        description={t('empty.description')}
        actionLabel={t('empty.action')}
        onAction={onNewProject}
      />
    )
  }

  return (
    <div className="space-y-4">
      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-2">
        <Input
          placeholder={t('filter.search_placeholder')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:max-w-xs"
        />
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as ProjectStatus | 'all')}>
          <SelectTrigger className="sm:w-44">
            <SelectValue placeholder={t('filter.all_status')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('filter.all_status')}</SelectItem>
            <SelectItem value="draft">{tc('status.draft')}</SelectItem>
            <SelectItem value="in_progress">{tc('status.in_progress')}</SelectItem>
            <SelectItem value="completed">{tc('status.completed')}</SelectItem>
            <SelectItem value="archived">{tc('status.archived')}</SelectItem>
          </SelectContent>
        </Select>
        <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as ProjectType | 'all')}>
          <SelectTrigger className="sm:w-40">
            <SelectValue placeholder={t('filter.all_types')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('filter.all_types')}</SelectItem>
            <SelectItem value="industrial">Industrial</SelectItem>
            <SelectItem value="municipal">Municipal</SelectItem>
            <SelectItem value="ETAR">ETAR</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabela */}
      <div className="rounded-lg border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('table.project')}</TableHead>
              <TableHead className="hidden md:table-cell">{t('table.client')}</TableHead>
              <TableHead className="hidden lg:table-cell">{t('table.type')}</TableHead>
              <TableHead className="hidden lg:table-cell">{t('table.flow_rate')}</TableHead>
              <TableHead>{t('table.capex')}</TableHead>
              <TableHead className="hidden md:table-cell">{t('table.status')}</TableHead>
              <TableHead className="hidden xl:table-cell">{t('table.updated')}</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((project) => (
              <TableRow
                key={project.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => navigate(`/projects/${project.id}/budget`)}
              >
                <TableCell className="font-medium">
                  <div>
                    <p className="font-semibold">{project.projectName}</p>
                    <p className="text-xs text-muted-foreground md:hidden">{project.clientName}</p>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">
                  {project.clientName}
                </TableCell>
                <TableCell className="hidden lg:table-cell">
                  <span className="rounded-full bg-aqua-100 text-aqua-800 px-2 py-0.5 text-xs font-medium">
                    {project.type}
                  </span>
                </TableCell>
                <TableCell className="hidden lg:table-cell text-muted-foreground">
                  {project.flowRateM3Day ? formatFlowM3Day(project.flowRateM3Day) : '—'}
                </TableCell>
                <TableCell>
                  {project.totalCapex > 0 ? formatCurrency(project.totalCapex) : '—'}
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <StatusBadge status={project.status} />
                </TableCell>
                <TableCell className="hidden xl:table-cell text-muted-foreground text-sm">
                  {formatDate(project.updatedAt)}
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => navigate(`/projects/${project.id}/budget`)}>
                        <BarChart3 className="mr-2 h-4 w-4" />
                        {tc('actions.view_budget')}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate(`/projects/${project.id}/technologies`)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        {tc('actions.edit')}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => setDeleteId(project.id)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        {tc('actions.delete')}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-12 text-muted-foreground">
                  {tc('no_data')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <ConfirmDialog
        open={!!deleteId}
        description={tc('confirm_delete_desc')}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        loading={deleteProject.isPending}
      />
    </div>
  )
}
