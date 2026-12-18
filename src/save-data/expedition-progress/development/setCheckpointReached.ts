/**
  File: setCheckpointReached.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Set or clear one checkpoint for precise developer simulation.

  Usage:
  - Called by the module simulator only.

  Notes:
  - Reaching uses the learner-facing action so reached events publish normally.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import type { CommitProgress, NotifyProgressChange } from '../actions/types'
import { createExpeditionRecord } from '../createExpeditionRecord'

export function setCheckpointReached(
  moduleId: string,
  checkpointId: string,
  reached: boolean,
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
  notifyChange: NotifyProgressChange,
  reachCheckpoint: (moduleId: string, checkpointId: string) => void,
): boolean {
  const module = visibleModules.find((entry) => entry.id === moduleId)
  if (!module?.checkpoints.includes(checkpointId)) return false

  if (reached) {
    reachCheckpoint(moduleId, checkpointId)
    return true
  }

  const record = current[moduleId]
  if (!record?.checkpoints[checkpointId]) return false
  const checkpoints = { ...record.checkpoints }
  delete checkpoints[checkpointId]
  const next = {
    ...current,
    [moduleId]: createExpeditionRecord(record.startedAt, {
      ...record,
      checkpoints,
    }),
  }
  commitProgress(next)
  notifyChange(module, 'updated', next)
  return true
}
