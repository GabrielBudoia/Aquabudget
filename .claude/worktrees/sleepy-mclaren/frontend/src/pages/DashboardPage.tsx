import { Building2, ChevronRight, Droplets, PlusCircle, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDate, formatFlowM3Day } from '@/lib/formatters'
import { ROUTES } from '@/lib/constants'
import { useProjectStore } from '@/store/projectStore'
import { SEOHead } from '@/components/seo/SEOHead'
import { PAGE_SEO } from '@/lib/seo'

const PROJECT_TYPE_LABEL: Record<string, string> = {
  INDUSTRIAL: 'Industrial',
  MUNICIPAL: 'Municipal',
}

export function DashboardPage() {
  const { projects, removeProject } = useProjectStore()

  return (
    <>
      <SEOHead {...PAGE_SEO.projetos} />

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Meus Projetos</h1>
          <p className="text-muted-foreground mt-1">
            {projects.length === 0
              ? 'Nenhum projeto criado ainda.'
              : `${projects.length} projeto${projects.length !== 1 ? 's' : ''} encontrado${projects.length !== 1 ? 's' : ''}.`}
          </p>
        </div>
        <Button asChild>
          <Link to={ROUTES.NEW_PROJECT}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Novo Projeto
          </Link>
        </Button>
      </div>

      {projects.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="group relative hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-base truncate">{project.name}</CardTitle>
                    {project.location && (
                      <CardDescription className="truncate">{project.location}</CardDescription>
                    )}
                  </div>
                  <Badge variant="secondary" className="ml-2 shrink-0">
                    {PROJECT_TYPE_LABEL[project.projectType] ?? project.projectType}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
                  <Droplets className="h-4 w-4 text-aqua-500" />
                  <span>{formatFlowM3Day(project.capacityM3PerDay)}</span>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Criado em {formatDate(project.createdAt)}</span>
                  {project.budgetId && (
                    <Badge variant="outline" className="text-green-700 border-green-300">
                      Orçado
                    </Badge>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <Button asChild size="sm" className="flex-1">
                    <Link to={ROUTES.BUDGET.replace(':id', project.id)}>
                      Ver Orçamento
                      <ChevronRight className="ml-1 h-3 w-3" />
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={() => {
                      if (confirm(`Remover o projeto "${project.name}"?`)) {
                        removeProject(project.id)
                      }
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="rounded-full bg-aqua-50 p-6 mb-6">
        <Building2 className="h-12 w-12 text-aqua-400" />
      </div>
      <h2 className="text-xl font-semibold mb-2">Sem projetos ainda</h2>
      <p className="text-muted-foreground max-w-sm mb-8">
        Crie o seu primeiro projeto de Estação de Tratamento de Água para gerar um orçamento
        detalhado com CAPEX e OPEX.
      </p>
      <Button asChild size="lg">
        <Link to={ROUTES.NEW_PROJECT}>
          <PlusCircle className="mr-2 h-5 w-5" />
          Criar Primeiro Projeto
        </Link>
      </Button>
    </div>
  )
}
