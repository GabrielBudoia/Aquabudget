import { Helmet } from 'react-helmet-async'
import {
  SITE_NAME,
  SITE_URL,
  DEFAULT_OG_IMAGE,
  TWITTER_HANDLE,
  buildCanonicalUrl,
  type PageSEO,
} from '@/lib/seo'

interface SEOHeadProps extends PageSEO {}

/**
 * Componente reutilizável para metadados SEO por página.
 * Usar no topo de cada página com as props específicas da página.
 *
 * Exemplo:
 *   <SEOHead
 *     title="Projetos | Aquabudget"
 *     description="Gerencie os seus orçamentos de ETA."
 *     path="/projetos"
 *   />
 */
export function SEOHead({
  title,
  description,
  path,
  ogImage,
  noIndex = false,
  keywords,
}: SEOHeadProps) {
  const canonical = buildCanonicalUrl(path)
  const image = ogImage || DEFAULT_OG_IMAGE

  return (
    <Helmet>
      {/* Primary */}
      <html lang="pt-BR" />
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={TWITTER_HANDLE} />
      <meta name="twitter:creator" content={TWITTER_HANDLE} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Schema canonical site */}
      <meta property="og:url" content={`${SITE_URL}${path}`} />
    </Helmet>
  )
}
