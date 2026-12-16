/**
  File: isCheckpointUnlocked.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Check whether a checkpoint was revealed before being completed.

  Usage:
  - Used by journal entries to show in-progress checkpoint details.

  Notes:
  - Completed checkpoints are checked separately.
 */

// Application code
import type { ExpeditionProgressData } from '../types'
import { isCheckpointComplete } from './isCheckpointComplete'

export function isCheckpointUnlocked(
  progress: ExpeditionProgressData,
  moduleId: string,
  checkpointId: string,
): boolean {
  const record = progress[moduleId]
  if (record?.unlockedCheckpoints[checkpointId]) return true

  return (
    Boolean(record?.checkpoints[checkpointId]) &&
    !isCheckpointComplete(progress, moduleId, checkpointId)
  )
}
