/**
  File: pois.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the ordered testing module's map: two points of interest in eastern Alberta.

  Usage:
  - Registered by the ordered testing module definition.

  Notes:
  - Each point reaches its own optional checkpoint; no journal entry requires them.
  - The coordinates sit away from testing module 1 so both starting points are visible on the base map.
 */

// Application code
import type { ModuleMapPoi } from '@/modules/types'
import {
  mapPoiOneVisitedCheckpoint,
  mapPoiTwoVisitedCheckpoint,
} from '../journal/checkpoints'
import { OrderedPoiOneInfo, OrderedPoiTwoInfo } from './OrderedPoiInfo'

export const orderedPoiOneCoordinates: [number, number] = [-110.7, 51.1]
export const orderedPoiTwoCoordinates: [number, number] = [-110.3, 51.4]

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
] as const satisfies readonly ModuleMapPoi[]
