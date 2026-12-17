/**
  File: study-areas.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define the ordered testing module's two study areas: the southern prairie and northern Alberta.

  Usage:
  - Registered as the map's studyAreas by the ordered testing module definition.

  Notes:
  - Two areas, so the map shows the study area picker.
  - The prairie area is bounded around the Swift Fox range and holds the first two points.
  - Bounds are the drawn edge; the camera and plane roam a little past it.
  - The northern area is bounded by Alberta as a whole and starts near High Level.
  - The plane is available in both; it turns back at the bounds.
 */

// Application code
import type { StudyArea } from '@/mapping/study-areas/types'
import { orderedNorthLayers, orderedPrairieLayers } from './layers'
import { orderedPoiNorthCoordinates } from '../data-pois/pois'

export const orderedPrairieCenter: [number, number] = [-110.9, 49.3]

export const orderedStudyAreas = [
  {
    id: 'prairie',
    titleKey: 'studyAreas.prairie.title',
    descriptionKey: 'studyAreas.prairie.description',
    view: { center: orderedPrairieCenter, zoom: 8.5, pitch: 45, bearing: 0 },
    bounds: [
      [-111.5, 48.95],
      [-110.0, 49.7],
    ],
    plane: { enabled: true },
    startSatellite: true,
    defaultPoisVisible: false,
    modulePoisVisible: true,
    poiIds: ['orderedPoiOne', 'orderedPoiTwo'],
    layers: orderedPrairieLayers,
  },
  {
    id: 'north',
    titleKey: 'studyAreas.north.title',
    descriptionKey: 'studyAreas.north.description',
    view: {
      center: orderedPoiNorthCoordinates,
      zoom: 7.5,
      pitch: 45,
      bearing: 0,
    },
    bounds: [
      [-120.0, 49.0],
      [-110.0, 60.0],
    ],
    plane: { enabled: true },
    startSatellite: true,
    defaultPoisVisible: false,
    modulePoisVisible: true,
    poiIds: ['orderedPoiNorth'],
    layers: orderedNorthLayers,
  },
] as const satisfies readonly [StudyArea, ...StudyArea[]]
