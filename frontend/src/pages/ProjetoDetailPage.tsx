import { useParams } from 'react-router-dom'
import { SEOHead } from '@/components/seo/SEOHead'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { SITE_URL } from '@/lib/seo'

interface Project {
  id: string
  name: string
  description?: string
}

interface ProjetoDetailPageProps {
  /** Passar o projeto quando disponível via TanStack Query */
  project?: Project
}

export function ProjetoDetailPage({ project }: ProjetoDetailPageProps) {
  const { id } = useParams<{ id: string }>()
  const projectId = id ?? ''

  const title = project
    ? `${project.name} — Orçamento ETA | Aquabudget`
    : `Projeto ${projectId} — Orçamento ETA | Aquabudget`

  const description = project?.description
    ?? 'Orçamento detalhado de estação de tratamento de água. Visualize componentes, custos e exporte o relatório.'

  const breadcrumbs = [
    { name: 'Início', url: SITE_URL },
    { name: 'Projetos', url: `${SITE_URL}/projetos` },
    { name: project?.name ?? `Projeto ${projectId}`, url: `${SITE_URL}/projetos/${projectId}` },
  ]

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        path={`/projetos/${projectId}`}
      />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <main>
        <h1>{project?.name ?? `Projeto ${projectId}`}</h1>
        {/* Detalhe do projeto */}
      </main>
    </>
  )
}
