/**
  File: getReachedCheckpoints.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - List every checkpoint id saved for one module.

  Usage:
  - Called by the progress provider and passed to activity pages and map helpers.

  Notes:
  - Includes optional discoveries as well as checkpoints that complete entries.
 */

// Application code
import type { ExpeditionProgressData } from '../types'

export function getReachedCheckpoints(
  progress: ExpeditionProgressData,
  moduleId: string,
): readonly string[] {
  return Object.keys(progress[moduleId]?.checkpoints ?? {})
}
