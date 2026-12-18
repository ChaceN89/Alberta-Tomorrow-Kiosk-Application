/**
  File: FullscreenNavbarLayout.tsx | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Provide the unified navbar above a viewport-sized game or quiz route.

  Usage:
  - Used by immersive expedition quiz and fieldwork routes.

  Notes:
  - Keeps the child viewport-sized beneath the navbar without adding the site footer.
 */
// React
import { Suspense } from 'react'

// Routing
import { Outlet } from 'react-router-dom'

// Application code
import { Loading } from '@/components/app-states/Loading'
import { Navbar } from './Navbar'

export function FullscreenNavbarLayout() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <Navbar />
      <div className="game-nav-layout__content min-h-0 flex-1 overflow-hidden">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </div>
    </div>
  )
}
