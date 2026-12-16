/**
  File: reachCheckpoint.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Record that a learner reached a checkpoint and publish the event.

  Usage:
  - Called by module activities, the map, journal media, and quizzes via the progress provider.

  Notes:
  - The first visit is saved; every visit publishes a reached event so objectives can react to replays.
  - Unknown module or checkpoint ids are reported and not saved.
  - A progress change is published when the expedition starts or a journal entry completes.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import { createExpeditionRecord } from '../createExpeditionRecord'
import type {
  CommitProgress,
  NotifyCheckpointReached,
  NotifyProgressChange,
} from './types'
import { getCompletedEntryIds } from './entryRequirements'

export function reachCheckpoint(
  moduleId: string,
  checkpointId: string,
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
  notifyChange: NotifyProgressChange,
  notifyReached: NotifyCheckpointReached,
): void {
  const module = visibleModules.find((entry) => entry.id === moduleId)

  if (!module?.checkpoints.includes(checkpointId)) {
    console.warn(
      `Unknown checkpoint "${checkpointId}" for module "${moduleId}".`,
    )
    return
  }

  const record = current[moduleId]

  // Repeat visits still publish an event but never change saved progress.
  if (record?.checkpoints[checkpointId]) {
    notifyReached({ moduleId, checkpointId, isFirstTime: false })
    return
  }

  const now = new Date().toISOString()
  const next = {
    ...current,
    [moduleId]: createExpeditionRecord(record?.startedAt ?? now, {
      ...record,
      checkpoints: { ...record?.checkpoints, [checkpointId]: now },
    }),
  }
  commitProgress(next)
  notifyReached({ moduleId, checkpointId, isFirstTime: true })

  if (!record) {
    notifyChange(module, 'started', next)
  } else if (
    getCompletedEntryIds(module, next[moduleId]).length >
    getCompletedEntryIds(module, record).length
  ) {
    notifyChange(module, 'updated', next)
  }
}
