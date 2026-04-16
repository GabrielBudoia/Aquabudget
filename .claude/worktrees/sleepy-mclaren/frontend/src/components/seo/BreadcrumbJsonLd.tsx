import { Helmet } from 'react-helmet-async'

export interface BreadcrumbItem {
  name: string
  url: string
}

interface BreadcrumbJsonLdProps {
  items: BreadcrumbItem[]
}

/**
 * Schema.org BreadcrumbList.
 * Usar nas páginas internas (ex: detalhe de projeto, calculadora).
 *
 * Exemplo:
 *   <BreadcrumbJsonLd
 *     items={[
 *       { name: 'Início', url: 'https://aquabudget.app' },
 *       { name: 'Projetos', url: 'https://aquabudget.app/projetos' },
 *       { name: 'Projeto X', url: 'https://aquabudget.app/projetos/123' },
 *     ]}
 *   />
 */
export function BreadcrumbJsonLd({ items }: BreadcrumbJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  )
}
