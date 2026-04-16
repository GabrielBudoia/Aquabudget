import { NavLink, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LayoutDashboard, Plus, Settings2, BarChart3, FileText, Droplets } from 'lucide-react'
import { cn } from '@/lib/utils'
import { APP_NAME } from '@/lib/constants'

const navItemClass = (isActive: boolean) =>
  cn(
    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-primary text-primary-foreground'
      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
  )

/**
 * Barra lateral de navegação (desktop)
 */
export default function Sidebar({ collapsed }: { collapsed: boolean }) {
  const { t } = useTranslation('common')
  const { id } = useParams()

  const projectLinks = id
    ? [
        { to: `/projects/${id}/technologies`, label: t('nav.technologies'), Icon: Settings2 },
        { to: `/projects/${id}/budget`,       label: t('nav.budget'),       Icon: BarChart3 },
        { to: `/projects/${id}/report`,       label: t('nav.report'),       Icon: FileText  },
      ]
    : []

  return (
    <aside
      className={cn(
        'hidden md:flex flex-col border-r bg-card transition-all duration-200',
        collapsed ? 'w-16' : 'w-56'
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b px-4">
        <Droplets className="h-6 w-6 shrink-0 text-primary" />
        {!collapsed && (
          <span className="font-bold text-lg tracking-tight">{APP_NAME}</span>
        )}
      </div>

      {/* Links principais */}
      <nav className="flex flex-col gap-1 p-2 flex-1">
        <NavLink to="/" end className={({ isActive }) => navItemClass(isActive)}>
          <LayoutDashboard className="h-4 w-4 shrink-0" />
          {!collapsed && t('nav.dashboard')}
        </NavLink>
        <NavLink to="/projects/new" className={({ isActive }) => navItemClass(isActive)}>
          <Plus className="h-4 w-4 shrink-0" />
          {!collapsed && t('nav.new_project')}
        </NavLink>

        {/* Links de projeto ativo */}
        {projectLinks.length > 0 && (
          <>
            {!collapsed && (
              <p className="mt-4 mb-1 px-3 text-xs font-semibold uppercase text-muted-foreground tracking-wider">
                Projeto
              </p>
            )}
            {projectLinks.map(({ to, label, Icon }) => (
              <NavLink key={to} to={to} className={({ isActive }) => navItemClass(isActive)}>
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && label}
              </NavLink>
            ))}
          </>
        )}
      </nav>
    </aside>
  )
}
