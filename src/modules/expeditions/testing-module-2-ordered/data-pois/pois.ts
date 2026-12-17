/**
  File: pois.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the ordered testing module's map: two points in the Swift Fox range and one in northern Alberta.

  Usage:
  - Registered by the ordered testing module definition.

  Notes:
  - Each point reaches its own optional checkpoint; no journal entry requires them.
  - The first two sit inside the Swift Fox range of the prairie study area; the third is near High Level.
 */

// Application code
import type { ModuleMapPoi } from '@/modules/types'
import {
  mapPoiNorthVisitedCheckpoint,
  mapPoiOneVisitedCheckpoint,
  mapPoiTwoVisitedCheckpoint,
} from '../journal/checkpoints'
import {
  OrderedPoiNorthInfo,
  OrderedPoiOneInfo,
  OrderedPoiTwoInfo,
} from './OrderedPoiInfo'

export const orderedPoiOneCoordinates: [number, number] = [-110.75, 49.35]
export const orderedPoiTwoCoordinates: [number, number] = [-111.05, 49.25]
export const orderedPoiNorthCoordinates: [number, number] = [-117.13, 58.52]

export const orderedMapPois = [
  {
    id: 'orderedPoiOne',
    titleKey: 'poi.one.title',
    titleNamespace: 'testingOrdered',
    iconCategory: 'naturalPlace',
    coordinates: orderedPoiOneCoordinates,
    view: {
      center: orderedPoiOneCoordinates,
      zoom: 10,
      pitch: 55,
      bearing: 0,
    },
    infoContent: OrderedPoiOneInfo,
    poiSelectedCheckpointId: mapPoiOneVisitedCheckpoint,
  },
  {
    id: 'orderedPoiTwo',
    titleKey: 'poi.two.title',
    titleNamespace: 'testingOrdered',
    iconCategory: 'naturalPlace',
    coordinates: orderedPoiTwoCoordinates,
    view: {
      center: orderedPoiTwoCoordinates,
      zoom: 10,
      pitch: 55,
      bearing: 0,
    },
    infoContent: OrderedPoiTwoInfo,
    poiSelectedCheckpointId: mapPoiTwoVisitedCheckpoint,
  },
  {
    id: 'orderedPoiNorth',
    titleKey: 'poi.north.title',
    titleNamespace: 'testingOrdered',
    iconCategory: 'naturalPlace',
    coordinates: orderedPoiNorthCoordinates,
    view: {
      center: orderedPoiNorthCoordinates,
      zoom: 10,
      pitch: 55,
      bearing: 0,
    },
    infoContent: OrderedPoiNorthInfo,
    poiSelectedCheckpointId: mapPoiNorthVisitedCheckpoint,
  },
] as const satisfies readonly ModuleMapPoi[]
