import { Helmet } from 'react-helmet-async'
import { SITE_NAME, SITE_URL } from '@/lib/seo'

/**
 * Schema.org Organization.
 * Usar na home page e na página Sobre.
 */
export function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icons/icon-512.png`,
    description:
      'Plataforma de orçamentação para Estações de Tratamento de Água industriais.',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      availableLanguage: ['Portuguese'],
    },
    sameAs: [`https://twitter.com/aquabudget`],
  }

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  )
}
