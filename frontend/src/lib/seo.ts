// Constantes e utilitários de SEO para o Aquabudget

export const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://aquabudget.app'
export const SITE_NAME = 'Aquabudget'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`
export const TWITTER_HANDLE = '@aquabudget'

export const DEFAULT_DESCRIPTION =
  'Plataforma profissional de orçamentação para Estações de Tratamento de Água. ' +
  'Calcule custos, gere relatórios e exporte orçamentos detalhados em PDF.'

// Configuração SEO por página
export interface PageSEO {
  title: string
  description: string
  path: string
  ogImage?: string
  noIndex?: boolean
  keywords?: string[]
}

// Rotas reais da aplicação Aquabudget
export const PAGE_SEO: Record<string, PageSEO> = {
  dashboard: {
    title: 'Aquabudget — Orçamentação para ETAs Industriais',
    description:
      'Plataforma profissional de orçamentação para Estações de Tratamento de Água. ' +
      'Calcule custos, gere relatórios e exporte orçamentos detalhados em PDF.',
    path: '/',
    keywords: [
      'orçamento planta tratamento água',
      'calculadora ETA industrial',
      'water treatment cost estimator',
      'software orçamento ETA',
    ],
  },
  newProject: {
    title: 'Novo Projeto de ETA | Aquabudget',
    description:
      'Crie um novo orçamento para Estação de Tratamento de Água. ' +
      'Defina o cliente, tipo de projeto e características da água.',
    path: '/projects/new',
    noIndex: true,
  },
  technologies: {
    title: 'Tecnologias de Tratamento | Aquabudget',
    description:
      'Selecione as tecnologias de tratamento de água para o seu projeto. ' +
      'Configure filtragem, dosagem química e sistemas de automação.',
    path: '/projects/:id/technologies',
    noIndex: true,
  },
  budget: {
    title: 'Orçamento do Projeto | Aquabudget',
    description:
      'Visualize e analise o orçamento detalhado da ETA. ' +
      'Custos CAPEX e OPEX por categoria com gráficos interativos.',
    path: '/projects/:id/budget',
    noIndex: true,
  },
  report: {
    title: 'Relatório e Exportação PDF | Aquabudget',
    description:
      'Exporte o relatório completo do orçamento da ETA em PDF. ' +
      'Resumo executivo, lista de materiais e breakdown de custos.',
    path: '/projects/:id/report',
    noIndex: true,
  },
}

// Gera URL canônica absoluta
export function buildCanonicalUrl(path: string): string {
  return `${SITE_URL}${path}`
}
