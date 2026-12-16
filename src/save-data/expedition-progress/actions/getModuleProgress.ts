/**
  File: getModuleProgress.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Derive a module's completed checkpoint count and status.

  Usage:
  - Shared by progress selectors and change notifications.

  Notes:
  - Completion counts include only ids declared by the module.
 */

// Application code
import type { LearningModule } from '@/modules/types'
import type { ExpeditionProgress, ExpeditionProgressData } from '../types'
import { isCheckpointComplete } from './isCheckpointComplete'

// Derive completion counts and status from a module's saved checkpoints.
export function getModuleProgress(
  module: LearningModule,
  progress: ExpeditionProgressData,
): ExpeditionProgress {
  const record = progress[module.id]
  const total = module.checkpoints.length
  const completed = module.checkpoints.filter((checkpointId) =>
    isCheckpointComplete(progress, module.id, checkpointId),
  ).length

  return {
    completed,
    total,
    status: !record
      ? 'notStarted'
      : total > 0 && completed === total
        ? 'complete'
        : 'inProgress',
  }
}
