/**
  File: study-areas.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define the testing module's study areas: a bounded view around Lundbreck Falls, and all of Alberta to fly over.

  Usage:
  - Registered as the map's studyAreas by the testing module definition.

  Notes:
  - Two areas, so the map shows the study area picker.
  - The plane is off at Lundbreck, where the points are found on foot; the Alberta area launches it.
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
    poiIds: ['testingPoi'],
    layers: testingLayers,
    objects: testingObjects,
    hotspots: testingHotspots,
  },
  // All of Alberta, with no bounds. Choosing it launches the plane to fly to the two points.
  {
    id: 'alberta',
    titleKey: 'studyAreas.alberta.title',
    descriptionKey: 'studyAreas.alberta.description',
    plane: { enabled: true, startFlying: true },
    startSatellite: true,
    defaultPoisVisible: false,
    modulePoisVisible: true,
    poiIds: ['testingFlightPoiNorth', 'testingFlightPoiSouth'],
  },
] as const satisfies readonly [StudyArea, ...StudyArea[]]
