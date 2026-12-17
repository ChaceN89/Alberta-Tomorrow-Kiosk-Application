/**
  File: map-settings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure how the ordered testing module's map opens: between its two points with base POIs hidden.

  Usage:
  - Registered by the ordered testing module definition.

  Notes:
  - The map has no requirements, so it is open from the start.
  - Layers, hotspots, and study areas will extend this when the map tools are built.
 */

// Application code
import type { ModuleMapSettings } from '@/modules/types'
import {
  orderedPoiOneCoordinates,
  orderedPoiTwoCoordinates,
} from '../data-pois/pois'

const orderedMapCenter: [number, number] = [
  (orderedPoiOneCoordinates[0] + orderedPoiTwoCoordinates[0]) / 2,
  (orderedPoiOneCoordinates[1] + orderedPoiTwoCoordinates[1]) / 2,
]

export const orderedMapSettings: ModuleMapSettings = {
  baseMapEntry: { coordinates: orderedMapCenter },
  defaultPoisVisible: false,
  modulePoisVisible: true,
  startup: {
    view: {
      center: orderedMapCenter,
      zoom: 9,
      pitch: 45,
      bearing: 0,
    },
    startFlyover: false,
    startSatellite: true,
  },
}
