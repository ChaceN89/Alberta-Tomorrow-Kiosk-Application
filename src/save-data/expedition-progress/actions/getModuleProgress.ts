/**
  File: getModuleProgress.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Derive journal entry counts and expedition status from saved checkpoints.

  Usage:
  - Called by getExpeditionProgress and the progress provider's change notifications.

  Notes:
  - An expedition is complete when every journal entry is complete.
 */

// Application code
import type { LearningModule } from '@/modules/types'
import type { ExpeditionProgress, ExpeditionProgressData } from '../types'
import { getCompletedEntryIds } from './entryRequirements'

export function getModuleProgress(
  module: LearningModule,
  progress: ExpeditionProgressData,
): ExpeditionProgress {
  const record = progress[module.id]
  const total = Object.keys(module.journalEntries).length
  const completed = getCompletedEntryIds(module, record).length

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
