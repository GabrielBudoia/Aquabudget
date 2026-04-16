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

export const PAGE_SEO: Record<string, PageSEO> = {
  home: {
    title: 'Aquabudget — Orçamentação para ETAs Industriais',
    description:
      'Calcule o custo de uma planta de tratamento de água em minutos. Ferramenta profissional para engenheiros e empresas do setor hídrico.',
    path: '/',
    keywords: [
      'orçamento planta tratamento água',
      'calculadora ETA industrial',
      'water treatment cost estimator',
    ],
  },
  projetos: {
    title: 'Meus Projetos — Orçamentos de ETAs | Aquabudget',
    description:
      'Gerencie todos os seus orçamentos de estações de tratamento de água. Crie, edite e exporte projetos de ETA industrial.',
    path: '/projetos',
    keywords: ['projetos ETA', 'gestão orçamentos tratamento água'],
  },
  calculadora: {
    title: 'Calculadora de ETA — Estimativa de Custo Industrial | Aquabudget',
    description:
      'Calcule o custo de uma planta de tratamento de água. Insira a capacidade, o tipo de tratamento e obtenha uma estimativa detalhada do orçamento.',
    path: '/calculadora',
    keywords: [
      'calculadora ETA industrial',
      'calcular custo ETA',
      'estimativa custo planta tratamento água',
    ],
  },
  sobre: {
    title: 'Sobre o Aquabudget — Plataforma de Orçamentação para ETAs',
    description:
      'Conheça o Aquabudget: a plataforma profissional para engenheiros e empresas calcularem o custo de estações de tratamento de água industriais.',
    path: '/sobre',
  },
  login: {
    title: 'Entrar — Aquabudget',
    description: 'Acesse a sua conta no Aquabudget.',
    path: '/login',
    noIndex: true,
  },
}

// Gera título formatado com template
export function formatTitle(title: string): string {
  if (title === PAGE_SEO.home.title) return title
  return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
}

// Gera URL canônica absoluta
export function buildCanonicalUrl(path: string): string {
  return `${SITE_URL}${path}`
}
