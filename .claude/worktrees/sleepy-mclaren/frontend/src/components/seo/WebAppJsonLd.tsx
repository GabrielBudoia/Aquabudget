import { Helmet } from 'react-helmet-async'
import { SITE_NAME, SITE_URL } from '@/lib/seo'

/**
 * Schema.org WebApplication + SoftwareApplication.
 * Incluir no componente de layout raiz (ex: App.tsx ou Layout.tsx).
 */
export function WebAppJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['WebApplication', 'SoftwareApplication'],
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'Plataforma profissional de orçamentação para Estações de Tratamento de Água (ETA) industriais.',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    browserRequirements: 'Requires JavaScript',
    inLanguage: ['pt-BR', 'pt-PT'],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL',
    },
    featureList: [
      'Calculadora de custos para ETAs industriais',
      'Exportação de orçamentos em PDF',
      'Gestão de múltiplos projetos',
      'Suporte a diferentes tipos de tratamento de água',
      'Relatórios detalhados por categoria de custo',
    ],
  }

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  )
}
