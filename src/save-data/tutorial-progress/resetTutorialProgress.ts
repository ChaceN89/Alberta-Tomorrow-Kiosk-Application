/**
  File: resetTutorialProgress.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Reset the locally saved Base Camp tutorial completion flag.

  Usage:
  - Used by profile settings and the development site-reset action.

  Notes:
  - Tutorial flags remain browser-local until account synchronization is implemented.
 */

// Application code
import { resetBaseCampTutorial } from './baseCampTutorialStorage'

export function resetTutorialProgress(): void {
  resetBaseCampTutorial()
}
