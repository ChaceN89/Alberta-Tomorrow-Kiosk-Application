/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define a study area: one way of viewing the map, with its own camera, bounds, plane, and content.

  Usage:
  - Modules list their study areas; the base map has one, "Alberta".

  Notes:
  - Choosing an area moves the camera to its start view and applies its starting state.
  - Omit view for the default Alberta view, and bounds for an unbounded area.
  - Later steps add hotspot, layer, and 3D object settings to this type.
 */

// Application code
import type { MapPoiView } from '@/modules/types'
import type { MapHotspotDefinition } from '../hotspots/types'
import type { MapLayerDefinition } from '../layers/types'
import type { MapObjectDefinition } from '../objects/types'

// [[west, south], [east, north]] in longitude and latitude.
export type StudyAreaBounds = readonly [
  readonly [number, number],
  readonly [number, number],
]

export type StudyAreaPlane = {
  enabled: boolean // False hides and blocks the plane in this area.
  startFlying?: boolean // Take off as soon as the area opens.
  startSpeed?: number // Base flight speed in meters per second.
}

export type StudyArea = {
  id: string
  titleKey: string // Translated in the module's namespace (mapping for the base map).
  descriptionKey: string
  view?: MapPoiView // Start view; omit to use the default Alberta view.
  bounds?: StudyAreaBounds // Drawn as the area's edge; the camera and plane roam a little past it.
  plane: StudyAreaPlane
  startSatellite?: boolean // Defaults to the map's own default style.
  defaultPoisVisible?: boolean // Base map places such as cities.
  modulePoisVisible?: boolean // The module's own points of interest.
  layers?: readonly MapLayerDefinition[] // Lines and areas listed in the layers panel.
  objects?: readonly MapObjectDefinition[] // 3D models placed on the map.
  hotspots?: readonly MapHotspotDefinition[] // Small discoveries placed on the map.
  poiIds?: readonly string[] // Module POIs that belong to this area; omit for all of them.
}
