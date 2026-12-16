/**
  File: unlockCheckpoint.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Reveal a valid module checkpoint without counting it as complete.

  Usage:
  - Called when an activity begins a checkpointed task such as a quiz.

  Notes:
  - Unknown module or checkpoint ids are reported and not saved.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { LearningModule } from '@/modules/types'
import type { ExpeditionProgressData } from '../types'
import type { CommitProgress, NotifyProgressChange } from './types'
import { isCheckpointComplete } from './isCheckpointComplete'
import { completeUnlockedJournalCheckpoints } from './completeUnlockedJournalCheckpoints'

export function unlockCheckpoint(
  moduleId: string,
  checkpointId: string,
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
  notifyChange: NotifyProgressChange,
): void {
  const module: LearningModule | undefined = visibleModules.find(
    (entry) => entry.id === moduleId,
  )

  if (!module?.checkpoints.includes(checkpointId)) {
    console.warn(
      `Unknown journal checkpoint "${checkpointId}" for module "${moduleId}".`,
    )
    return
  }

  const record = current[moduleId]
  if (isCheckpointComplete(current, moduleId, checkpointId)) return

  const now = new Date().toISOString()
  const candidate = {
    ...current,
    [moduleId]: {
      startedAt: record?.startedAt ?? now,
      unlockedCheckpoints: {
        ...record?.unlockedCheckpoints,
        [checkpointId]: record?.unlockedCheckpoints[checkpointId] ?? now,
      },
      checkpoints: record?.checkpoints ?? {},
      journalDiscoveries: record?.journalDiscoveries ?? {},
      journalEntrySteps: record?.journalEntrySteps ?? {},
    },
  }
  const { progress: next } = completeUnlockedJournalCheckpoints(
    module,
    current,
    candidate,
    now,
  )
  const nextRecord = next[moduleId]
  const didChange =
    !record?.unlockedCheckpoints[checkpointId] ||
    nextRecord.checkpoints[checkpointId] !== record?.checkpoints[checkpointId]
  if (!didChange) return

  commitProgress(next)
  notifyChange(module, record ? 'updated' : 'started', next)
}
