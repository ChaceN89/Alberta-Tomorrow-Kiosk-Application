/**
  File: studyAreaStartup.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Turn a study area into the startup settings the map camera and flight code already understand.

  Usage:
  - ExploreMapExperience passes the result to AlbertaMap as its startup configuration.

  Notes:
  - Returns undefined for an area with no start view and no automatic takeoff, so the base map is unchanged.
 */

// Application code
import type { ModuleMapStartup } from '@/modules/types'
import type { StudyArea } from './types'

export function getStudyAreaStartup(
  area: StudyArea,
): ModuleMapStartup | undefined {
  const startFlyover = area.plane.enabled && area.plane.startFlying === true

  if (!area.view && !startFlyover) return undefined

  return {
    view: area.view ?? { center: [-114, 53.5], zoom: 5, pitch: 0, bearing: 0 },
    startFlyover,
    startSpeed: area.plane.startSpeed,
    startSatellite: area.startSatellite,
  }
}
