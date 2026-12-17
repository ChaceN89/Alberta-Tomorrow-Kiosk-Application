/**
  File: baseCampTutorialStorage.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Persist whether the Base Camp tutorial has been completed.

  Usage:
  - The Base Camp tutorial and development tools use these functions.

  Notes:
  - This is a separate local tutorial flag, not expedition progress.
 */

// Application code
import { createTutorialProgressStorage } from './createTutorialProgressStorage'

const baseCampTutorialStorage = createTutorialProgressStorage(
  'alberta-expeditions:intro-tutorial-completed',
)

export function hasCompletedBaseCampTutorial() {
  return baseCampTutorialStorage.hasCompleted()
}

export function markBaseCampTutorialCompleted() {
  baseCampTutorialStorage.markCompleted()
}

export function resetBaseCampTutorial() {
  baseCampTutorialStorage.reset()
}
