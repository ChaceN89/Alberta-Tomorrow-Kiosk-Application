/**
  File: ExploreMap.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Route the shared explore page to the default or selected module map.

  Usage:
  - Rendered by /explore and /expeditions/:moduleId/explore.

  Notes:
  - Map rendering and module map details live in src/mapping.
  - The base map and every module map render the same component tree (gate, then map), so
    moving between them keeps the map mounted and the camera transitions instead of reloading.
 */

// Routing
import { Navigate, useParams } from 'react-router-dom'

// Application code
import { ModuleNotFound } from '@/components/modules/ModuleNotFound'
import { ModuleDestinationGate } from '@/components/modules/ModuleDestinationGate'
import { ExploreMapExperience } from '@/mapping/ExploreMapExperience'
import { visibleModules } from '@/modules/registry'
import { getModuleOverviewPath } from '@/modules/routes'

export function ExploreMap() {
  const { moduleId } = useParams()
  const module = moduleId
    ? visibleModules.find((entry) => entry.id === moduleId)
    : undefined

  // not found if the module isnt in the visibleModules registry
  if (moduleId && !module) {
    return <ModuleNotFound />
  }

  // modules without a map return to their launcher
  if (module && !module.map) {
    return <Navigate to={getModuleOverviewPath(module.id)} replace />
  }

  // no module is the base map; a module map opens once its requirements are reached
  return (
    <ModuleDestinationGate
      module={module}
      destination={{ type: 'explore' }}
      isFullScreen
    >
      <ExploreMapExperience module={module} />
    </ModuleDestinationGate>
  )
}
