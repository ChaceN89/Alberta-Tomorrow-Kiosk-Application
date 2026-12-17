/**
  File: ObjectiveGuideContext.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Share the current objective guide with controls rendered around the map.

  Usage:
  - ExploreMapExperience provides the guide; map buttons read it for attention cues.

  Notes:
  - The context contains display guidance only and never performs an objective action.
 */

// React
import { createContext, useContext } from 'react'

// Application code
import type { ObjectiveGuide } from './resolveObjectiveGuide'

export const ObjectiveGuideContext = createContext<ObjectiveGuide | null>(null)

export function useObjectiveGuideContext() {
  return useContext(ObjectiveGuideContext)
}
