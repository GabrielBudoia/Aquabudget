import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import AppShell from '@/components/layout/AppShell'
import LoadingSpinner from '@/components/common/LoadingSpinner'

// Lazy loading para code splitting por página
const DashboardPage    = lazy(() => import('@/pages/DashboardPage'))
const NewProjectPage   = lazy(() => import('@/pages/NewProjectPage'))
const TechnologyPage   = lazy(() => import('@/pages/TechnologyPage'))
const BudgetPage       = lazy(() => import('@/pages/BudgetPage'))
const ReportPage       = lazy(() => import('@/pages/ReportPage'))
const NotFoundPage     = lazy(() => import('@/pages/NotFoundPage'))

const PageFallback = () => (
  <div className="flex h-full items-center justify-center">
    <LoadingSpinner />
  </div>
)

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<PageFallback />}>
            <DashboardPage />
          </Suspense>
        ),
      },
      {
        path: 'projects/new',
        element: (
          <Suspense fallback={<PageFallback />}>
            <NewProjectPage />
          </Suspense>
        ),
      },
      {
        path: 'projects/:id/technologies',
        element: (
          <Suspense fallback={<PageFallback />}>
            <TechnologyPage />
          </Suspense>
        ),
      },
      {
        path: 'projects/:id/budget',
        element: (
          <Suspense fallback={<PageFallback />}>
            <BudgetPage />
          </Suspense>
        ),
      },
      {
        path: 'projects/:id/report',
        element: (
          <Suspense fallback={<PageFallback />}>
            <ReportPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: '*',
    element: (
      <Suspense fallback={<PageFallback />}>
        <NotFoundPage />
      </Suspense>
    ),
  },
])
