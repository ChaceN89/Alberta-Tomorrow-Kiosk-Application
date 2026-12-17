/**
  File: baseStudyAreas.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - List the base map's study areas: only Alberta, unbounded, with the plane available.

  Usage:
  - useStudyAreas returns this list when the map has no module.

  Notes:
  - With one area there is no study area picker.
  - Alberta has no start view, so the map keeps its normal default view.
 */

// Application code
import { baseMapLayers } from '../layers/baseMapLayers'
import type { StudyArea } from './types'

export const baseStudyAreas: readonly StudyArea[] = [
  {
    id: 'alberta',
    titleKey: 'studyAreas.alberta.title',
    descriptionKey: 'studyAreas.alberta.description',
    plane: { enabled: true },
    layers: baseMapLayers,
  },
]
