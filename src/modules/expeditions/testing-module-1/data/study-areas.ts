/**
  File: study-areas.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define the testing module's one study area: a bounded view around Lundbreck Falls.

  Usage:
  - Registered as the map's studyAreas by the testing module definition.

  Notes:
  - One area, so the map shows no study area picker.
  - The plane is off here: this area is for points to find, not for flying.
 */

// Application code
import type { StudyArea } from '@/mapping/study-areas/types'
import { testingHotspots } from './hotspots'
import { testingLayers } from './layers'
import { testingObjects } from './objects'
import { testingPoiCoordinates } from '../data-pois/pois'

export const testingStudyAreas = [
  {
    id: 'lundbreck',
    titleKey: 'studyAreas.lundbreck.title',
    descriptionKey: 'studyAreas.lundbreck.description',
    view: { center: testingPoiCoordinates, zoom: 10, pitch: 45, bearing: 0 },
    bounds: [
      [-114.6, 49.4],
      [-114.15, 49.7],
    ],
    plane: { enabled: false },
    startSatellite: true,
    defaultPoisVisible: false,
    modulePoisVisible: true,
    layers: testingLayers,
    objects: testingObjects,
    hotspots: testingHotspots,
  },
] as const satisfies readonly [StudyArea, ...StudyArea[]]
