/**
  File: completeUnlockedJournalCheckpoints.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Complete unlocked journal checkpoints once all their requirements are met.

  Usage:
  - Called after a checkpoint, discovery, or journal step changes.

  Notes:
  - Reports only checkpoints that transitioned from incomplete to complete.
 */

// Application code
import type { LearningModule } from '@/modules/types'
import type { ExpeditionProgressData } from '../types'
import { isCheckpointComplete } from './isCheckpointComplete'
import { areJournalEntryRequirementsMet } from './journalEntryRequirements'

type CompletionResult = {
  progress: ExpeditionProgressData
  newlyCompletedCheckpointIds: string[]
}

export function completeUnlockedJournalCheckpoints(
  module: LearningModule,
  current: ExpeditionProgressData,
  candidate: ExpeditionProgressData,
  completedAt: string,
): CompletionResult {
  const record = candidate[module.id]
  if (!record) {
    return { progress: candidate, newlyCompletedCheckpointIds: [] }
  }

  const checkpoints = { ...record.checkpoints }

  for (const [checkpointId, entry] of Object.entries(module.journalEntries)) {
    if (!record.unlockedCheckpoints[checkpointId]) continue
    if (!areJournalEntryRequirementsMet(entry, record)) continue
    checkpoints[checkpointId] ??= completedAt
  }

  const progress = {
    ...candidate,
    [module.id]: { ...record, checkpoints },
  }
  const newlyCompletedCheckpointIds = module.checkpoints.filter(
    (checkpointId) =>
      !isCheckpointComplete(current, module.id, checkpointId) &&
      isCheckpointComplete(progress, module.id, checkpointId),
  )

  return { progress, newlyCompletedCheckpointIds }
}
