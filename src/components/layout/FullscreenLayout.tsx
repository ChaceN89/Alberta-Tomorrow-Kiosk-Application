/**
  File: FullscreenLayout.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Provide the shared route group for full-screen pages such as the map and fieldwork.

  Usage:
  - Used as a pathless layout route in App; child pages bring their own HUD.

  Notes:
  - No site navbar or footer is rendered; lazy child pages show the shared loading state.
 */

// React
import { Suspense } from 'react'

// Routing
import { Outlet } from 'react-router-dom'

// Application code
import { Loading } from '@/components/app-states/Loading'

export function FullscreenLayout() {
  return (
    <Suspense fallback={<Loading />}>
      <Outlet />
    </Suspense>
  )
}
