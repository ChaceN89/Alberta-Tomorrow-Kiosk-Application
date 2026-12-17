/**
  File: useStudyAreas.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Pick the study areas for the current map and track which one is active.

  Usage:
  - ExploreMapExperience calls it with the module, if there is one.

  Notes:
  - The first area is active until the learner picks another.
  - A choice belongs to one map; opening a different module or the base map starts at its first area.
 */

// React
import { useState } from 'react'

// Application code
import type { LearningModule } from '@/modules/types'
import { baseStudyAreas } from './baseStudyAreas'
import type { StudyAreaContextValue } from './StudyAreaContext'

export function useStudyAreas(module?: LearningModule): StudyAreaContextValue {
  const mapKey = module?.id ?? 'base'
  const areas = module?.map?.studyAreas ?? baseStudyAreas
  const [selection, setSelection] = useState({ mapKey, areaId: '' })
  const activeArea =
    (selection.mapKey === mapKey
      ? areas.find((area) => area.id === selection.areaId)
      : undefined) ?? areas[0]

  return {
    mapKey,
    areas,
    activeArea,
    namespace: module?.translationNamespace ?? 'mapping',
    selectArea: (areaId) => setSelection({ mapKey, areaId }),
  }
}
