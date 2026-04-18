import { Outlet } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import MobileNav from './MobileNav'
import { useUiStore } from '@/store/uiStore'
import { WebAppJsonLd } from '@/components/seo/WebAppJsonLd'
import { GoogleAnalytics } from '@/components/seo/GoogleAnalytics'

/**
 * Shell principal da aplicação:
 * Sidebar (desktop) + Topbar + Conteúdo principal + MobileNav (mobile)
 */
export default function AppShell() {
  const { sidebarCollapsed } = useUiStore()

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* SEO global — carrega uma vez em toda a app */}
      <WebAppJsonLd />
      <GoogleAnalytics />

      <Sidebar collapsed={sidebarCollapsed} />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
          <Outlet />
        </main>
      </div>

      <MobileNav />
      <Toaster />
    </div>
  )
}
