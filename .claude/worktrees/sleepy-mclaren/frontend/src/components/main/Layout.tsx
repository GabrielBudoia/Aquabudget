import { Droplets } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-white shadow-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link to={ROUTES.DASHBOARD} className="flex items-center gap-2 font-semibold">
            <Droplets className="h-6 w-6 text-aqua-600" />
            <span className="text-lg text-aqua-900">Aquabudget</span>
          </Link>

          <nav className="flex items-center gap-6 text-sm">
            <NavLink to={ROUTES.DASHBOARD} current={location.pathname}>
              Projetos
            </NavLink>
            <Link
              to={ROUTES.NEW_PROJECT}
              className="rounded-md bg-aqua-600 px-4 py-2 text-white hover:bg-aqua-700 transition-colors"
            >
              Novo Projeto
            </Link>
          </nav>
        </div>
      </header>

      <main className="container py-8">{children}</main>

      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Aquabudget — Orçamentação para ETAs Industriais
      </footer>
    </div>
  )
}

function NavLink({
  to,
  current,
  children,
}: {
  to: string
  current: string
  children: React.ReactNode
}) {
  const isActive = current === to
  return (
    <Link
      to={to}
      className={cn(
        'transition-colors hover:text-aqua-700',
        isActive ? 'font-medium text-aqua-700' : 'text-muted-foreground'
      )}
    >
      {children}
    </Link>
  )
}
