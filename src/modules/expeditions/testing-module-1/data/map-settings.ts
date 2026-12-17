/**
  File: map-settings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure where the testing module appears on the base map.

  Usage:
  - Registered by the testing module definition.

  Notes:
  - How the map opens, its bounds, and its plane live in study-areas.ts.
 */

// Application code
import type { ModuleMapSettings } from '@/modules/types'
import { testingPoiCoordinates } from '../data-pois/pois'

export const testingMapSettings: ModuleMapSettings = {
  baseMapEntry: { coordinates: testingPoiCoordinates },
}
