/**
  File: getCompletedCheckpoints.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Return the recorded checkpoint ids for a module.

  Usage:
  - Exposed through the expedition progress context.

  Notes:
  - The result includes only checkpoints recorded for this module.
 */

// Application code
import type { ExpeditionProgressData } from '../types'
import { visibleModules } from '@/modules/registry'
import { isCheckpointComplete } from './isCheckpointComplete'

// Return only checkpoints whose saved state satisfies their current requirements.
export function getCompletedCheckpoints(
  progress: ExpeditionProgressData,
  moduleId: string,
): readonly string[] {
  const module = visibleModules.find((entry) => entry.id === moduleId)
  if (!module) return Object.keys(progress[moduleId]?.checkpoints ?? {})

  return module.checkpoints.filter((checkpointId) =>
    isCheckpointComplete(progress, moduleId, checkpointId),
  )
}
