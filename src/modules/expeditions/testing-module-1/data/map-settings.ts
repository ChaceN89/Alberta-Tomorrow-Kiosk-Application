/**
  File: map-settings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure how the testing module's map opens: centered on its one POI with base POIs hidden.

  Usage:
  - Registered by the testing module definition.

  Notes:
  - Layers, hotspots, and study areas will extend this when the map tools are built.
 */

// Application code
import type { ModuleMapSettings } from '@/modules/types'
import { testingPoiCoordinates } from '../data-pois/pois'

export const testingMapSettings: ModuleMapSettings = {
  baseMapEntry: { coordinates: testingPoiCoordinates },
  defaultPoisVisible: false,
  modulePoisVisible: true,
  startup: {
    view: {
      center: testingPoiCoordinates,
      zoom: 9,
      pitch: 45,
      bearing: 0,
    },
    startFlyover: false,
    startSatellite: true,
  },
}
