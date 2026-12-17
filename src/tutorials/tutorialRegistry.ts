/**
  File: tutorialRegistry.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Register the tutorials currently available to the shared provider.

  Usage:
  - Add a tutorial definition and renderer here when enabling its flow.

  Notes:
  - Add future tutorial flows here when they are ready to be implemented.
 */

// React
import type { ComponentType } from 'react'

// Application code
import { BaseCampTutorial } from './specific-tutorials/base-camp/BaseCampTutorial'
import { baseCampTutorial } from './specific-tutorials/base-camp/definition'

export const enabledTutorials = [baseCampTutorial] as const

export type EnabledTutorial = (typeof enabledTutorials)[number]
export type EnabledTutorialId = EnabledTutorial['id']

export const tutorialRenderers = {
  'base-camp': BaseCampTutorial,
} satisfies Record<EnabledTutorialId, ComponentType>

export function getEnabledTutorial(
  tutorialId: EnabledTutorialId,
): EnabledTutorial {
  const tutorial = enabledTutorials.find(({ id }) => id === tutorialId)
  if (!tutorial) {
    throw new Error(`Tutorial "${tutorialId}" is not enabled.`)
  }

  return tutorial
}
