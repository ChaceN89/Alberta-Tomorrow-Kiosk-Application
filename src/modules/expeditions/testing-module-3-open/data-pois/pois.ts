/**
  File: pois.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Define two immediate discoveries for the open-flow testing map.

  Usage:
  - Registered in the module map and referenced by its objectives and quiz hints.

  Notes:
  - Neither POI gates the quiz route.
 */

import type { ModuleMapPoi } from '@/modules/types'
import {
  openPoiOneVisitedCheckpoint,
  openPoiTwoVisitedCheckpoint,
} from '../journal/checkpoints'
import { OpenPoiOneInfo, OpenPoiTwoInfo } from './OpenPoiInfo'

export const openMapPois = [
  {
    id: 'open-poi-one',
    coordinates: [-114.0719, 51.0447],
    titleKey: 'poi.one.title',
    titleNamespace: 'testingThree',
    iconCategory: 'naturalPlace',
    infoContent: OpenPoiOneInfo,
    poiSelectedCheckpointId: openPoiOneVisitedCheckpoint,
  },
  {
    id: 'open-poi-two',
    coordinates: [-113.4938, 53.5461],
    titleKey: 'poi.two.title',
    titleNamespace: 'testingThree',
    iconCategory: 'naturalPlace',
    infoContent: OpenPoiTwoInfo,
    poiSelectedCheckpointId: openPoiTwoVisitedCheckpoint,
  },
] as const satisfies readonly ModuleMapPoi[]
