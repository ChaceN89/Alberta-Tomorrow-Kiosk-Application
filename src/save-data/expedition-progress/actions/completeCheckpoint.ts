/**
  File: completeCheckpoint.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Record a valid module checkpoint and notify progress subscribers.

  Usage:
  - Called by module activities and the expedition progress provider.

  Notes:
  - Requirement-gated entries must use their step or discovery handlers.
  - Unknown module or checkpoint ids are reported and not saved.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import type { CommitProgress, NotifyProgressChange } from './types'
import type { LearningModule } from '@/modules/types'
import { isCheckpointComplete } from './isCheckpointComplete'

// Save a valid checkpoint completion and notify progress listeners.
export function completeCheckpoint(
  moduleId: string,
  checkpointId: string,
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
  notifyChange: NotifyProgressChange,
): void {
  // get the module definition for the given moduleId
  const module: LearningModule | undefined = visibleModules.find(
    (entry) => entry.id === moduleId,
  )

  // if the module is not found or the checkpoint is not part of the module, warn and exit
  if (!module?.checkpoints.includes(checkpointId)) {
    console.warn(
      `Unknown journal checkpoint "${checkpointId}" for module "${moduleId}".`,
    )
    return
  }

  const entry = module.journalEntries[checkpointId]
  if (
    (entry?.requiredSteps?.length ?? 0) > 0 ||
    (entry?.requiredDiscoveries?.length ?? 0) > 0
  ) {
    console.warn(
      `Checkpoint "${checkpointId}" requires configured journal entry steps or discoveries.`,
    )
    return
  }

  // get the current record for the module, if it exists
  const record = current[moduleId]

  // if the checkpoint is already completed, do nothing
  if (isCheckpointComplete(current, moduleId, checkpointId)) return

  // create the next state with the new checkpoint completion
  const now = new Date().toISOString()
  const next = {
    ...current,
    [moduleId]: {
      startedAt: record?.startedAt ?? now,
      unlockedCheckpoints: record?.unlockedCheckpoints ?? {},
      checkpoints: { ...record?.checkpoints, [checkpointId]: now },
      journalDiscoveries: record?.journalDiscoveries ?? {},
      journalEntrySteps: record?.journalEntrySteps ?? {},
    },
  }
  commitProgress(next)
  notifyChange(module, 'updated', next)
}
