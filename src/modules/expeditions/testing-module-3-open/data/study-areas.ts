/**
  File: study-areas.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Provide one unbounded Alberta study area containing the module's two POIs.

  Usage:
  - Registered by the open-flow testing module map.

  Notes:
  - The plane remains available but is not required.
 */
import type { StudyArea } from '@/mapping/study-areas/types'

export const openStudyAreas = [
  {
    id: 'alberta',
    titleKey: 'studyAreas.alberta.title',
    descriptionKey: 'studyAreas.alberta.description',
    plane: { enabled: true },
    startSatellite: false,
    defaultPoisVisible: false,
    modulePoisVisible: true,
    poiIds: ['open-poi-one', 'open-poi-two'],
  },
] as const satisfies readonly [StudyArea, ...StudyArea[]]
