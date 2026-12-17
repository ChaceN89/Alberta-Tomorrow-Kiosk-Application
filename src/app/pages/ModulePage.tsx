/**
  File: ModulePage.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render the expedition launcher for the module in the current route.
  - Provide the activity route page that wraps a module's optional activity.

  Usage:
  - App route pages are rendered by the router.

  Notes:
  - The launcher lists whatever the module defines; it does not choose a start destination.
 */

// Routing
import { useParams } from 'react-router-dom'

// Application code
import { ModuleNotFound } from '@/components/modules/ModuleNotFound'
import { ModuleDestinationGate } from '@/components/modules/ModuleDestinationGate'
import { ModuleOverview } from '@/components/modules/ModuleOverview'
import { visibleModules } from '@/modules/registry'
import { ModuleActivity } from './module/ModuleActivity'

// Find the visible module named by the route, if there is one.
function useRouteModule() {
  const { moduleId } = useParams()

  return visibleModules.find((entry) => entry.id === moduleId)
}

export function ModulePage() {
  const module = useRouteModule()

  return module ? <ModuleOverview module={module} /> : <ModuleNotFound />
}

export function ModuleActivityPage() {
  const module = useRouteModule()

  if (!module) return <ModuleNotFound />

  return (
    <ModuleDestinationGate module={module} destination={{ type: 'activity' }}>
      <ModuleActivity module={module} />
    </ModuleDestinationGate>
  )
}
