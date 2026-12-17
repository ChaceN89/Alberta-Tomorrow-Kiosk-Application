/**
  File: pois.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the testing module's map: one point of interest at Lundbreck Falls.

  Usage:
  - Registered by the testing module definition.

  Notes:
  - Selecting the POI reaches the map checkpoint; there are no layers or hotspots yet.
 */

// Application code
import type { ModuleMapPoi } from '@/modules/types'
import { mapPoiVisitedCheckpoint } from '../journal/checkpoints'
import { TestingPoiInfo } from './TestingPoiInfo'

export const testingPoiCoordinates: [number, number] = [-114.209, 49.582]

export const testingMapPois = [
  {
    id: 'testingPoi',
    titleKey: 'poi.testing.title',
    titleNamespace: 'testing',
    iconCategory: 'naturalPlace',
    coordinates: testingPoiCoordinates,
    view: {
      center: testingPoiCoordinates,
      zoom: 12,
      pitch: 55,
      bearing: 0,
    },
    infoContent: TestingPoiInfo,
    poiSelectedCheckpointId: mapPoiVisitedCheckpoint,
  },
] as const satisfies readonly ModuleMapPoi[]
