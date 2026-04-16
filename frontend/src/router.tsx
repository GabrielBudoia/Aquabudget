/**
 * Configuração do React Router DOM v7 com GoogleAnalytics.
 * O componente GoogleAnalytics deve estar DENTRO do BrowserRouter
 * para ter acesso ao hook useLocation().
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { GoogleAnalytics } from '@/components/seo/GoogleAnalytics'
import { WebAppJsonLd } from '@/components/seo/WebAppJsonLd'

// Páginas — implementadas pelo Agente 2
import { HomePage } from '@/pages/HomePage'
import { ProjetosPage } from '@/pages/ProjetosPage'
import { ProjetoDetailPage } from '@/pages/ProjetoDetailPage'
import { CalculadoraPage } from '@/pages/CalculadoraPage'
import { SobrePage } from '@/pages/SobrePage'
import { LoginPage } from '@/pages/LoginPage'

export function AppRouter() {
  return (
    <BrowserRouter>
      {/* Schema global — carrega em todas as páginas */}
      <WebAppJsonLd />
      {/* Rastreia mudanças de rota no GA4 */}
      <GoogleAnalytics />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projetos" element={<ProjetosPage />} />
        <Route path="/projetos/:id" element={<ProjetoDetailPage />} />
        <Route path="/calculadora" element={<CalculadoraPage />} />
        <Route path="/sobre" element={<SobrePage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  )
}
