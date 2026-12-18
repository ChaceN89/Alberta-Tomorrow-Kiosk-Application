/**
  File: useTutorial.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Expose the active tutorial state and controls to app components.

  Usage:
  - Call inside TutorialProvider descendants.

  Notes:
  - The provider evaluates every enabled tutorial for its configured route.
 */

// React
import { createContext, useContext } from 'react'

// Application code
import type { EnabledTutorialId } from './tutorialRegistry'
import type { TutorialDefinition, TutorialTransitionType } from './types'

export type TutorialContextValue = {
  activeTutorial: TutorialDefinition | null
  isActive: boolean
  stepIndex: number
  transitionType: TutorialTransitionType
  isAutoStartEnabled: boolean
  setAutoStartEnabled: (isEnabled: boolean) => boolean
  resetAutoStartPreference: () => boolean
  previous: () => void
  next: () => void
  finish: () => void
  startTutorial: (tutorialId: EnabledTutorialId) => void
  resetFlag: (tutorialId?: EnabledTutorialId) => void
  restartTutorial: (tutorialId?: EnabledTutorialId) => void
}

export const TutorialContext = createContext<TutorialContextValue | null>(null)

export function useTutorial() {
  const context = useContext(TutorialContext)

  if (!context) {
    throw new Error('useTutorial must be used within a TutorialProvider.')
  }

  return context
}
