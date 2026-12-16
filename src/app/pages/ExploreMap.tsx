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
 */

// Application code
import { ModuleNotFound } from '@/components/modules/ModuleNotFound'
import { ModuleDestinationGate } from '@/components/modules/ModuleDestinationGate'
import { ExploreMapExperience } from '@/mapping/ExploreMapExperience'
import { visibleModules } from '@/modules/registry'

// Routing
import { Navigate, useParams } from 'react-router-dom'

// Application code
import { getModuleOverviewPath } from '@/modules/routes'

export function ExploreMap() {
  const { moduleId } = useParams()

  // If no moduleId is provided in the URL, render the base explore map. default settings for the map
  if (!moduleId) {
    return <ExploreMapExperience />
  }

  // else the moduleId is provided, find the corresponding module and render the map with the modules specific settings
  const module = visibleModules.find((entry) => entry.id === moduleId)

  // not found if the module isnt in the visibleModules registry
  if (!module) {
    return <ModuleNotFound />
  }

  // modules without a map return to their launcher
  if (!module.map) {
    return <Navigate to={getModuleOverviewPath(module.id)} replace />
  }

  // module found, render the module explore map once its requirements are reached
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
