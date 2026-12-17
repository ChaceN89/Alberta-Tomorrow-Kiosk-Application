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
import {
  flightPoiNorthVisitedCheckpoint,
  flightPoiSouthVisitedCheckpoint,
  mapPoiVisitedCheckpoint,
} from '../journal/checkpoints'
import {
  TestingFlightPoiNorthInfo,
  TestingFlightPoiSouthInfo,
} from './TestingFlightPoiInfo'
import { TestingPoiInfo } from './TestingPoiInfo'

export const testingPoiCoordinates: [number, number] = [-114.209, 49.582]

export const testingFlightPoiNorthCoordinates: [number, number] = [
  -111.38, 56.73,
]
export const testingFlightPoiSouthCoordinates: [number, number] = [
  -112.84, 49.69,
]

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
  // The two points of the Alberta-wide study area, reached by flying.
  {
    id: 'testingFlightPoiNorth',
    titleKey: 'poi.flightNorth.title',
    titleNamespace: 'testing',
    iconCategory: 'naturalPlace',
    coordinates: testingFlightPoiNorthCoordinates,
    view: {
      center: testingFlightPoiNorthCoordinates,
      zoom: 10,
      pitch: 55,
      bearing: 0,
    },
    infoContent: TestingFlightPoiNorthInfo,
    poiSelectedCheckpointId: flightPoiNorthVisitedCheckpoint,
  },
  {
    id: 'testingFlightPoiSouth',
    titleKey: 'poi.flightSouth.title',
    titleNamespace: 'testing',
    iconCategory: 'naturalPlace',
    coordinates: testingFlightPoiSouthCoordinates,
    view: {
      center: testingFlightPoiSouthCoordinates,
      zoom: 10,
      pitch: 55,
      bearing: 0,
    },
    infoContent: TestingFlightPoiSouthInfo,
    poiSelectedCheckpointId: flightPoiSouthVisitedCheckpoint,
  },
] as const satisfies readonly ModuleMapPoi[]
