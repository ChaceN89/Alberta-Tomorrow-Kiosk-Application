/**
  File: completeAllModules.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Complete every journal entry for every visible module.

  Usage:
  - Exposed through the expedition progress context for developer tools.

  Notes:
  - Do not use this development action in learner-facing flows.
 */

// Application code
import { visibleModules } from '@/modules/registry'
import type { ExpeditionProgressData } from '../types'
import type { CommitProgress } from '../actions/types'
import { createExpeditionRecord } from '../createExpeditionRecord'
import {
  getAllRequiredCheckpointIds,
  withCheckpoints,
} from './entryCheckpoints'

// Reach every required checkpoint for every visible module.
export function completeAllModules(
  current: ExpeditionProgressData,
  commitProgress: CommitProgress,
): void {
  const next: ExpeditionProgressData = { ...current }
  const timestamp = new Date().toISOString()
  let hasChanges = false

  for (const module of visibleModules) {
    const ids = getAllRequiredCheckpointIds(module)
    if (ids.length === 0) continue

    const record = current[module.id]
    if (record && ids.every((id) => record.checkpoints[id])) continue

    next[module.id] = createExpeditionRecord(record?.startedAt ?? timestamp, {
      ...record,
      checkpoints: withCheckpoints(record?.checkpoints ?? {}, ids, timestamp),
    })
    hasChanges = true
  }

  if (hasChanges) commitProgress(next)
}
