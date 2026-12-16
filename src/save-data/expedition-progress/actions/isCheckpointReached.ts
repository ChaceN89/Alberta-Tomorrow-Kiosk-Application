/**
  File: isCheckpointReached.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Check whether a checkpoint is saved in a module's expedition record.

  Usage:
  - Called by the progress provider and other read-only consumers.

  Notes:
  - Unknown modules and checkpoints simply report false.
 */

// Application code
import type { ExpeditionProgressData } from '../types'

export function isCheckpointReached(
  progress: ExpeditionProgressData,
  moduleId: string,
  checkpointId: string,
): boolean {
  return Boolean(progress[moduleId]?.checkpoints[checkpointId])
}
