/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Define the shared data format used by tutorial definitions and the provider.

  Usage:
  - Import when adding or enabling a tutorial under src/tutorials/.

  Notes:
  - Tutorial-specific behavior can be added to this definition as new flows are enabled.
 */

// React
import type { ReactNode } from 'react'

export type TutorialId = 'base-camp'

export type TutorialPlacement = 'above' | 'below' | 'left' | 'right'

export type TutorialTransitionType = 'initial' | 'step'

export type TutorialStepAction = () => void | (() => void)

export type TutorialStepDefinition<TContentKey extends string = string> = {
  id: string
  contentKey: TContentKey
  autoScroll?: boolean
  scrollDurationMs?: number
  onEnter?: TutorialStepAction
  onExit?: () => void
  image?: {
    src: string
    altTextKey: string
    captionKey?: string
  }
  extraContent?: ReactNode
  target?: {
    selector: string
    placement: TutorialPlacement
  }
}

export type TutorialDefinition = {
  id: TutorialId
  route?: string
  autoStartDelayMs?: number
  completionStorageKey: string
  steps: readonly TutorialStepDefinition[]
}
