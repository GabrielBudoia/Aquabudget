import { NavLink, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LayoutDashboard, Plus, Settings2, BarChart3, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItemClass = (isActive: boolean) =>
  cn(
    'flex flex-col items-center gap-1 p-2 text-xs font-medium transition-colors',
    isActive ? 'text-primary' : 'text-muted-foreground'
  )

/**
 * Barra de navegação inferior para mobile
 */
export default function MobileNav() {
  const { t } = useTranslation('common')
  const { id } = useParams()

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 flex border-t bg-card">
      <NavLink to="/" end className={({ isActive }) => navItemClass(isActive)} style={{ flex: 1 }}>
        <LayoutDashboard className="h-5 w-5" />
        {t('nav.dashboard')}
      </NavLink>
      <NavLink to="/projects/new" className={({ isActive }) => navItemClass(isActive)} style={{ flex: 1 }}>
        <Plus className="h-5 w-5" />
        {t('nav.new_project')}
      </NavLink>
      {id && (
        <>
          <NavLink to={`/projects/${id}/technologies`} className={({ isActive }) => navItemClass(isActive)} style={{ flex: 1 }}>
            <Settings2 className="h-5 w-5" />
            {t('nav.technologies')}
          </NavLink>
          <NavLink to={`/projects/${id}/budget`} className={({ isActive }) => navItemClass(isActive)} style={{ flex: 1 }}>
            <BarChart3 className="h-5 w-5" />
            {t('nav.budget')}
          </NavLink>
          <NavLink to={`/projects/${id}/report`} className={({ isActive }) => navItemClass(isActive)} style={{ flex: 1 }}>
            <FileText className="h-5 w-5" />
            {t('nav.report')}
          </NavLink>
        </>
      )}
    </nav>
  )
}
