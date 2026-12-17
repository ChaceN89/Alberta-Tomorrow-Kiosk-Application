/**
  File: StudyAreaContext.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Share the available study areas and the active one with the map controls.

  Usage:
  - ExploreMapExperience provides it; the study area picker reads it.

  Notes:
  - Reading outside a provider throws so the mistake is obvious.
 */

// React
import { createContext, useContext } from 'react'

// Application code
import type { MapPoiTranslationNamespace } from '@/modules/types'
import type { StudyArea } from './types'

export type StudyAreaContextValue = {
  mapKey: string // Module id, or "base" for the base map; keys the saved settings.
  areas: readonly StudyArea[]
  activeArea: StudyArea
  namespace: MapPoiTranslationNamespace // Translation namespace for the areas' keys.
  selectArea: (areaId: string) => void
}

export const StudyAreaContext = createContext<StudyAreaContextValue | null>(
  null,
)

export function useStudyAreaContext() {
  const context = useContext(StudyAreaContext)

  if (!context) {
    throw new Error(
      'useStudyAreaContext must be used within a StudyAreaContext.',
    )
  }

  return context
}
