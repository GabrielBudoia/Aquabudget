import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined

/**
 * Injeta o script do Google Analytics 4 e rastreia mudanças de rota.
 * Requer VITE_GA_MEASUREMENT_ID no ficheiro .env.
 *
 * Incluir uma única vez no componente de layout raiz (ex: App.tsx ou Layout.tsx).
 */
export function GoogleAnalytics() {
  const location = useLocation()

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return

    // Carrega o script gtag se ainda não foi carregado
    if (!document.getElementById('ga-script')) {
      const script = document.createElement('script')
      script.id = 'ga-script'
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
      script.async = true
      document.head.appendChild(script)

      const inline = document.createElement('script')
      inline.id = 'ga-init'
      inline.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });
      `
      document.head.appendChild(inline)
    }
  }, [])

  // Envia page_view a cada mudança de rota (SPA)
  useEffect(() => {
    if (!GA_MEASUREMENT_ID || typeof window.gtag !== 'function') return

    window.gtag('event', 'page_view', {
      page_path: location.pathname + location.search,
    })
  }, [location])

  return null
}

// Tipagem global para window.gtag
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}
